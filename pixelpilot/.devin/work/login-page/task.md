# Task: login-page

## Requirement (verbatim)
Build the login page and make it as a first page to run

## Figma
- Link: https://www.figma.com/design/fgFNx2u9oVv417tf1FpxKZ/Signup-and-Login--Community-?node-id=4-78
- fileKey: fgFNx2u9oVv417tf1FpxKZ
- nodeId: 4:78

## Acceptance criteria
- A `LoginPage` in `src/pages/` that reproduces the Figma design exactly
  (see design-spec.md for tokens, layout, text, assets).
- The login page is the first screen the app renders (wire it into
  `src/App.tsx` / `src/main.tsx` so `npm run dev` shows it).
- Email and Password are real, typeable input fields styled like the design
  (label text + underline). Login is a real button; "Signup Here" is a
  link-styled element (no destination required).
- All Figma asset URLs downloaded into `src/assets/`; no temporary Figma
  URLs left in code.
- Tailwind utility classes only; no new CSS files, no inline styles.
- `npm run build` and `npm run lint` pass.

## Meta
- Base branch: main
- Slug: login-page
- Branch to create at ship time: feature/login-page
