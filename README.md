# SoDalbo — Restaurant Ordering & Management App

Final-year project: a mobile app for Somaliland, launching first in Borama, that connects customers with restaurants (Customer Portal) and lets restaurant admins run their operations (Admin Portal).

Stack: React Native + Expo (mobile), Node.js + Express (server), MongoDB (database).

## Folder layout

```
sodalbo/
├── README.md          this file
├── CONTRIBUTING.md    how members work: branch → pull request → review → merge
├── .github/           CODEOWNERS (who reviews which folder) and the pull-request template
├── .gitignore         keeps node_modules, .env and build output out of the repository
├── .gitattributes     same line endings on every PC
├── docs/              project plan, API contract, milestones, GitHub setup report
├── design/            Figma exports: screenshots, prototype links, demo video
├── mobile/            Expo app (React Native, expo-router, TypeScript, NativeWind)  → mobile/README.md
└── server/            Express API (Node.js, Mongoose, MongoDB)                       → server/README.md
```

## Run it

1. Server first: [server/README.md](server/README.md) (install, `.env`, seed, start).
2. Then the app: [mobile/README.md](mobile/README.md) (install, `.env` with your PC's IP, Expo Go).

## Working together

One repository for the whole team, as the course requires. Each member owns some folders (see `.github/CODEOWNERS` and [docs/github/REPO_SETUP_REPORT.md](docs/github/REPO_SETUP_REPORT.md)). Every change goes through a branch and a pull request: read [CONTRIBUTING.md](CONTRIBUTING.md) before your first commit.

The build started on 2026-12-08. More detail on local setup: `docs/INTEGRATION_GUIDE.md` §7. What is done so far is in `docs/DEVELOPMENT_PROGRESS.md`.

**Milestone 1 (9 Dec 2026):** `docs/milestones/MILESTONE_1_PLAYBOOK.md` (what to show, Atlas, Postman, GitHub) `docs/milestones/MILESTONE_1_PITCH_AND_QA.md` (pitch script, question bank) and `docs/milestones/MILESTONE_1_TEAM_SPLIT.md` (who does what, GitHub steps for each member). Postman files: `server/postman/`. Pitch deck: `docs/milestones/SoDalbo-Pitch-Milestone1.pptx`.

## Start here

1. `docs/PROJECT_MASTER.md`: scope, decisions, team rules
2. `docs/SYSTEM_ARCHITECTURE.md`: the full folder structure and how the parts connect
3. `docs/UI_UX_GUIDE.md`: design system and every screen
4. `docs/TEAM_WORK_SPLIT.md`: who does what over the 21 days (schedule image: `docs/team-schedule.png`)
