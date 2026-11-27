---
name: git-pr
description: How PixelPilot changes are committed, pushed and raised as a GitHub pull request. Use only when told to ship approved work.
---

# Commit and open a pull request

Only run this after the code review is approved. Never force-push, never push
to the base branch, and never merge the PR.

## 1. Check the state
1. `git branch --show-current` must be the base branch given in your prompt.
2. `git status --porcelain` – note every changed and new file.
3. Run `npm run build` and `npm run lint` one last time. If either fails, stop
   and report `STATUS: BLOCKED`.

## 2. Create the branch
- Name: `feature/<slug>` (the slug is the task folder name).
- `git switch -c feature/<slug>`. Your uncommitted changes move with you.
- If that branch already exists, use `feature/<slug>-2` (then `-3`, and so on).

## 3. Stage only the right files
- Add files by path: `git add src/ index.html package.json package-lock.json`
  plus any other file this task changed (for example `.gitignore`).
- Never stage `.devin/work/`, `.env*`, `.devin/mcp_config.local.json` or any
  file containing a secret.
- Run `git status` and check that only intended files are staged.

## 4. Commit
Use Conventional Commits:

```
feat(<area>): <what was added, in under 60 characters>

- <main change>
- <main change>

Built from Figma: <link(s)>
Code review: approved after <N> round(s)
```

`<area>` is short, for example `auth` for login or signup pages. Write the
message to `.devin/work/<slug>/commit-msg.txt` and commit with
`git commit -F .devin/work/<slug>/commit-msg.txt`.

## 5. Push
`git push -u origin feature/<slug>`

If the push fails with an authentication error, stop and report
`STATUS: BLOCKED` with the error. Don't try other credentials.

## 6. Open the pull request
Get the owner and repo from `git remote get-url origin`.

Write the PR description to `.devin/work/<slug>/pr-body.md`:

```markdown
## Summary
<2–3 sentences on what this PR adds>

## Figma
- <link(s)>

## Changes
- <file or component> – <what>

## Code review history
- Round 1: <n> comments – <one-line summary of what was fixed>
- Round <N>: approved

## Verification
- npm run build: pass
- npm run lint: pass
```

Then create the PR, using the first option that is available:
1. **GitHub MCP:** call `create_pull_request` with owner, repo, title (the
   commit subject), head `feature/<slug>`, base `<base branch>` and the body
   from `pr-body.md`.
2. **GitHub CLI:**
   `gh pr create --base <base branch> --head feature/<slug> --title "<commit subject>" --body-file .devin/work/<slug>/pr-body.md`

## 7. Report
Reply with the branch name, the commit hash (`git rev-parse --short HEAD`) and
the PR URL.
