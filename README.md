# Smart Task Manager

## 🚀 Présentation du Projet

Ce projet est une application Full-Stack de gestion de tâches (To-Do List) conçue avec une architecture moderne et modulaire. L'objectif était de construire une base solide et scalable, prête pour des intégrations d'Intelligence Artificielle.

## 🛠 Tech Stack

- **Backend :** NestJS (Framework Node.js robuste), TypeORM pour la gestion de la base de données.
- **Base de données :** SQLite (légère et portable, parfaite pour ce test).
- **Frontend :** React avec Vite pour la performance, Material UI (MUI) pour une interface professionnelle et responsive.
- **Dates :** Day.js pour une gestion fiable des fuseaux horaires.

## 🏗 Choix d'Architecture

- **Modularité :** Le frontend a été découpé en composants réutilisables (`TaskForm`, `TaskList`, `AIPopup`) pour faciliter la maintenance.
- **Repository Pattern :** Utilisation du pattern Repository côté backend pour découpler la logique métier de la base de données.
- **Expérience Utilisateur (UX) :**
  - Intégration de feedbacks visuels (Snackbars) pour chaque action CRUD.
  - Gestion des états de chargement (Backdrop/Spinner) lors des appels API.
  - Interface soignée avec MUI.

## 📋 Installation et Lancement

Le projet utilise un système de scripts à la racine pour simplifier l'installation.

1. **Installation de toutes les dépendances (Root, Back, Front) :**
   Pour installer toutes les dépendances (root, frontend et backend) en une seule fois, lancez :
   `npm run install-all`

   Pour lancer l'application (Frontend + Backend) simultanément :
   `npm run dev`

   L'application sera disponible sur :
   - Frontend : http://localhost:5173
   - Backend : http://localhost:3000
