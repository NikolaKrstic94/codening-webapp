# Codening — landing page

Static landing page for Codening, a one-person web application studio.
Built with Angular 22. The finished build is plain HTML/CSS/JS files —
no server or backend needed.

## Commands

```bash
npm install                  # install dependencies
npm start                    # dev server at http://localhost:4200 with live reload
npm test -- --watch=false    # run the test suite once
npm run build                # production build into dist/codening/browser
npx serve dist/codening/browser   # serve the finished static site locally
```

The build prerenders the full page into `dist/codening/browser/index.html`,
so the text and links are there before any JavaScript runs. The output uses
relative paths (`baseHref: "./"`), so you can upload the `browser` folder to
any static host. One caveat: opening `index.html` straight from disk renders
the prerendered page but the browser blocks module scripts on `file://`, so
interactivity (the theme switcher) needs a local server — use the `npx serve`
line above, or any static host.

## Themes

The site ships with ten color themes. Each theme is one SCSS file in
`src/styles/themes/` that only sets CSS custom properties
(`--bg`, `--surface`, `--text`, etc.). Every component uses those tokens and
never hardcodes a color, so the whole page restyles by switching one
`data-theme` attribute on the `<html>` tag.

- `src/app/themes.ts` — the theme list (id, display name, dark or light).
- `src/app/theme.service.ts` — holds the chosen theme, saves it in
  `localStorage`, and sets the `data-theme` attribute.
- `src/index.html` — a small inline script applies the saved theme before
  the page first paints.
- `scripts/check-contrast.mjs` — checks every theme's text colors against
  their backgrounds and fails if any pair drops below the WCAG AA ratio of
  4.5:1. Run it with `node scripts/check-contrast.mjs` after touching any
  theme file.

To add a theme: add a partial in `src/styles/themes/`, import it in
`src/styles.scss` under a new `[data-theme="..."]` selector, add it to
`themes.ts`, and add its id to the list in the inline script in
`index.html`. The contrast script picks up theme files automatically.

## Picking a final theme

A floating switcher in the bottom-right corner exists only to compare the
ten skins. When the winner is chosen, change three things:

1. `DEFAULT_THEME` in `src/app/themes.ts` — that theme's id (this is what
   Angular applies on boot and what the logo light/dark choice follows).
2. the `data-theme` attribute and the fallback in the inline script in
   `src/index.html` — so the page paints the new default before Angular
   starts.
3. delete the `<app-theme-switcher />` tag from `src/app/app.html` (plus
   its import in `src/app/app.ts` and the `theme-switcher.*` files).

Then run `npm test -- --watch=false` and `node scripts/check-contrast.mjs`;
the theme guard tests fail loudly if any of the three lists drift apart.
Everything else keeps working untouched.

## Guards and formatting

- `Assets/` at the repo root holds the original logo artwork (opaque tiles).
  `scripts/cut-logo-background.ps1` cuts the background out of those sources
  and writes the transparent, trimmed files the site uses into
  `public/assets/`. Nothing in the app reads `Assets/` directly.
- `npm run format:check` — prettier over `src/**` (line endings pinned to LF);
  `npm run format` fixes what it flags.
- `npm run check:contrast` — WCAG AA check over every theme's rendered pairs.
- `@angular/router` stays in `package.json` even though the app never imports
  it: `@angular/ssr` declares it in its `peerDependencies`, and removing it
  breaks the install. The site itself is router-free on purpose.
