# PixelPilot – project rules

PixelPilot is a Vite + React + TypeScript + Tailwind CSS v4 app whose UI is
built from Figma designs.

## Structure
- `src/pages/` – full screens (one page per file, e.g. `LoginPage.tsx`)
- `src/components/` – reusable UI components (one component per file)
- `src/assets/` – images and icons exported from Figma

## Always
- Style with Tailwind utility classes only. No new CSS files, no inline styles,
  no other UI libraries.
- Keep `npm run build` and `npm run lint` passing.
- Put scratch and working files only in `.devin/work/`. That folder is never
  committed.
- Never change files in `.devin/agents/` or `.devin/skills/` unless the user
  asks you to.

## Skills
Before writing or reviewing React code, read these skills and follow them:
- `.devin/skills/react-standards/SKILL.md` – how React code is written here
- `.devin/skills/figma-fidelity/SKILL.md` – how Figma designs become code
- `.devin/skills/git-pr/SKILL.md` – how changes are committed and raised as PRs

## Workflow
New UI from Figma is built with the `/figma-pipeline` command, which runs the
`react-developer` and `code-reviewer` agents in a loop until the review is
clean, then raises a pull request.
