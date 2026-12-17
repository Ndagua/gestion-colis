# 📦 Gestion des colis

Application web de suivi de colis : enregistrer un envoi, mettre à jour son statut et conserver
l'historique complet des changements. Fonctionne entièrement côté navigateur.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Licence](https://img.shields.io/badge/licence-MIT-green?style=flat-square)

🔗 **Démo en ligne** : <!-- TODO : coller le lien GitHub Pages ici -->
💻 **Stack** : HTML5, CSS3, JavaScript, Bootstrap 5, jQuery, DataTables, `localStorage`

<!-- TODO : ajouter une capture d'écran
![Capture d'écran](docs/capture.png)
-->

## 🎯 Fonctionnalités

### Tableau de bord
- Nombre de colis livrés
- Nombre de colis en transit
- Nombre de colis arrivés à destination

### Gestion des colis
- Ajout d'un colis via un formulaire
- Génération automatique d'un numéro unique
- Stockage des données dans le navigateur (`localStorage`)

### Suivi détaillé
- Consultation des informations d'un colis
- Affichage du statut actuel
- Sélection du nouveau statut parmi ceux disponibles
- Enregistrement de l'historique des changements

### Statuts pris en charge
`Enregistré` → `Pris en charge` → `En transit` → `Arrivé à destination` → `Livré`

## ▶️ Utilisation

1. Ouvrir `index.html` dans un navigateur
2. Ajouter un colis depuis le formulaire
3. Consulter la liste et ouvrir le détail d'un colis
4. Modifier son statut pour suivre l'avancement

Aucun serveur ni base de données n'est nécessaire.

## 🔄 Exemple de flux

1. L'utilisateur saisit les informations du client et de la commande
2. Le système génère un numéro unique de colis
3. Le colis est enregistré avec le statut initial « Enregistré »
4. Le gestionnaire met à jour le statut au fil du traitement
5. L'historique permet de consulter tous les changements

## 🗂 Structure du projet

- `index.html` : structure de l'interface
- `script.js` : logique métier, gestion des données, traitement des statuts
- `README.md` : documentation

## 🧠 Choix techniques

- **`localStorage`** : zéro infrastructure, l'application reste testable en ouvrant un fichier HTML.
- **DataTables** : recherche, tri et pagination sans écrire de code de tableau à la main.
- **Historique par colis** : chaque changement de statut est ajouté à une liste horodatée plutôt que
  d'écraser le statut précédent, ce qui rend la progression consultable.

## ⚠️ Limites connues

- Données stockées dans le navigateur uniquement : elles ne sont pas partagées entre appareils et
  disparaissent si le cache est vidé.
- Une évolution naturelle serait une API et une base de données pour un usage multi-utilisateurs.

## 📄 Licence

MIT — voir [LICENSE](LICENSE).
