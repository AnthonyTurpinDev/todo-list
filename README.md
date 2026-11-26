# My_eTodos

A small to-do list application: a TypeScript front-end, an Express API and a MySQL database.

> **Status: work in progress.** Tasks can be listed, created, updated and deleted.
> User accounts, authentication and the React front-end are not implemented yet.

## Project structure

```
My_eTodos/
|-- my_e-todo.sql     # database schema
|-- backend/          # Express API (TypeScript)
|   `-- src/
|       |-- index.ts      # entry point
|       |-- route/todo.ts # routes
|       `-- BD/bd.ts      # database connection and queries
`-- frontend/         # web page (TypeScript, no framework)
    |-- index.html
    |-- css/
    `-- src/vanilla.ts
```

## Requirements

- Node.js and npm
- MySQL 8 (or MariaDB)

## Installation

### 1. Database

```bash
sudo mysql < my_e-todo.sql
```

This creates the database `todo` and the table `todos`.
The file can be imported only once: a second import fails because the table already exists.

Create the user that the API uses:

```sql
CREATE USER IF NOT EXISTS 'todo_user'@'localhost' IDENTIFIED BY '';
GRANT ALL PRIVILEGES ON todo.* TO 'todo_user'@'localhost';
FLUSH PRIVILEGES;
```

The user has no password. This is acceptable for a local project only.

### 2. API

```bash
cd backend
npm install
npx tsc
node dist/index.js
```

The API listens on `http://localhost:3000`.
Always start it from the `backend/` folder.

### 3. Front-end

```bash
cd frontend
npm install
npx tsc
```

Then open `frontend/index.html` in a browser. The API must be running.
`npx tsc` is required: the page loads the compiled files from `frontend/dist/`, which are not stored in git.

## Database schema

Database: `todo`

Table `todos`:

| Field | Type | Constraints |
|---|---|---|
| id | INT | primary key, auto-increment |
| title | VARCHAR(255) | not null |

## API

Base URL: `http://localhost:3000`
All bodies are JSON. No authentication is required for now.

| Method | Path | Body | Success | Description |
|---|---|---|---|---|
| GET | `/todo` | none | `200` | List all tasks |
| GET | `/todo/:id` | none | `200` | Get one task |
| POST | `/todo` | `{ "title": "..." }` | `201` | Create a task |
| PUT | `/todo/:id` | `{ "title": "..." }` | `200` | Update a task |
| DELETE | `/todo/:id` | none | `200` | Delete a task |

Server errors answer with status `500` and `{ "message": "Erreur serveur" }`.

### Example

Create a task:

```bash
curl -X POST http://localhost:3000/todo \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn TypeScript"}'
```

Response (`201`):

```json
{ "message": "Tache cree", "id": 1 }
```

List the tasks:

```bash
curl http://localhost:3000/todo
```

Response (`200`):

```json
[{ "id": 1, "title": "Learn TypeScript" }]
```

## Configuration

The connection settings (host, port, user, database) are written in `backend/src/BD/bd.ts`.
The file `backend/.env` contains the same values for a future version, but the code does not read it yet.

| Variable | Role | Value |
|---|---|---|
| MYSQL_HOST | database host | `localhost` |
| MYSQL_PORT | database port | `3306` |
| MYSQL_USER | database user | `todo_user` |
| MYSQL_PASSWORD | database password | empty |
| MYSQL_DATABASE | database name | `todo` |
| PORT | API port | `3000` |
| JWT_SECRET | reserved for authentication | `un_secret_de_test` |

## Known limitations

- No `user` table, no registration, no login.
- The database and table names differ from the project subject (`my_e-todo`, `user`, `todo`).
- The front-end does not use React.
