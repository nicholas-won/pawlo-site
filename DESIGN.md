# Design System: The Sticker Chart (web)

The marketing site follows the iOS app's design system. The source of truth is `Pawlo/DESIGN.md` in the app repo. This file records how that system translates to the web. It replaces "The Compassionate Editorial" (cream, mustard, coral, Plus Jakarta Sans), which is retired.

## North star
Pet care as a chart on the fridge. Each finished task wears a die-cut vinyl sticker in the color of the person who did it, with their face and the time. Open tasks are dashed slots. The one task due now is violet. Everything else stays calm, so the stickers carry all of the color.

## Color
Tokens live in `src/app/globals.css`. Use the Sticker Chart names in new work. The legacy names (`--surface`, `--primary`, …) are kept only as aliases.

- **Sheet** `--sheet` #EDF1F6 is the page ground. `--sheet-deep` #E2E8F0 is one step darker, for wells.
- **Paper** `--paper` #FFFFFF is for cards and lists.
- **Ink** `--ink` #12141B is for text and buttons. Use `--ink-2` for secondary text. `--ink-3` is for decoration only, never for text people must read.
- **Vinyl** `--vinyl-tomato`, `--vinyl-cobalt`, `--vinyl-grass`, `--vinyl-sun`, `--vinyl-bubblegum`, `--vinyl-teal`. Each color means one person. Use it only on a sticker or a member's face, never for decoration, categories or links.
- **Due violet** `--due` #6E3BFF and `--due-wash` mark the one due-now slot and its phrase. Nothing else uses them: no buttons, links or focus rings.

## Type
- **Titles and sticker text:** `--font-display`. That is SF Pro Rounded (via `ui-rounded`) on Apple devices, and Nunito 700–900 elsewhere. Weight is 800 with tight tracking.
- **Reading text:** `--font-primary`, the system SF Pro stack.
- **Times and counts:** tabular figures (the `.tabular` class).
- **No Apple font files.** Never serve one. The concept's `pawlo-rounded.woff2` is preview-only. The OG image uses Nunito (OFL, `src/app/fonts/`).

## Shape and depth
- Everything is round. Buttons and stickers are capsules. Lists and cards use 24px radii, photo tiles 30px.
- Depth is tonal, from paper on sheet. **Only stickers cast shadows** (`--sticker-shadow`). Cards, lists, phones and sections are flat.
- Stickers have a 3px white kiss-cut edge, a slight tilt and a top sheen.

## Components
- **Sticker and slot specimens** are in `src/components/home/home.module.css`.
- **The interactive hero chart** is `src/components/home/StickerChart.tsx`. Partner stickers drop in, the visitor taps to slap their sticker on, and medication takes a press and hold. It honors Reduce Motion.
- **Buttons** are ink capsules (`.btn--primary`) or ink-at-7% capsules (`.btn--secondary`), 48px or taller, and scale to 0.95 on press.
- **Screenshots** are real app captures (`public/screenshots/chart-*.png`) in a plain ink phone frame.

## Rules
- No eyebrow or kicker labels above titles (`.label-tag` renders nothing).
- No checkmark lists styled as progress, no progress rings, no hero numerals.
- No gradient blobs, glows or ambient shadows.
- Say only what the app does today. Check pricing claims against the app's `docs/revenue-model.md`.
