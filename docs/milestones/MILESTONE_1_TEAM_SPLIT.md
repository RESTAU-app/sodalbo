# Milestone 1 — who does what (Wednesday 9 December 2026)

Online version to share with the team (kept in sync manually): https://claude.ai/artifact/8EcEqbNesCxMCmDNKMkY5Z

Five people: **Member 1 is the team lead and repo owner**; Members 2–5 have the roles in [TEAM_WORK_SPLIT.md](../TEAM_WORK_SPLIT.md). Replace "Member N" with real names.

Two rules from the assessment plan drive this split:
- **Every member needs at least one commit from their own GitHub account.** A member with no commit gets 0 for the individual question.
- **Code you cannot explain earns 0.** So each member presents, and answers questions on, the part closest to their own role.

---

## 1. The split at a glance

| | Member 1 — Team lead (owner) | Member 2 — Customer app & design | Member 3 — Backend API | Member 4 — Database | Member 5 — Admin app & QA |
|---|---|---|---|---|---|
| **Publish tonight** | Creates the repo, pushes the whole project, invites Members 2–5. Then commits `docs/team/member-1.md` | Commits `docs/team/member-2.md` | Commits `docs/team/member-3.md` | Commits `docs/team/member-4.md` | Commits `docs/team/member-5.md` |
| **Other prep tonight** | Sets up MongoDB Atlas; names the third-party API in slide 9 and the pitch | Practises the phone demo (Welcome → Login) | Practises the Postman run (requests 3 → 8) | Learns `MenuItem.js` field by field; checks the data in Atlas with Member 1 | Runs the full rehearsal with a stopwatch; owns the demo-day checklist (§5) |
| **In the pitch** | Slides 1–3 (problem, data); slides 9–10 (roadmap, third-party API, close) | Slides 6–7 + **live phone demo** (NativeWind screens) | **Live Postman demo**: create, read, update, delete | Slide 8 (server, middleware, the menu-item model) + shows Atlas during Postman | Slides 4–5 (the two users, the two portals); keeps time |
| **Files to be able to explain** | `.gitignore`, `server/src/middleware/authenticate.js`, `server/.env.example`, folder structure | `mobile/src/components/ui/Button.tsx`, `TextLink.tsx`, `Banner.tsx`, `mobile/app/(auth)/welcome.tsx`, `login.tsx`, `mobile/tailwind.config.js` | `server/src/routes/admin/menu.routes.js`, `server/src/controllers/admin/menu.controller.js`, `server/src/middleware/validate.js`, `errorHandler.js`, `server/postman/` | `server/src/models/MenuItem.js`, `server/src/config/db.js`, `server/scripts/seed.js` | `mobile/app/(auth)/admin-login.tsx`, `server/tests/e2e/workflow.test.js`, `server/src/middleware/requireRole.js` |
| **Leads these questions** (question bank) | 18–22 (GitHub, security, third-party API) | 1–6 (app, NativeWind, components, navigation, forms) | 7–12 (Express, middleware, status codes, errors) | 13–17 (model, cents, soft delete, Atlas, restaurant scoping) | 23 (why Borama), testing, and backup for any section |

Everyone reads all 23 answers in [MILESTONE_1_PITCH_AND_QA.md](MILESTONE_1_PITCH_AND_QA.md): the lecturer may ask anyone anything.

---

## 2. Publishing to GitHub tonight: five parts, then the whole

One repository in our GitHub Organization: `https://github.com/<organization>/sodalbo`. The project is cut into **five parts, one zip per member**. Every file is in exactly one part (list: [`docs/github/PARTS.md`](../github/PARTS.md)). Each member publishes their part through their own pull request; when all five are merged, the repository is the whole project. Nobody touches another member's files, so nobody can overwrite anybody.

Member 1 sends each member their zip together with `HOW_TO_PUBLISH.md`, which has every command. In short:

1. **Member 1, first:**
   - Create the repository.
   - Unpack part 1 into an empty folder.
   - Put the members' usernames in `.github/CODEOWNERS` and fill in `docs/team/member-1.md`.
   - Push it to `main`.
   - Invite Members 2–5 and the lecturer **`abdirahman108`**.
   - Protect `main`.
2. **Members 2–5, any order:**
   - Set git's email to your GitHub account's email, then clone the repository.
   - Make your branch: `git switch -c mN/part-N`.
   - Unpack **your** zip into the repository folder.
   - Fill in `docs/team/member-N.md` in your own words.
   - Commit, push the branch, and open a pull request.
3. **Member 1, last:**
   - Merge every pull request with **Create a merge commit**, then `git pull`.
   - Run `node docs/github/check-parts.js`. It must say **the project is whole**.
   - Check *Insights → Contributors*: all five names must be there.

Until all five parts are merged, `main` will not run. That is expected. **No code changes tonight**: the code that works now is the code we show. You must be able to explain the files in your part, because the history shows that you added them.

## 3. The pitch: run order (4:40, stopped at 5:00)

The speaker notes in the deck ([SoDalbo-Pitch-Milestone1.pptx](SoDalbo-Pitch-Milestone1.pptx)) follow this order and these times.

| Time | Who | Slide | What |
|---|---|---|---|
| 0:00–0:10 | Member 1 | 1 | Who we are; "dalbo" means order; we start in Borama |
| 0:10–0:35 | Member 1 | 2 | The problem: phone calls, payments checked by SMS, guessing |
| 0:35–1:00 | Member 1 | 3 | The data: 73% use mobile money, 15% have a bank account, 78% use ZAAD |
| 1:00–1:15 | Member 5 | 4 | The two users: Amina (customer), Hassan (restaurant) |
| 1:15–1:35 | Member 5 | 5 | One app, two portals; each restaurant sees only its own data |
| 1:35–1:50 | Member 2 | 6 | The five steps of an order |
| 1:50–2:45 | Member 2 | 7 + **phone** | Our screens and components; **live:** Welcome → Log in → empty submit (field errors) → wrong password (red Banner) |
| 2:45–3:15 | Member 4 | 8 | Server, middleware, Atlas; the menu item is our main data item |
| 3:15–4:15 | Member 3 | (stay on 8) **Postman** | **Live:** 3 CREATE → 201, 4 READ → 200, 6 UPDATE → 200 (Member 4 refreshes Atlas: price changed), 7 DELETE → 200, 8 READ again → 404 |
| 4:15–4:35 | Member 1 | 9 | Milestones 2 and 3; the third-party API through our server, key in `.env` |
| 4:35–4:40 | Member 1 | 10 | "Order. Pay. Eat." Thank you, questions |

While the questions run, keep GitHub *Insights → Contributors* and `.gitignore` open in a tab.

---

## 4. Template for `docs/team/member-N.md`

```markdown
# Member N — <full name>

- Student ID:
- GitHub username:
- Role in the team: <from TEAM_WORK_SPLIT.md>
- In the Milestone 1 pitch I: <your part from §3>

## Files I can explain
- <file>: <one sentence on what it does>

## My answers, in my own words
<The questions you lead (§1), each answered in 2–3 sentences without copying.>
```

Writing the answers yourself is the best practice for the one-minute question.

---

## 5. Tomorrow, before our slot (set up while the group before us presents)

| Who | Check |
|---|---|
| Member 5 | Laptop and phone on **the same network** (a member's phone hotspot is safest). `mobile/.env` has the laptop's IP on that network. In `server`: `npm start` shows `transactions on`. In `mobile`: `npx expo start`, phone scanned, app on the Welcome screen, logged out |
| Member 3 | Postman: collection imported, environment **SoDalbo local** selected, `adminPassword` typed in *Current value* only, requests 0–2 already run |
| Member 4 | Atlas open on *Browse Collections → sodalbo → menuitems* |
| Member 1 | Deck open on slide 1; GitHub *Insights → Contributors* in a tab; `Button.tsx` open in the editor |
| Member 2 | Phone charged, brightness up, Expo Go open, notifications muted |

Full set-up details: [MILESTONE_1_PLAYBOOK.md](MILESTONE_1_PLAYBOOK.md) §6.
