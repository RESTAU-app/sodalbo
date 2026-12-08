# GitHub setup report: one team repository

Prepared 8 December 2026 for the team lead (Member 1), who creates the Organization and the repository, sets permissions and merges. Nothing here has been committed, pushed or published.

## 1. Decision: one repository, owned folders

The course rubric asks, for Milestone 1 (3 marks): *"Is there ONE repository, with every member as a collaborator?"* The final-repository check on 30 December (3 marks) also reads one repository's history. Separate repositories for `mobile/`, `server/` and `docs/` would put those marks at risk, so the team lead chose **one repository inside the GitHub Organization**, made safe for five people by:

- **owned folders**: `.github/CODEOWNERS` names who reviews each folder;
- **pull requests only**: nobody pushes to `main` (see [`CONTRIBUTING.md`](../../CONTRIBUTING.md));
- **a protected `main` branch**: settings in §5.

## 2. What was prepared, and where

- **Prepared folder:** `C:\Users\hp\OneDrive\Desktop\School\sodalbo`, cut into five member zips in `C:\Users\hp\OneDrive\Desktop\School\sodalbo-parts` (§6). The folder is a clean copy of the working project `qado-restaurant-app`, which was **not changed or moved**: it keeps running the server and Expo.
- **Left out of the copy:**
  - `node_modules/` (rebuilt with `npm install`);
  - `server/.env` and `mobile/.env`, which hold the JWT secret, the seed password and the database address;
  - `.expo/`, upload folders and logs.
  - The `.env.example` files are kept, with placeholders only.
- **Application code: unchanged.** No source file, configuration or asset was edited.
- **Added:**

| File | Purpose |
|---|---|
| `.github/CODEOWNERS` | Who reviews which folder (placeholders to replace with GitHub usernames) |
| `.github/pull_request_template.md` | Checklist on every pull request: tests, no secrets, API contract, "I can explain it" |
| `CONTRIBUTING.md` | The team's rules and the branch → pull request → merge steps, also for GitHub Desktop |
| `.gitattributes` | Same line endings (LF) on every PC; marks images, PDFs and the deck as binary |
| `server/README.md`, `mobile/README.md`, `docs/README.md` | What each module is, how to run it, its folders and their owners |
| `server/.gitignore` | Keeps `.env`, `node_modules`, uploads and logs out even if the root file is changed |
| `docs/github/REPO_SETUP_REPORT.md` | This report |

- **Edited:** the root `README.md` (folder layout, how to run, how to work together); the `.env` lines appended to `mobile/.gitignore`; the GitHub and Atlas steps in `docs/milestones/` (§6).
- **Line endings:** 30 files in `mobile/` have Windows (CRLF) line endings. On the first `git add`, git stores them with LF because of `.gitattributes`. Only invisible line-end characters change; the code is identical.

## 3. Modules and who gets them

The project has two independent code modules plus documentation. They share **no code**: they meet only at the HTTP API.

| Module | Folders | Runs on | Owner (CODEOWNERS) | Reviewer |
|---|---|---|---|---|
| Server core, auth, orders, payments | `server/src/config`, `middleware`, `utils`, `constants`; auth, order, webhook, admin orders and payments routes and services; `services/payment`, `storage`, `notify`; `server/tests/auth`, `orders`, `payments`, `app` | PC / host, Node.js 20+ | **Member 1** | Member 3 |
| Server catalog, profile, admin menu, restaurant, uploads | `catalog`, `profile`, `admin/menu`, `admin/upload`, `admin/restaurant`, `admin/profile` routes, controllers, services, validators; `server/postman/`; their tests and `tests/e2e/security.test.js` | same | **Member 3** | Member 1 |
| Database: models, queries, data | `server/src/models`, `server/src/queries`, `server/scripts` (seed, create-admin); admin dashboard and customers routes, services and tests; `tests/queries` | MongoDB Atlas | **Member 4** | Member 1 |
| Mobile app setup, UI kit, customer portal | `mobile/` setup files, `src/theme`, `src/components/ui`, `src/components/customer`, `src/hooks/customer`, `src/store/CartContext.tsx`, `app/(customer)`, `app/dev` | Android phone (Expo Go) | **Member 2** | Member 1 |
| Sign-in screens, admin portal, QA | `mobile/app/(auth)`, `app/(admin)`, `src/components/admin`, `src/hooks/admin`; `server/tests/helpers`, `server/tests/e2e/workflow.test.js` | same | **Member 5** | Member 1 |
| Mobile API client and login state | `mobile/src/api`, `src/store/AuthContext.tsx`, `src/types`, `src/constants`, `src/utils` | same | **Member 1** | Member 2 |
| Docs and design | `docs/`, `design/` (database, testing and UI guides owned by Members 4, 5 and 2) | — | **Member 1** | Member 3 |

This matches the roles in [`docs/TEAM_WORK_SPLIT.md`](../TEAM_WORK_SPLIT.md) and the Milestone 1 split.

## 4. How the modules work together

```
 Android phone (Expo Go)                    PC or host                        Cloud
┌───────────────────────────┐  HTTP JSON  ┌──────────────────────────┐  Mongoose  ┌─────────────────┐
│ mobile/                   │ ──────────► │ server/                  │ ─────────► │ MongoDB Atlas   │
│ src/api/client.ts         │  /api/v1/…  │ routes → middleware →    │            │ database        │
│ token in secure storage   │ ◄────────── │ controllers → services   │ ◄───────── │ "sodalbo"       │
└───────────────────────────┘  Bearer JWT └──────────────────────────┘            └─────────────────┘
                                                      │ Milestone 3: third-party API, key in server/.env
                                                      ▼
                                            outside service (to be named)
```

- **The contract is [`docs/API_DOCUMENTATION.md`](../API_DOCUMENTATION.md).** Every endpoint's request, response and status codes. A change to an endpoint updates this file and `mobile/src/types/api.ts` in the same pull request.
- **Shared values written twice, which must change together:**
  - order statuses: `server/src/constants/index.js` and `mobile/src/constants/orderStatus.ts`;
  - payment methods and statuses: `server/src/constants/index.js` and `mobile/src/constants/payment.ts`.
- **Configuration:**
  - The app finds the server through `EXPO_PUBLIC_API_URL` in `mobile/.env`.
  - The server finds the database through `MONGODB_URI` in `server/.env`.
  - Each member keeps their own `.env`, copied from `.env.example`.
- **Shared dependencies:** none between the modules. Each has its own `package.json` and `package-lock.json`, and runs `npm install` separately.
  - In `mobile/`, add packages with `npx expo install` so their versions match Expo SDK 58.
  - Dependency changes go through the folder owner (Member 2 for `mobile/`, Member 1 for `server/`).
- **Order of work for one feature:** server endpoint and its tests → `API_DOCUMENTATION.md` → mobile API function and type → screen. The server can be tested alone (`npm test`, Postman). The app needs a running server.
- **Payments:** the app sends a transaction reference; the restaurant admin verifies it by hand. No payment provider is connected (the webhook answers 501). Provider code and credentials are the team lead's alone.

## 5. Team lead's checklist (GitHub)

1. **Organization:** on github.com, *Your profile → Your organizations → New organization* (the Free plan is enough).
2. **Repository:** in the Organization, *New repository* → name `sodalbo`, **empty** (no README, no .gitignore, no license).
   - **Public or private?** On GitHub's Free plan, protected branches and required reviews only work on **public** repositories.
   - With a **private** repository, the steps in `CONTRIBUTING.md` still work, but GitHub will not enforce them.
   - The repository contains no secrets, so public is safe.
3. **Replace the placeholders in `.github/CODEOWNERS`** (`@member1-username` …) with the real usernames.
4. **First push: part 1 only.** The project is published in five parts, one per member, so that each member's own pull request adds the module they own. Follow `HOW_TO_PUBLISH.md`, which comes with the zips in `School\sodalbo-parts` and is not in the repository. Unpack `SoDalbo-part-1-Member1-lead.zip` into an empty folder, then `git init -b main`, check `git status` (**no `.env`, no `node_modules`**), `git add .`, commit, add the remote and `git push -u origin main`.
5. **People:**
   - Invite Members 2–5 to the Organization or as repository collaborators, with **Write** access.
   - Invite the lecturer, **`abdirahman108`**, as a collaborator. This is the username from the course's GitHub assignment.
6. **Protect `main`** (*Settings → Branches → Add branch protection rule*, pattern `main`), after the first push:
   - Require a pull request before merging; 1 approval; **Require review from Code Owners**.
   - Do **not** allow force pushes or deletions.
7. **Merge method** (*Settings → General → Pull Requests*): keep **Allow merge commits**. With merge commits, every member's own commits stay in `main`'s history, which is what the lecturer checks.
8. **Running the app from this folder:** copy your two `.env` files from `qado-restaurant-app` into `sodalbo/server` and `sodalbo/mobile` (they stay ignored), then run `npm install` in both. Until then, keep using `qado-restaurant-app` for demos. Once the team works from GitHub, treat the repository as the one source, so the two folders don't drift apart.

## 6. Tonight: five parts, then the whole

| Part | Member | Area |
|---|---|---|
| 1 | Member 1 | Root files, docs, server core, auth, orders, payments, mobile API client |
| 2 | Member 2 | Mobile setup, UI kit, customer portal, design |
| 3 | Member 3 | Catalog, profile, admin menu, restaurant, uploads, Postman |
| 4 | Member 4 | Models, queries, seed and admin scripts, dashboard, customers |
| 5 | Member 5 | Sign-in screens, admin portal, test helpers, workflow tests |

- Every file is in exactly one part, so the five pull requests never conflict. [`PARTS.md`](PARTS.md) lists each part's files.
- Members 2–5 each unpack their zip on their own branch, fill in their `docs/team/member-N.md`, and open a pull request.
- After merging all five with **Create a merge commit**, run `node docs/github/check-parts.js`. It compares every file with [`parts-manifest.json`](parts-manifest.json), ignoring line endings, and prints **the project is whole**.
- Tested before handover: unpacking the five zips one after another into an empty folder needed no overwrite and gave back all files unchanged.

## 7. Safety check of this folder

Checked on 8 December 2026, before handing over:

- no `.env` file other than the two `.env.example` files;
- no `node_modules`, `.expo`, build output or logs;
- no MongoDB connection string with a password, JWT secret, seed password or API key, searched across every file;
- a fresh install from this folder passes the same tests as the working project (see `TESTING_REPORT.md` for the suites).
