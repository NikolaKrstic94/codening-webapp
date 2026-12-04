# Codening Landing Page Implementation Plan

> Execution note: all tasks below are complete. Commit messages in the
> history follow the plain-English convention in AGENTS.md (title line plus
> dash bullets), not the conventional-commit prefixes this plan originally
> sketched.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** A single-page static Angular 22 landing site for Codening with 10 switchable SCSS themes and an on-page theme switcher.

**Architecture:** One standalone component tree (header, hero, about, contact, footer, switcher) styled exclusively through CSS custom properties; 10 theme files each define one token block scoped to `[data-theme="<id>"]` on `<html>`; a root `ThemeService` flips the attribute and persists the choice.

**Tech Stack:** Angular 22.3.0 (standalone, vitest default runner, no router, no SSR), SCSS, TypeScript strict.

**Spec:** `docs/superpowers/specs/2026-12-04-codening-landing-design.md`

## Global Constraints

- Angular CLI 22.3.0, Node 24.23.0 — already installed globally; commands from repo root `N:\Projects\codening-webapp`.
- No router, no SSR (`--ssr=false`); build stays static-output with prerendered `index.html`; `baseHref` is `./` in `angular.json`.
- Every component: standalone, `changeDetection: ChangeDetectionStrategy.OnPush`, signals, `input()`/`output()` where applicable, native control flow (`@if`/`@for`), `inject()`, no `@HostBinding`/`@HostListener` (use `host: {}`), no `ngClass`/`ngStyle`, images via `NgOptimizedImage`.
- Component styles may reference ONLY these custom properties: `--bg, --surface, --text, --text-muted, --accent, --on-accent, --border, --radius, --content-max, --font-display, --font-body`.
- Contact values verbatim: `mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry` · `https://wa.me/971585388694` · `https://www.linkedin.com/in/nikolakrstic94`.
- Unit tests via `ng test` (vitest); run non-interactively with `ng test --watch=false`; every UI behavior gets a `.spec.ts`.
- Commit steps: run `git add <paths>` + `git commit -m "..."`; if the executor's permission rules deny git writes, emit the exact commands in the task report for the user to run.

## Review Focus

- Corrupted/unknown value under `localStorage["codening-theme"]` → app loads default `brand-navy`, never crashes. (Task 2 tests)
- `localStorage` throws (private mode/blocked) → reads and writes fail silently, switching still works for the session. (Task 2 tests)
- Theme switcher always renders exactly 10 keyboard-operable `<button>`s, `aria-pressed` mirrors the active theme. (Task 5 tests)
- Contact links are byte-exact per Global Constraints, external ones with `target="_blank" rel="noopener"`. (Task 4 tests)
- Pre-JS static serve: prerendered `dist/.../index.html` contains hero copy and `assets/...` logo URLs so the page reads complete before JS boots. (Task 6 checks)

---

### Task 1: Scaffold app at repo root with assets wired

**Files:**
- Create: Angular workspace files (`package.json`, `angular.json`, `tsconfig*.json`, `src/`, `public/`, `.editorconfig`, `.gitignore`)
- Modify: `angular.json` (build option `baseHref`), `src/index.html`
- Create: `public/assets/` (4 logo PNGs copied from `Assets/`)

**Interfaces:**
- Consumes: nothing.
- Produces: app shell `src/app/app.ts` (class `App`), global stylesheet `src/styles.scss`, vitest configured; static assets at URL `assets/<file>.png`.

- [x] **Step 1: Scaffold into a temp dir and move to root.** From repo root run:
  `ng new codening --directory tmp-scaffold --style=scss --ssr=false --skip-git --defaults --interactive=false`
  then `Move-Item tmp-scaffold/* .` (skip `README.md` — keep the existing one; delete the scaffold's), remove `tmp-scaffold`. Expected: `ng new` exits 0; root now has `package.json`, `angular.json`, `src/`, `public/`, `.gitignore`.
- [x] **Step 2: Copy logos.** `Copy-Item Assets/*.png public/assets/` (create dir). Expected: 4 PNGs under `public/assets/`.
- [x] **Step 3: Set `baseHref`.** In `angular.json` → `projects.codening.architect.build.options` add `"baseHref": "./"`.
- [x] **Step 4: Edit `src/index.html`.** `<html lang="en" data-theme="brand-navy">`, `<title>Codening — Web Application Development</title>`, `<meta name="description" content="Codening is a one-person web application studio: design, build and maintenance of modern web apps.">`, `<link rel="icon" href="assets/codening-co-light.png">`.
- [x] **Step 5: Verify.** `npm run build` (or `ng build`) → exit 0 and `dist/codening/browser/index.html` exists; `ng test --watch=false` → scaffold specs pass.
- [x] **Step 6: Commit** `git add -A` + `git commit -m "chore: scaffold Angular 22 app with logo assets and static base href"`

### Task 2: Theme manifest + ThemeService

**Files:**
- Create: `src/app/themes.ts`, `src/app/theme.service.ts`, `src/app/theme.service.spec.ts`

**Interfaces:**
- Consumes: Task 1 app.
- Produces:
  - `themes.ts`: `export type ThemeId = 'brand-navy' | 'brand-paper' | 'midnight-cyan' | 'terminal-green' | 'slate-mono' | 'warm-sand' | 'deep-teal' | 'high-contrast' | 'soft-mint' | 'cyan-green'`; `export interface Theme { readonly id: ThemeId; readonly label: string; readonly dark: boolean }`; `export const THEMES: readonly Theme[]` (that id order; labels: Brand Navy, Brand Paper, Midnight Cyan, Terminal Green, Slate Mono, Warm Sand, Deep Teal, High Contrast, Soft Mint, Cyan & Green; `dark`: true for brand-navy, midnight-cyan, terminal-green, deep-teal, high-contrast, false otherwise); `export const DEFAULT_THEME: ThemeId = 'brand-navy'`; `export const THEME_STORAGE_KEY = 'codening-theme'`.
  - `theme.service.ts`: `export class ThemeService` (`providedIn: 'root'`): `readonly theme = signal<ThemeId>`; `readonly isDark = computed<boolean>`; `readonly themes = THEMES`; `setTheme(id: ThemeId): void` — sets signal, sets `document.documentElement.dataset.theme`, persists to `localStorage`, swallowing storage errors. On construction: initial id = stored value if it is in `THEMES`, else `DEFAULT_THEME`; applies id to `<html>` immediately.

- [x] **Step 1: Write failing `theme.service.spec.ts`** (vitest + `TestBed.runInContext`/`createComponentFactory` free-service pattern — inject via `TestBed.inject(ThemeService)`), tests:
  - `defaults to brand-navy and sets data-theme attribute when storage is empty` → `service.theme()` is `'brand-navy'`; `document.documentElement.dataset.theme === 'brand-navy'`.
  - `falls back to default for unknown stored value` → `localStorage.setItem('codening-theme', 'not-a-theme')` before inject → `theme()` is `'brand-navy'`.
  - `restores valid stored theme` → stored `'terminal-green'` → `theme()` is `'terminal-green'`, `isDark()` true.
  - `setTheme updates signal, attribute and storage` → `setTheme('soft-mint')` → all three updated, `isDark()` false.
  - `survives localStorage access throwing` → stub `Storage.prototype.getItem`/`setItem` to throw → inject works, defaults applied, `setTheme('deep-teal')` does not throw and updates signal+attribute.
- [x] **Step 2: Run** `ng test --watch=false` → new spec FAILS (module missing).
- [x] **Step 3: Implement `themes.ts` then `theme.service.ts`** per Interfaces; storage reads in try/catch.
- [x] **Step 4: Run** `ng test --watch=false` → all PASS.
- [x] **Step 5: Commit** `"feat: theme manifest and ThemeService with persistence"`

### Task 3: Ten SCSS theme files + global base styles

**Files:**
- Create: `src/styles/themes/_brand-navy.scss`, `_brand-paper.scss`, `_midnight-cyan.scss`, `_terminal-green.scss`, `_slate-mono.scss`, `_warm-sand.scss`, `_deep-teal.scss`, `_high-contrast.scss`, `_soft-mint.scss`, `_cyan-green.scss`
- Modify: `src/styles.scss`

**Interfaces:**
- Consumes: `data-theme` ids from Task 2 (must match exactly).
- Produces: all 11 tokens defined for every `[data-theme="<id>"]`; `body`/`:root` base (font, color, `background: var(--bg)`) consumed by all later tasks.

- [x] **Step 1: Create the 10 files.** Each file: one block `[data-theme="<id>"] { --bg: …; --surface: …; --text: …; --text-muted: …; --accent: …; --on-accent: …; --border: …; --radius: …; --content-max: 72rem; --font-display: …; --font-body: …; }` plus a header comment naming its two primary text-on-background pairs for contrast review. Anchor palettes: brand-navy from `#131C2B` bg with cyan `#1CA3D4` and mint `#52D185` accents; brand-paper mirrors it on `#EFF3F6`; the other eight are builder-designed (one dark green-on-black terminal theme, one monospace-flavored slate theme, one warm off-white/sand, one deep teal, one pure black/white/yellow high-contrast, one light mint, one cyan→green duotone). Every `--on-accent`/`--accent` and `--text`/`--bg` pair must pass WCAG AA (≥4.5:1).
- [x] **Step 2: Rewrite `src/styles.scss`:** `@use` all 10 theme files; global base — `*, *::before, *::after { box-sizing: border-box }`, `body { margin:0; background: var(--bg); color: var(--text); font-family: var(--font-body); line-height: 1.6 }`, `h1,h2,h3 { font-family: var(--font-display) }`, `a { color: var(--accent) }`, smooth `background-color/color` transition on `body`.
- [x] **Step 3: Verify:** `ng build` exit 0; then `Select-String -Path dist/codening/browser/styles.*.css -Pattern 'data-theme=' -AllMatches | ForEach-Object { $_.Matches.Count } | Measure-Object -Sum` → sum ≥ 10.
- [x] **Step 4: Commit** `"feat: ten switchable theme token files"`

### Task 4: Page components — header, hero, about, contact, footer

**Files:**
- Create: `src/app/site-header.ts` + `.html` + `.scss` (selector `app-site-header`), `src/app/hero.ts` (`app-hero`), `src/app/about.ts` (`app-about`), `src/app/contact.ts` (`app-contact`), `src/app/site-footer.ts` (`app-site-footer`), each with inline `templateUrl`/`styleUrls` per scaffold convention; specs `contact.spec.ts`, `site-header.spec.ts`
- Modify: `src/app/app.ts`, `src/app/app.html` (or template), `src/app/app.scss`

**Interfaces:**
- Consumes: `ThemeService` (Task 2), tokens (Task 3), `assets/` logos (Task 1).
- Produces: composed page in `App`; ids `#about` and `#contact` on the respective sections.

- [x] **Step 1: Write failing `contact.spec.ts`** — render `ContactComponent`; assert anchors exist with exact `href`s `mailto:codening.life@gmail.com?subject=Codening%20project%20inquiry`, `https://wa.me/971585388694`, `https://www.linkedin.com/in/nikolakrstic94`; the two external ones have `target="_blank"` and `rel="noopener"`.
- [x] **Step 2: Write failing `site-header.spec.ts`** — with default theme renders `img[src*="codening-full-logo-light.png"]`; after `TestBed.inject(ThemeService).setTheme('brand-paper')` + `fixture.detectChanges()` renders `…-dark.png`.
- [x] **Step 3: Run** `ng test --watch=false` → both FAIL.
- [x] **Step 4: Implement components and compose in `App`.**
  - `SiteHeaderComponent`: injects `ThemeService`; template `@if (themeService.isDark()) { <img ngSrc="assets/codening-full-logo-light.png" width="120" height="110" … > } @else { …-dark.png }` (`NgOptimizedImage` imported; logos are ~12:11 PNGs; CSS height ~40px; `alt="Codening"`); nav anchors `About → #about`, `Contact → #contact`, plus mailto CTA button labeled `Get in touch`.
  - `HeroComponent` exact copy — `h1`: `Web applications, built by one studio.`; lead `p`: `Codening is a one-person web application studio. Design, architecture, code, deployment, upkeep — the same pair of hands end to end.`; secondary `p`: `No account managers. No handoffs. No telephone game.`; mailto CTA `Get in touch`.
  - `AboutComponent` (`<section id="about">`, `h2`: `About`) exact copy: `Codening is a one-person web application studio. One senior developer handles the whole journey — requirements, architecture, interface, deployment and long-term maintenance. Small enough that you always talk to the person writing your code; disciplined enough that it ships on modern engineering practice: TypeScript, Angular, tested and typed.`
  - `ContactComponent` (`<section id="contact">`, `h2`: `Contact`) lead `p`: `Tell me what you need built — a reply usually comes the same day.`; three links labeled `Email`, `WhatsApp`, `LinkedIn`.
  - `SiteFooterComponent`: `© 2026 Codening — web application development.`
  - Shared visual language in component SCSS using only tokens: content max width via `--content-max`, `--radius` on cards/buttons, buttons solid `--accent`/`--on-accent`.
- [x] **Step 5: Run** `ng test --watch=false` → all PASS.
- [x] **Step 6: Commit** `"feat: landing page sections with contact links"`

### Task 5: Theme switcher widget

**Files:**
- Create: `src/app/theme-switcher.ts` + `.html` + `.scss`, `src/app/theme-switcher.spec.ts`
- Modify: `src/app/app.ts`, `src/app/app.html`

**Interfaces:**
- Consumes: `ThemeService` (`themes`, `theme`, `setTheme`) from Task 2.
- Produces: floating widget in `App`; nothing consumes it.

- [x] **Step 1: Write failing `theme-switcher.spec.ts`** — renders exactly 10 `button.theme-switcher__option`; button labels match `THEMES` labels in order; the active theme's button has `aria-pressed="true"`, others `"false"`; clicking `Terminal Green` sets `TestBed.inject(ThemeService).theme()` to `'terminal-green'` and `document.documentElement.dataset.theme` likewise.
- [x] **Step 2: Run** `ng test --watch=false` → FAIL.
- [x] **Step 3: Implement `ThemeSwitcherComponent`** — `@for (let t of themeService.themes; track t.id)` rendering `<button class="theme-switcher__option" type="button" [attr.aria-pressed]="themeService.theme() === t.id" (click)="themeService.setTheme(t.id)">{{ t.label }}</button>`; floating bottom-right fixed container with `--surface`/`--border` styling, small swatch dot per button via `background: var(--accent)` is NOT possible across themes in one widget — instead render label text only; widget itself uses tokens so it re-skins live. Add to `App` template last element.
- [x] **Step 4: Run** `ng test --watch=false` → PASS (Task 2/4 specs still green).
- [x] **Step 5: Commit** `"feat: floating theme switcher with persisted choice"`

### Task 6: Static-output verification and live theme walkthrough

**Files:** none new (report screenshots into `docs/superpowers/verification/`).

**Interfaces:** Consumes everything; produces final evidence.

- [x] **Step 1:** `ng test --watch=false` → all specs pass; `ng build` → exit 0.
- [x] **Step 2: Prerender proof:** `Select-String dist/codening/browser/index.html -Pattern 'built by one studio|assets/codening-full-logo'` → both patterns present (Review Focus line 5).
- [x] **Step 3: Serve & click through:** `npx --yes serve dist/codening/browser -l 4422` (background); with Playwright MCP open `http://localhost:4422`, screenshot default (brand-navy); click switcher buttons for `Brand Paper`, `Terminal Green`, `High Contrast`, screenshot each into `docs/superpowers/verification/`. Expected: hero, sections, and switcher visible; page restyles live per click.
- [x] **Step 4: Kill the server; final commit** `"docs: verification screenshots"` (or report commands if git is denied).

