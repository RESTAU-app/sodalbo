# Working on SoDalbo together

Five members, **one repository**: the course checks for one repository with a commit from every member. To keep each other's work safe, nobody pushes straight to `main`. Every change goes **branch → pull request → review → merge**.

Who owns which folder is in [`.github/CODEOWNERS`](.github/CODEOWNERS) and [`docs/github/REPO_SETUP_REPORT.md`](docs/github/REPO_SETUP_REPORT.md).

## The rules

1. **Never commit secrets.** No `.env`, passwords, MongoDB connection strings, JWT secrets or API keys. Only `.env.example`, with placeholders. The `.gitignore` files block `.env`; do not force-add it.
2. **Never push to `main`.** Work on your own branch and open a pull request.
3. **Stay in your folders.** To change a file another member owns, say so in the team chat first; GitHub will ask them to review.
4. **Small pull requests.** One screen, one endpoint or one fix at a time. Easier to review, fewer conflicts.
5. **Run the tests before you open a pull request**, for the part you changed.
6. **The contract is `docs/API_DOCUMENTATION.md`.** If you change what an endpoint takes or returns, update that file and `mobile/src/types/api.ts` in the same pull request.
7. **You must be able to explain your code.** Code a student cannot explain earns no marks.
8. **Payment code and payment credentials belong to the team lead only.** Do not add real ZAAD or eDahab keys anywhere.

## One-time setup

1. Accept the invitation to the repository (email, or github.com/notifications).
2. Tell git who you are, with **the email on your GitHub account**, so your commits count as yours:
   ```powershell
   git config --global user.name "Your Name"
   git config --global user.email "the-email-on-your-github-account"
   ```
3. Clone the repository and install:
   ```powershell
   git clone https://github.com/<organization>/sodalbo.git
   cd sodalbo
   ```
   Then follow [`server/README.md`](server/README.md) and [`mobile/README.md`](mobile/README.md): `npm install` and your own `.env` in each.

GitHub Desktop works too: *File → Clone repository*, then use *Current branch → New branch*, *Commit to <branch>*, *Push origin* and *Create Pull Request* for the steps below.

## Every change

```powershell
git switch main
git pull
git switch -c m2/cart-badge          # your member number / a short name for the change
```

Make the change, run the tests, then:

```powershell
git add <the files you changed>
git commit -m "Show item count on the cart tab"
git push -u origin m2/cart-badge
```

On GitHub, click **Compare & pull request**, fill in the template, and create it. The code owners are asked to review automatically.

- **Reviewer:** read the change, try it if it is a screen, then *Approve* or *Request changes*.
- **Merging:** the team lead (or the author, once approved) clicks **Merge pull request** with **Create a merge commit**. That keeps every member's own commits in the history.
- Afterwards: `git switch main`, `git pull`, and delete the old branch.

## When git says no

| Message | What to do |
|---|---|
| `rejected … fetch first` when pushing | Someone pushed first: `git pull --rebase`, then `git push` |
| `CONFLICT` | Open the file, keep the right lines, delete the `<<<<<<<`, `=======` and `>>>>>>>` markers, then `git add <file>` and `git rebase --continue` (or commit). Unsure? Ask the file's owner |
| `LF will be replaced by CRLF` or the reverse | Harmless: `.gitattributes` keeps line endings the same on every PC |
| You committed a secret | Tell the team lead **at once**. Deleting the file is not enough: the password or key must be changed, because it stays in the history |
