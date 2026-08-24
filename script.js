const STATUTS = ["Enregistré", "Pris en charge", "En transit", "Arrivé à destination", "Livré"];
let table;

// Récupère / sauvegarde les colis dans le localStorage
function getColis() {
  return JSON.parse(localStorage.getItem('colis')) || [];
}

function saveColis(list) {
  localStorage.setItem('colis', JSON.stringify(list));
}

// Formate une date en "AAAA-MM-JJ HH:MM:SS"
function formatDate(d) {
  const pad = n => n.toString().padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

// Génère un numéro de colis unique du type C-AAAAMMJJ-N
function genererNumero() {
  const list = getColis();
  const ymd = new Date().toISOString().slice(0,10).replace(/-/g, "");
  const countToday = list.filter(c => c.numero.includes(ymd)).length + 1;
  return `C-${ymd}-${countToday}`;
}

// Classe CSS du badge selon le statut
function badgeClass(statut) {
  switch (statut) {
    case "Enregistré": return "bg-secondary";
    case "Pris en charge": return "bg-info";
    case "En transit": return "bg-warning";
    case "Arrivé à destination": return "bg-primary";
    case "Livré": return "bg-success";
  }
}

// Navigation entre les 3 interfaces
function afficherDashboard() {
  document.getElementById('dashboardSection').classList.remove('d-none');
  document.getElementById('gestionSection').classList.add('d-none');
  document.getElementById('detailSection').classList.add('d-none');
  rafraichirDashboard();
}

function afficherGestion() {
  document.getElementById('dashboardSection').classList.add('d-none');
  document.getElementById('gestionSection').classList.remove('d-none');
  document.getElementById('detailSection').classList.add('d-none');
  document.getElementById('numero').value = genererNumero();
  rafraichirTable();
}

function afficherDetail(numero) {
  document.getElementById('dashboardSection').classList.add('d-none');
  document.getElementById('gestionSection').classList.add('d-none');
  document.getElementById('detailSection').classList.remove('d-none');
  rafraichirDetail(numero);
}

// Met à jour les compteurs du tableau de bord
function rafraichirDashboard() {
  const list = getColis();
  document.getElementById('countLivres').textContent = list.filter(c => c.statut === "Livré").length;
  document.getElementById('countTransit').textContent = list.filter(c => c.statut === "En transit").length;
  document.getElementById('countArrives').textContent = list.filter(c => c.statut === "Arrivé à destination").length;
}

// Reconstruit le tableau des colis (DataTables)
function rafraichirTable() {
  const list = getColis();

  if ($.fn.DataTable.isDataTable('#tableColis')) {
    table.destroy();
  }
  $('#tableColis tbody').empty();

  list.forEach(c => {
    $('#tableColis tbody').append(`
      <tr>
        <td>${c.numero}</td>
        <td>${c.client}</td>
        <td>${c.telephone}</td>
        <td>${c.description}</td>
        <td><span class="badge ${badgeClass(c.statut)}">${c.statut}</span></td>
        <td><button class="btn btn-sm btn-primary" onclick="afficherDetail('${c.numero}')">Suivi</button></td>
      </tr>
    `);
  });

  table = $('#tableColis').DataTable({
    language: { url: "https://cdn.datatables.net/plug-ins/1.13.8/i18n/fr-FR.json" }
  });
}

// Ajout d'un colis via le formulaire
document.getElementById('formColis').addEventListener('submit', function (e) {
  e.preventDefault();

  const list = getColis();
  const nouveauColis = {
    numero: document.getElementById('numero').value,
    client: document.getElementById('client').value,
    telephone: document.getElementById('telephone').value,
    description: document.getElementById('description').value,
    statut: "Enregistré",
    historique: [{ statut: "Enregistré", date: formatDate(new Date()) }]
  };

  list.push(nouveauColis);
  saveColis(list);

  this.reset();
  document.getElementById('numero').value = genererNumero();
  rafraichirTable();
});

// Affiche le détail et l'historique d'un colis
function rafraichirDetail(numero) {
  const list = getColis();
  const colis = list.find(c => c.numero === numero);

  document.getElementById('detailNumero').textContent = colis.numero;
  document.getElementById('detailClient').textContent = colis.client;
  document.getElementById('detailStatut').textContent = colis.statut;

  const zone = document.getElementById('zoneModification');

  if (colis.statut === "Livré") {
    zone.innerHTML = `<div class="alert alert-success">Colis livré. Modification interdite.</div>`;
  } else {
    // Propose uniquement les statuts suivants dans l'ordre
    const indexActuel = STATUTS.indexOf(colis.statut);
    let options = "";
    for (let i = indexActuel + 1; i < STATUTS.length; i++) {
      options += `<option value="${STATUTS[i]}">${STATUTS[i]}</option>`;
    }
    zone.innerHTML = `
      <select id="selectStatut" class="form-select mb-2">${options}</select>
      <button class="btn btn-success" onclick="mettreAJourStatut('${colis.numero}')">Mettre à jour</button>
    `;
  }

  let histoHtml = "";
  colis.historique.slice().reverse().forEach(h => {
    histoHtml += `
      <div class="border rounded p-2 mb-2">
        <strong>${h.statut}</strong><br>
        <small>${h.date}</small>
      </div>
    `;
  });
  document.getElementById('historique').innerHTML = histoHtml;
}

// Met à jour le statut d'un colis et son historique
function mettreAJourStatut(numero) {
  const list = getColis();
  const colis = list.find(c => c.numero === numero);
  const nouveauStatut = document.getElementById('selectStatut').value;

  colis.statut = nouveauStatut;
  colis.historique.push({ statut: nouveauStatut, date: formatDate(new Date()) });

  saveColis(list);
  rafraichirDetail(numero);
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('numero').value = genererNumero();
  afficherDashboard();
});