# todo-list

Application de liste de tâches : front TypeScript, API REST Express, base de données MySQL.

**Version actuelle : v1.0.0** · [Changelog](CHANGELOG.md)

![Aperçu de l'application](docs/screenshot.png)

## Fonctionnalités

- Afficher la liste des tâches
- Ajouter une tâche
- Supprimer une tâche
- Affichage adapté aux petits écrans
- API : lecture, création, modification et suppression de tâches

La modification d'une tâche est disponible dans l'API, pas encore dans l'interface.

## Stack

| Couche | Technologies |
|---|---|
| Front-end | TypeScript (sans framework), HTML, CSS |
| Back-end | Node.js, Express, TypeScript |
| Base de données | MySQL 8 ou MariaDB (driver `mysql2`) |

## Prérequis

- Node.js 18 ou plus récent, et npm
- MySQL 8 ou MariaDB

## Structure du projet

```
todo-list/
├── backend/
│   ├── database/
│   │   └── my_e-todo.sql        # schéma de la base
│   └── src/
│       ├── index.ts             # point d'entrée du serveur
│       ├── route/todo.ts        # routes de l'API
│       └── BD/bd.ts             # connexion et requêtes SQL
├── frontend/
│   ├── index.html
│   ├── css/                     # style.css, responsive.css
│   └── src/vanilla.ts           # logique de l'interface
├── docs/
├── CHANGELOG.md
└── README.md
```

## Installation

### 1. Base de données

```bash
sudo mysql < backend/database/my_e-todo.sql
```

Le script crée la base `todo` et la table `todos`. Il peut être relancé sans erreur.

Crée ensuite l'utilisateur utilisé par l'API :

```sql
CREATE USER IF NOT EXISTS 'todo_user'@'localhost' IDENTIFIED BY '';
GRANT ALL PRIVILEGES ON todo.* TO 'todo_user'@'localhost';
FLUSH PRIVILEGES;
```

Cet utilisateur n'a pas de mot de passe : c'est acceptable pour un usage local uniquement.

### 2. API

```bash
cd backend
npm install
npx tsc
node dist/index.js
```

L'API écoute sur `http://localhost:3000`. Le port peut être changé avec la variable d'environnement `PORT`.

### 3. Front-end

```bash
cd frontend
npm install
npx tsc
```

Ouvre ensuite `frontend/index.html` dans un navigateur, l'API étant lancée.

> `npx tsc` est obligatoire : la page charge `frontend/dist/vanilla.js`, qui n'est pas versionné.

## Utilisation

1. Saisis un titre dans le champ, puis clique sur **add** pour créer une tâche.
2. Clique sur **Delete** à côté d'une tâche pour la supprimer.
3. En cas d'erreur (API arrêtée, base inaccessible), un message s'affiche sous le champ.

## Base de données

Base : `todo`

Table `todos` :

| Champ | Type | Contraintes |
|---|---|---|
| `id` | INT | clé primaire, auto-incrément |
| `title` | VARCHAR(255) | non nul |

## API

URL de base : `http://localhost:3000`. Corps de requête et de réponse en JSON. Pas d'authentification dans cette version.

| Méthode | Route | Corps | Succès | Description |
|---|---|---|---|---|
| GET | `/todos` | aucun | 200 | Liste toutes les tâches |
| GET | `/todos/:id` | aucun | 200 | Renvoie la tâche (tableau vide si l'id n'existe pas) |
| POST | `/todos` | `{ "title": "..." }` | 201 | Crée une tâche |
| PUT | `/todos/:id` | `{ "title": "..." }` | 200 | Modifie le titre |
| DELETE | `/todos/:id` | aucun | 200 | Supprime la tâche (404 si introuvable) |

En cas d'erreur serveur, l'API répond avec le statut 500 et `{ "message": "Erreur serveur" }`.

### Exemples

Créer une tâche :

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Apprendre TypeScript"}'
```

Réponse (201) :

```json
{ "message": "Tache cree", "id": 1 }
```

Lister les tâches :

```bash
curl http://localhost:3000/todos
```

Réponse (200) :

```json
[{ "id": 1, "title": "Apprendre TypeScript" }]
```

Modifier une tâche :

```bash
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Apprendre Express"}'
```

Supprimer une tâche :

```bash
curl -X DELETE http://localhost:3000/todos/1
```

## Configuration

Dans cette version, les paramètres de connexion MySQL sont écrits dans `backend/src/BD/bd.ts` :

| Paramètre | Valeur |
|---|---|
| Hôte | `localhost` |
| Port | `3306` |
| Utilisateur | `todo_user` |
| Mot de passe | aucun |
| Base | `todo` |

Seul le port de l'API est configurable (`PORT`, 3000 par défaut).

## Limites connues

- Pas de validation du titre côté API (un titre vide est accepté).
- `GET` et `PUT` sur un id inexistant ne renvoient pas de 404.
- La modification n'est pas disponible dans l'interface.
- Pas de statut « fait / à faire ».
- Pas d'authentification ni de comptes utilisateurs.
- Le CORS est ouvert à toutes les origines : usage local uniquement.
- Identifiants MySQL écrits dans le code, sans mot de passe.

## Versions prévues

| Version | Contenu | État |
|---|---|---|
| v1.0.0 | API REST, liste, ajout et suppression dans l'interface | Livré |
| v1.1.0 | Validation, variables d'environnement, statut « fait » | Prévu |
| v1.2.0 | Interface complète (modification, case à cocher) | Prévu |
| v2.0.0 | Authentification | Prévu |
| v2.1.0 | Sécurité | Prévu |
| v2.2.0 | Docker | Prévu |

## Auteur

Anthony Turpin · [GitHub](https://github.com/AnthonyTurpinDev) · [LinkedIn](https://www.linkedin.com/in/anthony-turpin-16918a269)
