# Gestion des colis

Application web de suivi et de gestion des colis, conçue pour enregistrer les envois, suivre leur statut et garder un historique de progression.

## Objectif

Cette application permet à un utilisateur de :

- enregistrer un nouveau colis avec ses informations client,
- consulter la liste complète des colis,
- suivre l’état de chaque envoi,
- mettre à jour le statut selon l’avancement,
- visualiser l’historique des changements,
- suivre le nombre de colis par état dans un tableau de bord.

## Fonctionnalités

### Tableau de bord
- Nombre de colis livrés,
- Nombre de colis en transit,
- Nombre de colis arrivés à destination.

### Gestion des colis
- Ajout d’un colis via un formulaire,
- génération automatique d’un numéro unique,
- stockage des données dans le navigateur avec `localStorage`.

### Suivi détaillé
- consultation des informations d’un colis,
- affichage du statut actuel,
- sélection des nouveaux statuts disponibles,
- enregistrement de l’historique des changements.

### Statuts pris en charge
- Enregistré
- Pris en charge
- En transit
- Arrivé à destination
- Livré

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- jQuery
- DataTables

## Structure du projet

- `index.html` : structure de l’interface utilisateur,
- `script.js` : logique métier, gestion des données, traitement des statuts,
- `README.md` : documentation du projet.

## Exemple de flux

1. L’utilisateur entre les informations du client et de la commande.
2. Le système génère un numéro unique de colis.
3. Le colis est enregistré avec le statut initial “Enregistré”.
4. Le gestionnaire met à jour le statut au fur et à mesure du traitement.
5. L’historique permet de consulter les changements effectués.

## Utilisation

1. Ouvrir le fichier `index.html` dans le navigateur.
2. Ajouter un colis depuis le formulaire.
3. Consulter la liste et accéder au détail d’un colis.
4. Modifier son statut pour suivre son avancée.

## Remarque

L’application fonctionne entièrement côté client et conserve les données localement dans le navigateur. Cela la rend simple à tester et à utiliser sans base de données ou serveur.
