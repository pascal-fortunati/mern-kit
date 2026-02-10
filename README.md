# 🚀 MERN Starter Kit

Un kit de démarrage complet pour créer des applications web avec la stack MERN (MySQL, Express, React, Node.js).

## 📦 Contenu

Ce starter kit comprend :

- **Backend** : API REST avec Express.js, MySQL et authentification JWT
- **Frontend** : Application React avec Vite, React Router et gestion d'état

## ✨ Fonctionnalités

### Backend
- ✅ Authentification complète avec JWT
- ✅ Hashage des mots de passe avec bcrypt
- ✅ Base de données MySQL avec pool de connexions
- ✅ Middleware d'authentification
- ✅ Routes protégées
- ✅ CORS configuré
- ✅ ES Modules

### Frontend
- ✅ Interface moderne et responsive
- ✅ Système de thème light/dark avec DaisyUI V5
- ✅ Authentification (inscription, connexion, déconnexion)
- ✅ Routes protégées avec redirection
- ✅ Gestion d'état avec Context API
- ✅ Validation des formulaires
- ✅ Gestion des erreurs
- ✅ Icônes Material UI
- ✅ Configuration Vite pour un développement rapide

## 🛠️ Technologies

### Backend
- Node.js (≥18.0.0)
- Express.js 5
- MySQL 2
- JWT (jsonwebtoken)
- bcrypt
- dotenv

### Frontend
- React 18
- React Router 6
- Vite 5
- Tailwind CSS v4
- DaisyUI v5
- Material UI Icons (@mui/icons-material)

## 📋 Prérequis

- Node.js 18 ou supérieur
- MySQL 5.7 ou supérieur
- npm ou yarn

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone <votre-repo>
cd mern-kit
```

### 2. Configuration du backend

```bash
cd backend
npm install
```

Créez un fichier `.env` à la racine du dossier `backend` :

```env
# Base de données
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=mern_kit

# JWT
JWT_SECRET=votre_secret_jwt_tres_securise
JWT_EXPIRES_IN=7d

# Serveur
PORT=5000
NODE_ENV=development
```

Créez la base de données MySQL :

```bash
mysql -u root -p
```

```sql
CREATE DATABASE mern_kit;
USE mern_kit;

-- Exécutez le contenu du fichier schema.sql
SOURCE schema.sql;
```

### 3. Configuration du frontend

```bash
cd frontend
npm install
```

## 🏃 Démarrage

### Démarrer le backend

```bash
cd backend
npm run dev
```

Le backend sera accessible sur [http://localhost:5000](http://localhost:5000)

### Démarrer le frontend

```bash
cd frontend
npm run dev
```

Le frontend sera accessible sur [http://localhost:5173](http://localhost:5173)

## 📁 Structure du projet

```
mern-kit/
├── backend/
│   ├── config/
│   │   └── db.js              # Configuration MySQL
│   ├── controllers/
│   │   └── auth.controller.js # Contrôleurs d'authentification
│   ├── middlewares/
│   │   └── auth.middleware.js # Middleware JWT
│   ├── models/
│   │   └── user.model.js      # Modèle utilisateur
│   ├── routes/
│   │   └── auth.routes.js     # Routes d'authentification
│   ├── .env                   # Variables d'environnement
│   ├── package.json
│   ├── schema.sql             # Schéma de base de données
│   └── server.js              # Point d'entrée
│
└── frontend/
    ├── src/
    │   ├── components/        # Composants réutilisables
    │   ├── contexts/          # Contextes React
    │   ├── pages/             # Pages de l'application
    │   ├── services/          # Services API
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🔌 API Endpoints

### Authentification

- `POST /api/auth/register` - Inscription
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "firstname": "John",
    "lastname": "Doe"
  }
  ```

- `POST /api/auth/login` - Connexion
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- `GET /api/auth/me` - Profil utilisateur (protégé)
  - Header: `Authorization: Bearer <token>`

## 🎨 Personnalisation

### Thèmes

L'application supporte les thèmes light et dark grâce à DaisyUI V5. Utilisez le toggle dans la navbar pour basculer entre les thèmes. Le choix est sauvegardé en localStorage.

### Ajout de nouvelles routes backend

1. Créez un contrôleur dans `backend/controllers/`
2. Créez les routes dans `backend/routes/`
3. Importez et utilisez les routes dans `server.js`

### Ajout de nouvelles pages frontend

1. Créez le composant de page dans `frontend/src/pages/`
2. Ajoutez la route dans `frontend/src/App.jsx`
3. Pour les routes protégées, utilisez `<PrivateRoute>`

## 📝 Scripts disponibles

### Backend
- `npm start` - Démarrer en production
- `npm run dev` - Démarrer en développement avec hot reload

### Frontend
- `npm run dev` - Démarrer le serveur de développement
- `npm run build` - Build pour la production
- `npm run preview` - Prévisualiser le build de production

## 🔒 Sécurité

- Les mots de passe sont hashés avec bcrypt
- Les tokens JWT expirent après 7 jours (configurable)
- CORS configuré pour n'accepter que localhost:5173 en développement
- Validation des données côté backend

## 📄 Licence

Ce projet est libre d'utilisation pour vos projets personnels et commerciaux.