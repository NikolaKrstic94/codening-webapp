# Codening Landing Page — Design Doc

Date: 2026-12-04 · Status: pending approval · Size: small

## Intent

A starter landing page for **Codening**, a one-person web application
development company (the owner, solo). The page is a *hiring-me page in the
disguise of a flag-in-the-ground page*: it never pitches; it states what
Codening is, keeps a "Get in touch" door open everywhere, and lets visitors
draw their own conclusion. It is a good start, not the final word — content
will evolve.

## Goals

- Single static page, English, no backend, no runtime server: `ng build`
  output must work as plain static files (any host, or opened directly).
- One page, three sections: **Hero**, **About**, **Contact** (+ slim header
  and footer).
- **10 visual themes** as 10 separate SCSS files, switchable live on the
  page via a visible switcher widget, so the owner can compare and pick.
- Contact channels: email (`mailto:codening.life@gmail.com`), WhatsApp
  (`https://wa.me/971585388694`), LinkedIn
  (`https://www.linkedin.com/in/nikolakrstic94`).
- Uses the existing brand: `Assets/` logo set (full logo + co-mark, dark and
  light cuts).

## Non-goals

- No router, no multiple pages, no SEO campaign, no analytics, no CMS,
  no animations beyond light CSS transitions, no dark-mode auto-detection
  (themes replace that idea), no deployment setup yet.

## Anti-goals

- Looking like a sold-out agency template or a sales funnel.
- Fancy for fancy's sake — "nothing too fancy" was the brief.
- A theme switcher that survives as visual clutter on the final chosen
  theme (it must be trivially removable/hideable).

## Constraints

- Angular 22 (CLI 22.3.0, Node 24.23.0 installed globally — verified).
- Static output only: prerendered index, no SSR server; base href must stay
  portable (`./`).
- All 10 themes must meet WCAG AA contrast (text/background, buttons, links).
- Angular best practices (from the official CLI MCP guide): standalone
  components, OnPush, signals, `input()`/`output()`, native control flow,
  `inject()`, no `@HostBinding`/`@HostListener`, no `ngClass`/`ngStyle`,
  `NgOptimizedImage` for the logo.

## Approaches considered

1. **Ten separate static HTML pages** — ten full variants to flip through
   as files. *Rejected:* ten copies of content to keep in sync; the user
   explicitly asked for one site with a switcher.
2. **One component structure + 10 SCSS theme files driven by CSS custom
   properties, switched via `data-theme` attribute. (Chosen)** — structure
   and content exist once; each SCSS file only defines a token palette
   (colors, radii, fonts, spacing flavor). Live switcher flips one attribute
   on `<html>`; choice persists in `localStorage`. Trades: all themes ship
   in one stylesheet (negligible — token blocks are tiny) in exchange for
   zero duplication and instant switching.
3. **Compile SCSS per theme at build time into 10 CSS files, swap `<link>`
   at runtime** — true runtime CSS swapping. *Rejected:* 10 HTTP requests
   machinery, FOUC handling, and build plumbing for no real benefit at this
   size; option 2's bundled custom properties are leaner and behave better.

## Decisions made by the owner

- Purpose (hiring-me disguised as flag-in-the-ground), sections (Hero +
  About + Contact), contact channels (mailto + WhatsApp + LinkedIn),
  language (English), 10 SCSS theme files with on-page switcher buttons.
- Logo assets and contact details as listed above.

## Calls made by the builder (correctable)

- **About keeps the solo-studio veil** — "Codening is a one-person studio…"
  with no personal name on the page (owner did not object; veil was the
  suggested default).
- Theme mechanics: CSS custom properties scoped under
  `[data-theme="<name>"]` in `src/styles/themes/_theme-<n>-<name>.scss`;
  component styles reference only `var(…)` tokens — swapping a theme never
  touches components. Default theme: brand navy (logo-derived).
- Logo light/dark cut is selected per theme via a token
  (`--logo-url`), not JS branching.
- Theme switcher: small floating widget (bottom-right), 10 labeled buttons
  or one compact dropdown; keyboard accessible, `aria-pressed` state,
  persisted via `localStorage`, isolated in its own component so it can be
  deleted in one line later.
- Theme lineup (names are drafts, palettes anchored to brand hues):
  01 Brand Navy (dark) · 02 Brand Paper (light) · 03 Midnight Cyan ·
  04 Terminal Green · 05 Slate Mono · 06 Warm Sand · 07 Deep Teal ·
  08 High Contrast · 09 Soft Mint · 10 Cyan→Green Duo.
- Scaffold in this repo root (app at root level, not a nested folder);
  `ng new codening --directory .` style; assets copied into
  `src/assets/` from `Assets/`.
- Hero headline direction (copy finalized in the plan): "Web application
  developer. One studio. No handoffs."

## Left to the builder

- Exact token palettes per theme (each AA-checked), typography choice
  (self-hosted or system stack to stay build-simple), section copy within
  the agreed tone, responsive breakpoints (single column mobile),
  footer wording.
