# Your part of the project

We split the work by branch. I do branches 1–3, you do branches 4–6.

| # | Branch | Who |
|---|---|---|
| 1 | `feature/storage` | Pouya |
| 2 | `feature/command-parser` | Pouya |
| 3 | `feature/trainee-commands` | Pouya |
| 4 | `feature/course-commands` | **You** — `1-course-commands.patch` |
| 5 | `feature/export-html` | **You** — `2-export-html.patch` |
| 6 | `feature/cli-input-loop` | **You** — `3-cli-input-loop.patch` |

Your `Mohammad` branch overlaps with branches 1, 2 and 6, so please close it on GitHub
without merging. Your input loop ideas (welcome/goodbye message in green) fit
nicely into branch 6 — feel free to add them there.

## The branches already exist

Your 3 branches are already on GitHub, empty: they start where my
`feature/trainee-commands` ends. You add your code to them as your own commits.

Start only after my 3 pull requests are merged into `main`.
Put the patch files somewhere outside the project folder (e.g. Downloads).

## Branch 4: feature/course-commands

```bash
git fetch
git switch feature/course-commands
git merge origin/main
git apply ~/Downloads/1-course-commands.patch
npm test
git add .
git commit -m "feat(course): add COURSE ADD, UPDATE, DELETE, JOIN, LEAVE, GET and GETALL"
git push
```

Then on GitHub: open a pull request into `main`, I review and approve it, you merge it
with **"Create a merge commit"**.

## Branch 5: feature/export-html (after branch 4 is merged)

```bash
git fetch
git switch feature/export-html
git merge origin/main
git apply ~/Downloads/2-export-html.patch
git add .
git commit -m "feat(export): add EXPORT HTML to save a report of trainees and courses"
git push
```

`git merge origin/main` brings in branch 4, which this one needs. Then pull request,
my approval, merge — same as before.

## Branch 6: feature/cli-input-loop (after branch 5 is merged)

```bash
git fetch
git switch feature/cli-input-loop
git merge origin/main
git apply ~/Downloads/3-cli-input-loop.patch
npm install
npm start
git add .
git commit -m "feat(cli): add the prompt loop that runs commands"
git push
```

`npm install` adds prompt-sync and chalk. Try a few commands with `npm start`
(type `QUIT` to exit) before committing. Then pull request, approval, merge.

## What's in each patch

- **1-course-commands** — all COURSE commands; the business rules (max 20 trainees per
  course, max 5 courses per trainee) in `getJoinError`; tests in `tests/course-rules.test.js`.
- **2-export-html** — the bonus `EXPORT HTML <fileName>` command (required for pairs).
- **3-cli-input-loop** — `src/index.js`: prompt-sync loop, `QUIT` / `q` / CTRL+C to exit,
  errors in red with chalk.

Read through the code before committing — in the technical interview we both get asked how it works.

## Rules from the assignment

- Never push to `main` directly.
- Every pull request must be approved by the other person before merging.
