---
name: react-standards
description: PixelPilot's React + TypeScript + Tailwind coding standards. Use when writing, fixing or reviewing React code in this project.
---

# React standards for PixelPilot

The developer writes code to these standards, and the reviewer reviews against
them. If a rule isn't here or in `figma-fidelity`, it isn't a review comment.

## TypeScript
- Strict typing. No `any`, no `@ts-ignore`, no non-null `!` unless you can
  explain why it's safe.
- Each component has a `Props` type or interface declared in the same file.
- Event handlers use React's event types (for example
  `React.FormEvent<HTMLFormElement>`).

## Components
- Function components only. One component per file, file name in PascalCase,
  matching the component name.
- Named exports for components (`export function LoginPage()`).
- Pages (`src/pages/`) compose components. Reusable UI pieces (inputs, buttons,
  cards, links) go in `src/components/`.
- Before creating a component, check `src/components/`. Reuse it, or extend it
  with a prop, rather than making a near-duplicate.
- Variants use props (for example `variant: 'primary' | 'secondary'`), not
  copied components.
- Keep components small. If a file passes about 150 lines, split it.

## State and logic
- Form inputs are controlled (`value` + `onChange`).
- Keep state in the lowest component that needs it.
- Don't store values that can be calculated from other state; calculate them
  during render.
- No `useEffect` for things that can happen in an event handler or during
  render.
- List items use stable, unique `key`s (never the array index if the list can
  change).

## Forms
- Every input has a visible `<label>` linked with `htmlFor`/`id`. A placeholder is
  not a label.
- Correct `type` (`email`, `password`, `text`) and `autocomplete` values
  (`email`, `current-password`, `new-password`, `name`).
- Client-side validation on submit: required fields, valid email format,
  password minimum 8 characters, and matching passwords on signup.
- Show errors as text under the field. Set `aria-invalid` on the field and link
  the message with `aria-describedby`.
- The submit button is a `<button type="submit">`. Disable it while submitting.
- There is no backend. On a valid submit, `console.log` the form values (never
  log passwords in plain text: log `'***'`) and show a success message.

## Accessibility
- Semantic HTML: `<main>`, `<form>`, `<h1>`, `<button>`, `<a>`. No clickable
  `<div>`s.
- Exactly one `<h1>` per page.
- Every image has `alt` text (`alt=""` for decorative images).
- Interactive elements show a visible focus style (`focus-visible:` classes).
- Password fields with a show/hide toggle use a `<button type="button">` with an
  `aria-label`.

## Styling
- Tailwind utility classes only. No new CSS files, no `style={{}}`, no CSS
  modules, no UI libraries.
- Design tokens from Figma live in `@theme` in `src/index.css`, and components
  use those token classes rather than repeating hex values.
- Responsive: layouts work from 375px to 1440px wide with no horizontal scroll.

## Routing
- When there is more than one page, use `react-router-dom` with real routes
  (for example `/login`, `/signup`), and `/` redirects to the main page.
- Links between pages use `<Link>`, not `<a href>`.

## Dependencies
- Don't add packages unless the task needs them. `react-router-dom` is allowed
  for routing. Anything else must be justified in the developer's report.

## Clean code
- No unused imports, variables or files. No commented-out code. No leftover
  starter code from Vite.
- No `console.log` except the form submit log above.
- Clear names: components are nouns (`TextField`), handlers start with `handle`
  (`handleSubmit`), booleans start with `is`/`has` (`isSubmitting`).

## Done checklist
- [ ] `npm run build` passes
- [ ] `npm run lint` passes with no warnings
- [ ] Every acceptance criterion in `task.md` is met
- [ ] Matches the design spec (see `figma-fidelity`)
- [ ] Forms validate, show errors accessibly, and log on submit
- [ ] Works at 375px and 1440px wide
- [ ] No rule in this file is broken
