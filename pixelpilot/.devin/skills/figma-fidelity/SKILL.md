---
name: figma-fidelity
description: How PixelPilot turns Figma designs into React + Tailwind code that matches exactly, and how to check that it does. Use when reading Figma designs, implementing them, or reviewing design accuracy.
---

# Figma fidelity

## Reading a design
- Figma links must point at a frame (`node-id` in the URL). Figma URLs use a
  dash (`12-345`); the Figma tools need a colon (`12:345`).
- Tools: `get_design_context` (layout, styles, reference code),
  `get_variable_defs` (design tokens), `get_screenshot` (visual target),
  `get_metadata` (layer tree, useful when a frame is too large; then fetch child
  frames one by one).
- In the pipeline, the orchestrator has already collected all of this in
  `.devin/work/<slug>/design-spec.md`. Treat that file as the source of truth.
  Use the Figma tools only if you need more detail and they are available.

## Reference code is not final code
Figma's generated code is a starting point. Rewrite it to follow
`react-standards`: split it into components, use real form elements, use token
classes, and remove absolute positioning unless the design really overlaps
elements.

## Matching rules
- **Colors:** exact hex values. Use the token class when a token exists,
  otherwise an arbitrary value (`bg-[#4F46E5]`).
- **Typography:** exact font family, size, weight, line height and letter
  spacing. Load web fonts (for example Inter) with a `<link>` in `index.html` and
  set the default font in `@theme`.
- **Spacing and sizes:** exact padding, gaps, margins, widths and heights from
  auto layout. Use standard Tailwind classes when the value matches the scale
  (16px = `4`), otherwise arbitrary values (`p-[22px]`).
- **Radius, borders, shadows:** exact values (`rounded-[12px]`,
  `shadow-[0_4px_24px_rgba(0,0,0,0.08)]`).
- **Text:** copy all visible text exactly, including capitalization and
  punctuation.
- **Assets:** save images and icons in `src/assets/` and import them. Never
  hotlink Figma URLs and never substitute made-up icons. If an asset can't be
  downloaded, report it rather than replacing it silently.

## Things the design may not show
- **Mobile:** Figma frames are usually desktop. At small widths, keep the same
  styles, stack side-by-side sections vertically, let cards go full width with
  16px side padding, and never scroll horizontally.
- **States:** if the design shows hover, focus, error or disabled states, match
  them. If not, use subtle states based on the design's own colors (for example
  the primary color slightly darker on hover, with a visible focus ring in the
  primary color).

## Fidelity checklist (developer self-check, reviewer check)
- [ ] All colors match the spec
- [ ] Fonts, sizes, weights and line heights match
- [ ] Spacing, sizes and alignment match the layout structure
- [ ] Radius, borders and shadows match
- [ ] All text matches exactly
- [ ] All assets come from the design and are stored locally
- [ ] Nothing was added that isn't in the design, except required error and
      success messages
