## Summary
Adds the PixelPilot login page built from the Figma design and makes it the
first screen the app renders. Includes a reusable TextField component with
controlled inputs and accessible validation.

## Figma
- https://www.figma.com/design/fgFNx2u9oVv417tf1FpxKZ/Signup-and-Login--Community-?node-id=4-78

## Changes
- `src/pages/LoginPage.tsx` – full login screen matching the design
- `src/components/TextField.tsx` – reusable underline input with label and error
- `src/assets/line.svg` – downloaded Figma asset
- `src/index.css` – design tokens in `@theme`
- `src/App.tsx` – renders LoginPage
- `.gitignore` – ignore `.devin/work/`

## Code review history
- Round 1: approved (no comments)

## Verification
- npm run build: pass
- npm run lint: pass
