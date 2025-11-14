# SmartWater — Dashboards par rôle (React JS, Tailwind, localStorage)

Une application React complète pour la gestion intelligente de l'eau avec **trois dashboards distincts** selon le rôle de l'utilisateur : **Agriculteur**, **Technicien**, et **Admin**. Chaque rôle a accès à des fonctionnalités et des vues spécifiques adaptées à ses besoins.

## Vue d'ensemble

SmartWater est une SPA (Single Page Application) qui propose :
- 🌾 **Dashboard Agriculteur** : Gestion de l'irrigation, surveillance des parcelles et humidité du sol
- 🔧 **Dashboard Technicien** : Détection de fuites, gestion des alertes et maintenance des capteurs
- 👨‍💼 **Dashboard Admin** : Supervision globale, gestion des utilisateurs et paramètres système

## Fonctionnalités principales

### Commun à tous les rôles
- Landing page moderne avec présentation
- Système de connexion simulé via localStorage
- Navigation sécurisée avec RoleGuard
- Déconnexion et gestion de session

### Dashboard Agriculteur
- **Métriques** : Irrigation du jour, humidité du sol, secteurs actifs, économies d'eau
- **Gestion des parcelles** : Vue de toutes les parcelles avec statut des cultures
- **Contrôle de l'irrigation** : Lancer/arrêter l'irrigation par secteur
- **Alertes personnalisées** : Notifications liées à l'irrigation et la consommation
- **Recommandations IA** : Suggestions d'optimisation (simulées)

### Dashboard Technicien
- **Métriques techniques** : Capteurs actifs, fuites détectées, interventions, efficacité réseau
- **Gestion des alertes** : Accepter, résoudre, assigner les alertes techniques
- **Tâches de maintenance** : Planning et suivi des interventions
- **Surveillance capteurs** : État en temps réel et détection d'anomalies
- **Historique** : Logs des interventions et résolutions

### Dashboard Admin
- **Métriques globales** : Utilisateurs, zones actives, consommation, économies, uptime
- **Gestion complète des utilisateurs** : CRUD (Créer, Lire, Modifier, Supprimer)
- **Impersonation** : Se connecter en tant qu'un autre utilisateur
- **Statistiques système** : Tendances et analytics détaillés
- **Vue d'ensemble** : Toutes les alertes et activités du système
- **Paramètres système** : Configuration et réinitialisation

## Technologies

- **React 18.3** (JavaScript uniquement, pas de TypeScript)
- **React Router v7** pour le routage et navigation
- **Tailwind CSS v4** pour le style moderne
- **Vite** comme bundler ultra-rapide
- **localStorage** pour la persistance (pas de serveur requis)

## Installation

```bash
# Cloner le projet
git clone <repo-url>
cd smartwater

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le serveur démarre sur `http://localhost:5173` (par défaut).

## Structure du projet

```
src/
├── components/              # Composants réutilisables
│   ├── Card.jsx            # Cartes de métriques
│   ├── Modal.jsx           # Modal accessible
│   ├── Sidebar.jsx         # Navigation latérale dynamique
│   ├── Header.jsx          # En-tête avec infos utilisateur
│   ├── Footer.jsx          # Pied de page
│   ├── TableActors.jsx     # Table CRUD pour les utilisateurs
│   ├── RoleGuard.jsx       # Protection des routes par rôle
│   ├── AgriculteurDashboard.jsx  # Dashboard Agriculteur
│   ├── TechnicienDashboard.jsx   # Dashboard Technicien
│   └── AdminDashboard.jsx        # Dashboard Admin
├── pages/                  # Pages principales
│   ├── LandingPage.jsx     # Page d'accueil
│   ├── Dashboard.jsx       # Container principal des dashboards
│   ├── DashboardAgriculteur.jsx  # Page wrapper Agriculteur
│   ├── DashboardTechnicien.jsx   # Page wrapper Technicien
│   ├── DashboardAdmin.jsx        # Page wrapper Admin
│   ├── Capteurs.jsx        # Page des capteurs
│   ├── Alertes.jsx         # Page des alertes
│   ├── Acteurs.jsx         # Page de gestion des acteurs (Admin only)
│   ├── Parametres.jsx      # Page des paramètres
│   └── NotFound.jsx        # Page 404
├── utils/                  # Utilitaires
│   ├── localStorage.js     # Gestion complète du localStorage
│   └── mockData.js         # Données mock et générateurs
├── App.jsx                 # Composant racine avec routing
├── main.jsx                # Point d'entrée
└── index.css               # Styles Tailwind
```

## Utilisation du localStorage

L'application utilise le `localStorage` du navigateur pour persister toutes les données.

### Clés utilisées

| Clé | Description |
|-----|-------------|
| `sw_actors` | Liste de tous les acteurs/utilisateurs |
| `sw_currentActor` | Acteur actuellement connecté |
| `sw_parcelles` | Parcelles agricoles par utilisateur |
| `sw_alerts` | Alertes système (fuites, maintenance) |
| `sw_interventions` | Interventions techniques planifiées |
| `sw_actions` | Historique des actions utilisateur |

### Initialisation par défaut

Au premier lancement, 3 acteurs par défaut sont créés :
```javascript
{ id: 1, name: 'Admin', role: 'Admin' }
{ id: 2, name: 'Technicien', role: 'Technicien' }
{ id: 3, name: 'Agriculteur', role: 'Agriculteur' }
```

### Réinitialiser les données

**Via l'interface** : Dashboard > Paramètres > "Réinitialiser toutes les données"

**Via la console du navigateur** :
```javascript
// Supprimer toutes les clés SmartWater
localStorage.removeItem('sw_actors');
localStorage.removeItem('sw_currentActor');
localStorage.removeItem('sw_parcelles');
localStorage.removeItem('sw_alerts');
localStorage.removeItem('sw_interventions');
localStorage.removeItem('sw_actions');

// Puis recharger la page
window.location.reload();
```

## Routing & Sécurité

### Routes principales

| Route | Description | Accès |
|-------|-------------|-------|
| `/` | Landing Page | Public |
| `/dashboard` | Dashboard principal (redirige selon rôle) | Authentifié |
| `/dashboard/agr` | Dashboard Agriculteur | Agriculteur uniquement |
| `/dashboard/tech` | Dashboard Technicien | Technicien uniquement |
| `/dashboard/admin` | Dashboard Admin | Admin uniquement |
| `/dashboard/capteurs` | Liste des capteurs | Tous |
| `/dashboard/alertes` | Gestion des alertes | Tous |
| `/dashboard/acteurs` | Gestion utilisateurs | Admin uniquement |
| `/dashboard/parametres` | Paramètres | Tous |

### Sécurité des routes

Le composant `RoleGuard` protège les routes :
- Vérifie l'existence d'un `currentActor` dans localStorage
- Contrôle que le rôle correspond aux rôles autorisés
- Redirige vers `/dashboard` ou affiche un message d'erreur si accès refusé

```jsx
<RoleGuard allowedRoles={['Admin']}>
  <AdminDashboard />
</RoleGuard>
```

## Permissions par rôle

### Agriculteur
- ✅ Voir et gérer ses propres parcelles
- ✅ Lancer/arrêter l'irrigation
- ✅ Voir les alertes qui lui sont assignées
- ✅ Voir ses capteurs de terrain
- ✅ Recevoir des recommandations
- ❌ Ne peut pas gérer d'autres utilisateurs
- ❌ Ne peut pas accéder aux paramètres système

### Technicien
- ✅ Voir toutes les alertes techniques
- ✅ Accepter et résoudre les alertes
- ✅ Gérer les interventions et maintenance
- ✅ Voir l'état de tous les capteurs
- ✅ Créer des rapports d'intervention
- ❌ Ne peut pas supprimer d'utilisateurs
- ❌ Accès limité aux paramètres système

### Admin
- ✅ Tous les droits et accès
- ✅ CRUD complet sur les utilisateurs
- ✅ Impersonation (se connecter en tant qu'un autre utilisateur)
- ✅ Accès à toutes les pages et dashboards
- ✅ Gestion des paramètres système
- ✅ Vue globale de toutes les métriques

## Fonctionnement de la connexion

1. Sur la Landing Page, cliquer sur **"Se connecter"**
2. Entrer un nom et sélectionner un rôle (Agriculteur, Technicien, Admin)
3. Le système crée un nouvel acteur et le sauvegarde dans `localStorage`
4. Redirection automatique vers le dashboard correspondant au rôle
5. Pour se déconnecter : Header > **"Déconnexion"**

## Impersonation (Admin uniquement)

L'Admin peut se connecter en tant qu'un autre utilisateur :

1. Se connecter en tant qu'Admin
2. Aller dans le Dashboard Admin
3. Dans la section "Gestion des utilisateurs"
4. Cliquer sur "Sélectionner" pour n'importe quel utilisateur
5. L'interface se recharge avec le profil de l'utilisateur sélectionné

## Cas d'utilisation

### Scénario 1 : Agriculteur surveille ses cultures
```
1. Connexion en tant qu'Agriculteur
2. Visualisation de l'humidité du sol par secteur
3. Alerte : "Secteur A2 nécessite irrigation"
4. Action : Lancer irrigation automatique
5. Confirmation : Action enregistrée dans localStorage
```

### Scénario 2 : Technicien résout une fuite
```
1. Connexion en tant que Technicien
2. Dashboard affiche : "3 fuites détectées"
3. Clic sur alerte "Fuite Zone Nord - Secteur A3"
4. Action : "Marquer comme résolu"
5. Création intervention dans localStorage
```

### Scénario 3 : Admin gère les utilisateurs
```
1. Connexion en tant qu'Admin
2. Dashboard Admin > Gestion utilisateurs
3. Clic "Ajouter un utilisateur"
4. Créer : { name: "Jean Dupont", role: "Agriculteur" }
5. Impersonate : Tester le compte nouvellement créé
```

### Scénario 4 : Accès refusé (sécurité)
```
1. Connexion en tant qu'Agriculteur
2. Tentative d'accès à /dashboard/admin
3. RoleGuard bloque l'accès
4. Message : "Accès refusé - Rôle requis : Admin"
5. Redirection vers /dashboard
```

## Build de production

```bash
# Créer un build optimisé
npm run build

# Prévisualiser le build localement
npm run preview
```

Les fichiers de production sont générés dans `dist/` et prêts pour déploiement.

## Développement

```bash
# Mode développement avec HMR
npm run dev

# Linter
npm run lint

# Build
npm run build
```

## Accessibilité (a11y)

L'application respecte les standards WCAG :
- ✅ Modal avec `role="dialog"` et `aria-modal="true"`
- ✅ Navigation au clavier (Tab, Escape)
- ✅ Labels pour tous les champs de formulaire
- ✅ Contraste de couleurs suffisant (AA minimum)
- ✅ États de focus visibles
- ✅ Messages d'erreur descriptifs

## Mock Data & Générateurs

Le fichier `utils/mockData.js` contient :
- Métriques par rôle (agriculteur, technicien, admin)
- Alertes système avec différents niveaux de gravité
- Parcelles agricoles avec statuts
- Tâches de maintenance
- Statistiques système

Fonction utile :
```javascript
import { generateMockAlerts } from './utils/mockData';

// Générer une nouvelle alerte aléatoire
const newAlert = generateMockAlerts();
```

## Notes importantes

- ✅ **Pas de serveur requis** : Application 100% client-side
- ✅ **Données mock** : Toutes les données sont simulées
- ✅ **Persistance locale** : Utilisation exclusive du localStorage
- ✅ **JavaScript pur** : Aucun code TypeScript
- ✅ **Responsive** : Design adaptatif mobile/tablette/desktop
- ✅ **Dashboards distincts** : Composants séparés par rôle (pas de simple if/else)
- ✅ **Prêt pour backend** : Structure préparée pour connexion API future

## Licence

Projet de démonstration - SmartWater © 2025
