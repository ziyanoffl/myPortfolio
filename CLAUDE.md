# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal portfolio designed as a printed "career report": paper and ink with one vermilion accent, Newsreader plus IBM Plex Mono, real charts instead of decoration. It uses Create React App, React 16 and plain CSS, with no UI, animation or icon libraries. It is deployed to GitHub Pages (`homepage` in package.json).

Use the user-level `anti-slop-design` skill before any visual change. Keep the report direction, and don't reintroduce gradients, glass, icon-card grids, mockups or icon fonts.

## Commands

```bash
npm start            # dev server on localhost:3000
npm run build        # production build to build/ (CI=true makes warnings fatal)
npm test             # jest smoke test (src/App.test.js); single test: npm test -- -t "name"
npm run check-format # prettier check (js, css, json)
npm run format       # prettier write
npm run deploy       # gh-pages -b master -d build (publishes the build to the master branch)
```

## Architecture

- **All content lives in `src/portfolio.js`.** Dates are `"YYYY-MM"`, and `end: null` means current. An education entry can use `year` instead of `start`/`end` when only the completion year is known; the timeline draws it dotted. Derived values are computed in `components/Report.js`, not stored:
  - years in data
  - tenure in months
  - the "today" marker
- **Sections:** `App.js` holds the `SECTIONS` list, which drives:
  - the roman numerals
  - the cover's table of contents
  - the masthead nav and scroll-spy
  - render order

  `Projects` is added only when `projects` is non-empty. Section components live in `components/Report.js`, and the two charts (`Timeline` = Fig. 1, `Bars` = Fig. 2) live in `components/Charts.js`. Date helpers are in `lib/dates.js`.
- **Motion:** `components/Motion.js` provides:
  - `Reveal`, which adds `.in` through the shared IntersectionObserver in `hooks/useInView.js`. Its variants are `up`, `fade`, `lines`, `rule` and `fig`.
  - `Lines`, for masked word rise.
  - `Counter`.

  The CSS does all the animation, keyed off `.in`. Chart bars, the tenure bars and the today marker animate when their parent `.fig` or `.ledger-row` gets `.in`. Animate only `transform` and `opacity`. The `prefers-reduced-motion` block at the end of `App.css` must list any new animated element.
- **Styling:** `src/index.css` holds the tokens (light "Day edition" and dark "Night edition", keyed on `html[data-theme]`), the base styles and the static paper grain. `src/App.css` holds everything else. The theme is stored in localStorage key `nightEdition` and defaults to the system preference.
- jsdom has no `matchMedia` or `IntersectionObserver`; the hooks guard for both, so tests render without mocks.

## Formatting

Prettier 2 via `.prettierrc` (no bracket spacing, `v => ...` arrows). Run `npm run format` rather than hand-formatting.
