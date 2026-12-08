# SoDalbo server (Express API)

The SoDalbo REST API: login, restaurants and menus, orders, payment verification and the admin portal. The mobile app talks only to this server; the server talks to MongoDB.

- Base URL: `http://<host>:4000/api/v1` (health check: `GET /api/v1/health`)
- Every response: `{ "success": true, "data": …, "meta"? }` or `{ "success": false, "error": { "code", "message", "details"? } }`
- Full contract: [`../docs/API_DOCUMENTATION.md`](../docs/API_DOCUMENTATION.md). Data model: [`../docs/DATABASE_SCHEMA.md`](../docs/DATABASE_SCHEMA.md).

## Run it

You need Node.js 20 or newer, and MongoDB: either a local MongoDB service or a MongoDB Atlas cluster.

```powershell
cd server
npm install
copy .env.example .env
```

Open `.env` and set at least:

| Variable | What to put |
|---|---|
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/sodalbo` for a local MongoDB, or your Atlas `mongodb+srv://…/sodalbo` string |
| `JWT_ACCESS_SECRET` | a long random string (32+ characters) |
| `SEED_ADMIN_PASSWORD` | the password every demo account will get (8+ characters, a letter and a digit) |

Leave the `PAYMENT_*` lines empty: payments are verified by hand, and only the project owner configures a payment provider.

```powershell
npm run seed      # replaces ALL data in that database with the Borama demo data, and prints the demo logins
npm run dev       # starts the API with auto-restart (npm start = without)
npm test          # 197 tests, on an in-memory MongoDB (no database needed)
npm run lint      # ESLint
npx prettier --check src tests scripts
```

The seed refuses to run against a remote database unless you add `--allow-remote` (`npm run seed -- --allow-remote`), so you never wipe Atlas by accident.

## Folders

| Folder | What is in it | Owner |
|---|---|---|
| `src/config/`, `src/app.js`, `src/server.js` | Settings from `.env`, database connection, the Express app | Member 1 |
| `src/middleware/` | `authenticate`, `requireRole`, `scopeRestaurant`, `validate`, `rateLimits`, `upload`, `errorHandler`, `notFound` | Member 1 |
| `src/routes/`, `src/controllers/` | URL → controller. `auth`, `order`, `webhook`: Member 1. `catalog`, `profile`, `admin/menu`, `admin/upload`, `admin/restaurant`, `admin/profile`: Member 3. `admin/dashboard`, `admin/customers`: Member 4. `admin/orders`, `admin/payments`: Member 1 | see left |
| `src/services/` | Business rules. `order`, `orderStateMachine`, `payment/`, `auth`, `token`, `storage/`, `notify/`: Member 1. `catalog`, `profile`, `admin/menu`, `admin/restaurant`, `admin/profile`: Member 3. `admin/dashboard`, `admin/customer`: Member 4 | see left |
| `src/models/`, `src/queries/` | Mongoose models and database queries | Member 4 |
| `src/validators/` | zod schemas for request bodies | owner of the matching route |
| `src/utils/`, `src/constants/` | Shared helpers and constants | Member 1 |
| `scripts/` | `seed.js`, `seed-data.js`, `create-admin.js` | Member 4 |
| `tests/` | Jest suites by area; `tests/helpers/` and `tests/e2e/`: Member 5 | see `../.github/CODEOWNERS` |
| `postman/` | Milestone 1 Postman collection and environment | Member 3 |

Who reviews what is set in [`../.github/CODEOWNERS`](../.github/CODEOWNERS). How to work on a change: [`../CONTRIBUTING.md`](../CONTRIBUTING.md).

## How it connects

- **Mobile app → server:** HTTPS/HTTP JSON requests to `/api/v1/...` with `Authorization: Bearer <access token>`. The phone reads the address from `EXPO_PUBLIC_API_URL` in `mobile/.env`.
- **Server → MongoDB:** Mongoose, using `MONGODB_URI`. On Atlas (a replica set) the server uses transactions automatically; on a plain local MongoDB it uses ordered writes.
- **Server → payment providers:** not connected. The webhook route answers 501 until the owner adds a provider.

## Never commit

`.env`, `node_modules/`, `uploads/`, real passwords, Atlas connection strings or API keys. `.env.example` keeps placeholders only.
