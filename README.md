# my_e-todo

A full-stack to-do application: a MySQL database, a REST API (Node.js + Express) and a React front-end, all written in TypeScript.

> Status: work in progress. The back-end server starts; the routes, the database and the front-end are not finished yet.

## Project status

| Part | Status |
|---|---|
| Back-end setup (TypeScript strict, scripts, dependencies) | Done |
| Express server, `.env` loading, JSON body parsing | Done |
| Not-found and error middleware | In progress |
| Routes (`auth`, `user`, `todos`) | In progress |
| MySQL schema (`my_e-todo.sql`) | TODO |
| JWT authentication | TODO |
| Front-end (React + Vite) | TODO |

## Repository structure

```text
my_etodo/
├── README.md        # technical documentation
├── docs/            # user guide
└── backend/         # REST API (Node.js + Express + TypeScript)
    ├── package.json
    ├── tsconfig.json
    ├── .env
    └── src/
        ├── index.ts        # entry point
        ├── config/         # database connection
        ├── middleware/     # authentication, errors, not found
        └── routes/         # auth, user, todos
```

## Prerequisites

- Node.js and npm
- A running MySQL server (TODO: version)

## Back-end installation

```bash
cd backend
npm install
```

The TypeScript toolchain is pinned: `typescript@6.0.3` and `ts-node@10.9.2`.
TypeScript 7 is not compatible with `ts-node` yet, so do not upgrade it.

## Run the back-end

All commands are run from the `backend/` folder.

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the API from the TypeScript sources (`ts-node`) |
| `npm run build` | Compiles `src/` into `dist/` |
| `npm start` | Runs the compiled code (`node dist/index.js`) |

Check the types without producing files:

```bash
npx tsc --noEmit
```

The project must compile with `tsc --strict`, without `any` or the non-null assertion operator `!`.

## Environment variables

The back-end reads its configuration from `backend/.env`.

| Variable | Role | Example (placeholder) |
|---|---|---|
| `MYSQL_HOST` | Host of the MySQL server | `localhost` |
| `MYSQL_PORT` | Port of the MySQL server | `3306` |
| `MYSQL_DATABASE` | Database name | `my_e-todo` |
| `MYSQL_USER` | MySQL user | `your_user` |
| `MYSQL_PASSWORD` | MySQL password | `your_password` |
| `PORT` | Port the API listens on | `3000` |
| `JWT_SECRET` | Secret used to sign the JSON Web Tokens | `a_long_random_string` |

These values are for development only. Never reuse a real password.

## Error format

Every error is a JSON body with a `msg` key and an appropriate HTTP status.

| Situation | Status | Body |
|---|---|---|
| No token | 401 | `{ "msg": "No token, authorization denied" }` |
| Invalid token | 401 | `{ "msg": "Token is not valid" }` |
| Resource of another user | 403 | `{ "msg": "Forbidden" }` |
| Resource not found | 404 | `{ "msg": "Not found" }` |
| Bad parameter | 400 | `{ "msg": "Bad parameter" }` |
| Other error | 500 | `{ "msg": "Internal server error" }` |

## API routes

Planned routes (none is documented as finished yet). The detailed request and response examples will be added as each route is completed.

| Method | Path | Protected | Description |
|---|---|---|---|
| POST | `/register` | no | Register a new user |
| POST | `/login` | no | Log in |
| GET | `/user` | yes | Logged-in user information |
| GET | `/user/todos` | yes | Todos of the logged-in user |
| GET | `/users/:id` or `/users/:email` | yes | User information |
| PUT | `/users/:id` | yes | Update own account |
| DELETE | `/users/:id` | yes | Delete own account |
| GET | `/todos` | yes | List todos |
| GET | `/todos/:id` | yes | One todo |
| POST | `/todos` | yes | Create a todo |
| PUT | `/todos/:id` | yes | Update a todo |
| DELETE | `/todos/:id` | yes | Delete a todo |

## Database

TODO: tables, fields, constraints, and the relationship between `user` and `todo`.

## Authentication

TODO: how to register, log in, and send the token in the `Authorization: Bearer <token>` header.

## Authors

TODO: team members and roles.
