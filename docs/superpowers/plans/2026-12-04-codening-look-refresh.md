# Codening Look Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the landing page feel designed instead of defaulted: bigger tighter type, a monospace technical voice, a token-colored hero glow and quieter micro-interactions — all inside the existing token system, with no new JavaScript.

**Architecture:** Every move lives in SCSS and small template additions. Colors come only from the existing custom properties (`--accent`, `--text-muted`, `--bg`, `--on-accent`) plus one new `--font-mono` token added to both theme partials. Prerendered output stays static: no runtime JS, no animation libraries.

**Tech Stack:** Angular 22 (zoneless, standalone), SCSS with `[data-theme]` token partials, vitest via `ng test`, Playwright MCP for visual verification.

**Spec:** `docs/superpowers/specs/2026-12-04-codening-look-refresh-design.md`

## Global Constraints

- Skins stay token-only: no hardcoded colors anywhere; alpha variants via `color-mix(in srgb, var(--accent) N%, transparent)`.
- No new runtime JavaScript, no animation libraries, no scroll effects.
- Keep owner decisions: centered hero stack, logo-led hero, two themes (midnight-cyan default, daylight-cyan), verbatim contact copy.
- Every rendered color pair stays WCAG AA >= 4.5:1; `npm run check:contrast` is the gate.
- Gates that must stay green after every task: `ng test --watch=false`, `npm run check:contrast`, `npm run format:check`, and after any build `npm run check:links`.
- Commit messages: plain English, one title line, blank line, one bullet per logical change (repo AGENTS.md).

## Review Focus

- A returning visitor on the light theme gets a glow that washes the page out: the glow is accent at 10% alpha over `--bg`; on daylight-cyan that must stay subtle. Pinned by the task-5 screenshot of Daylight Cyan.
- Reduced-motion users get new transitions (underline slide, arrow nudge): every new transition must be disabled by the existing `prefers-reduced-motion` block. Pinned by a guard test in task 4 that reads `src/styles.scss`.
- Prerendered HTML must carry the new kicker text for JS-disabled and pre-hydration visitors: `01 / About` and `02 / Contact` appear in `dist/codening/browser/index.html`. Pinned by the task-5 grep step.
- A theme flip must restyle the new elements too (kickers, glow, handles): they use tokens only, so the task-5 two-theme screenshot pair proves it; a hardcoded color would survive the flip.
- Mono micro-type must not break the contrast gate: kickers use `--accent` on `--bg` (already a gated pair) and handles use `--text-muted` on `--bg` (gated); no new pairs are introduced.

---

### Task 1: Baseline screenshots, mono token and type scale

**Files:**

- Modify: `src/styles/themes/_midnight-cyan.scss`, `src/styles/themes/_daylight-cyan.scss` (add `--font-mono`)
- Modify: `src/styles.scss` (body font-size, h2 size)
- Modify: `src/app/sections/hero/hero.scss` (h1)
- Test: `src/app/theme/theme.service.spec.ts` (extend the stylesheet guard)

**Interfaces:**

- Consumes: nothing.
- Produces: `--font-mono` custom property defined in every theme partial (task 2 consumes it); h1/h2/body type scale.

- [ ] **Step 1: Capture baseline screenshots (before any change)**

Serve the current `dist/codening/browser` (`npx --yes serve dist/codening/browser -l 4422`), and with Playwright capture `docs/superpowers/verification/refresh-before-midnight.png` and `refresh-before-daylight.png` (set `data-theme` via the toggle or `localStorage` + reload). Kill the server.

- [ ] **Step 2: Write the failing test**

In `src/app/theme/theme.service.spec.ts`, inside the existing test `every theme in the manifest has a stylesheet block in styles.scss`, add for each theme:

```ts
expect(partial, `${theme.id} partial must define --font-mono`).toContain('--font-mono');
```

Run: `ng test --watch=false`
Expected: FAIL — the two partials do not define `--font-mono`.

- [ ] **Step 3: Add the token and the type scale**

In both partials, after `--font-body`, add the same line:

```scss
--font-mono: ui-monospace, 'Cascadia Mono', 'Segoe UI Mono', Menlo, Consolas, monospace;
```

In `src/styles.scss`: add `font-size: 1.125rem;` to the `body` rule (line-height 1.6 already there); change the `h2` rule to:

```scss
h2 {
  font-size: clamp(1.75rem, 3.5vw, 2.75rem);
  letter-spacing: -0.015em;
}
```

In `src/app/sections/hero/hero.scss`, change the `h1` rule to:

```scss
h1 {
  font-size: clamp(2.75rem, 6vw, 4.5rem);
  letter-spacing: -0.02em;
  line-height: 1.05;
  margin: 0 0 1.5rem;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `ng test --watch=false`
Expected: PASS (29 tests).

- [ ] **Step 5: Gates and commit**

Run: `npm run check:contrast`, `npm run format:check`, `ng build`.
Expected: ALL PASS, clean, build inside budgets.

```bash
git add src
git commit -m "Scale the type up and add the mono token" -m "- raised the hero headline to a clamp scale with tight tracking and heavier presence
- set section headings big and tight like the display-type sites we researched
- bumped body text to 1.125rem for readability
- added a --font-mono token to both themes for the technical micro-type to come"
```

### Task 2: Mono kickers, handles and colophon

**Files:**

- Modify: `src/app/sections/about/about.html` (kicker), `src/app/sections/contact/contact.html` (kicker), `src/app/sections/site-footer/site-footer.html` (colophon class)
- Modify: `src/styles.scss` (global `.kicker` rule), `src/app/sections/contact/contact.scss` (`.handle` mono), `src/app/sections/site-footer/site-footer.scss` (mono)
- Create: `src/app/sections/about/about.spec.ts`
- Test: `src/app/sections/contact/contact.spec.ts`, `src/app/sections/about/about.spec.ts`

**Interfaces:**

- Consumes: `--font-mono` from task 1.
- Produces: `.kicker` global class (`01 / About`, `02 / Contact` markup contract).

- [ ] **Step 1: Write the failing tests**

Create `src/app/sections/about/about.spec.ts` with one test: renders the kicker `01 / About` and the heading `About`:

```ts
const el = fixture.nativeElement.querySelector('.kicker');
expect(el?.textContent?.trim()).toBe('01 / About');
```

(Standard `TestBed.createComponent(About)` setup like the other section specs.)

In `src/app/sections/contact/contact.spec.ts` add one test: renders the kicker `02 / Contact`:

```ts
const el = fixture.nativeElement.querySelector('.kicker');
expect(el?.textContent?.trim()).toBe('02 / Contact');
```

Run: `ng test --watch=false`
Expected: FAIL — no `.kicker` elements exist yet.

- [ ] **Step 2: Add the kicker markup and rules**

In `about.html`, before the `<h2>`: `<p class="kicker">01 / About</p>`.
In `contact.html`, before the `<h2>`: `<p class="kicker">02 / Contact</p>`.

In `src/styles.scss`, add:

```scss
.kicker {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin: 0 0 0.75rem;
}
```

- [ ] **Step 3: Mono handles and colophon**

In `contact.scss`, add `font-family: var(--font-mono);` and `font-size: 0.875rem;` to `.handle`.
In `site-footer.html`, give the paragraph `class="colophon"`.
In `site-footer.scss`, add to the `p` rule: `font-family: var(--font-mono);`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `ng test --watch=false`
Expected: PASS (35 tests).

- [ ] **Step 5: Gates and commit**

Run: `npm run check:contrast`, `npm run format:check`, `ng build`, `npm run check:links`.
Expected: all green (kicker accent-on-bg and handle muted-on-bg are already gated pairs).

```bash
git add src
git commit -m "Add the monospace technical voice" -m "- added uppercase mono kickers above the About and Contact headings
- set the contact handles in the mono face like the engineering sites we researched
- set the footer colophon line in mono"
```

### Task 3: Hero glow and section rhythm

**Files:**

- Modify: `src/app/sections/hero/hero.scss` (glow + padding)
- Modify: `src/app/sections/about/about.scss`, `src/app/sections/contact/contact.scss` (padding rhythm)

**Interfaces:**

- Consumes: `--accent` token (glow color only).
- Produces: nothing downstream.

- [ ] **Step 1: Implement the glow and rhythm**

In `hero.scss`: give the section stacking isolation and add the glow:

```scss
:host {
  display: block;
  position: relative;
  isolation: isolate;
}

.inner::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -6rem;
  left: 50%;
  transform: translateX(-50%);
  width: min(60rem, 120vw);
  height: 28rem;
  background: radial-gradient(
    closest-side,
    color-mix(in srgb, var(--accent) 10%, transparent),
    transparent
  );
  pointer-events: none;
}
```

Change `.inner` padding-block in hero to `6rem 5rem`.
In `about.scss` and `contact.scss`, change `.inner` padding-block from `4rem` to `clamp(4rem, 8vw, 6.5rem)`.

- [ ] **Step 2: Gates**

Run: `ng test --watch=false`, `npm run check:contrast`, `npm run format:check`, `ng build`.
Expected: all green. (CSS-only; no test asserts layout.)

- [ ] **Step 3: Commit**

```bash
git add src
git commit -m "Give the hero a glow and the sections more breath" -m "- added a token-colored radial glow behind the hero headline
- opened up the section vertical rhythm with a clamp scale"
```

### Task 4: Micro-interactions under a motion guard

**Files:**

- Modify: `src/styles.scss` (`::selection`, extended reduced-motion guard, guard test target)
- Modify: `src/app/sections/site-header/site-header.scss` (nav link underline slide)
- Modify: `src/app/shared/cta-link/cta-link.scss` (arrow nudge on solid CTAs)
- Test: `src/app/theme/theme.service.spec.ts` (guard that the reduced-motion block covers transitions)

**Interfaces:**

- Consumes: nothing.
- Produces: nothing downstream.

- [ ] **Step 1: Write the failing test**

In `src/app/theme/theme.service.spec.ts` add:

```ts
it('disables every transition for reduced-motion users', () => {
  const styles = readFileSync('src/styles.scss', 'utf8');
  const guard = styles.slice(styles.indexOf('@media (prefers-reduced-motion'));
  // The guard must cover every element, not just body.
  expect(guard).toContain('*::after');
  expect(guard).toContain('transition: none');
});
```

Run: `ng test --watch=false`
Expected: FAIL — the current guard only covers `body`, so `*::after` is absent.

- [ ] **Step 2: Implement the interactions and extend the guard**

In `src/styles.scss`:

```scss
::selection {
  background: var(--accent);
  color: var(--on-accent);
}
```

Extend the existing reduced-motion block to:

```scss
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
  }
}
```

(Replaces the body-only rule; the step-1 test now pins `transition: none` inside the guard.)

In `site-header.scss`, on the nav links:

```scss
nav a {
  background-image: linear-gradient(currentColor, currentColor);
  background-size: 0 1px;
  background-repeat: no-repeat;
  background-position: 0 100%;
  transition: background-size 0.2s ease;
  text-decoration: none;
}

nav a:hover,
nav a:focus-visible {
  background-size: 100% 1px;
}
```

In `cta-link.scss`:

```scss
:host.solid a::after {
  content: '\2192';
  display: inline-block;
  margin-left: 0.5rem;
  transition: transform 0.2s ease;
}

:host.solid a:hover::after {
  transform: translateX(2px);
}
```

- [ ] **Step 3: Run test to verify it passes**

Run: `ng test --watch=false`
Expected: PASS (36 tests).

- [ ] **Step 4: Gates and commit**

Run: `npm run check:contrast`, `npm run format:check`, `ng build`.

```bash
git add src
git commit -m "Add quiet micro-interactions behind the motion guard" -m "- slides an underline in under nav links on hover and keyboard focus
- nudges an arrow glyph on the solid call-to-action buttons on hover
- colors the text selection with the accent token
- extended the reduced-motion guard to cover every new transition"
```

### Task 5: Visual verification and evidence

**Files:**

- Create: `docs/superpowers/verification/refresh-after-midnight.png`, `refresh-after-daylight.png`

**Interfaces:**

- Consumes: everything above.
- Produces: committed evidence pair.

- [ ] **Step 1: Full gates**

Run: `ng test --watch=false`, `npm run check:contrast`, `npm run format:check`, `ng build`, `npm run check:links`.
Expected: 36 tests, ALL PASS, clean, build inside budgets, ALL LINKS PASS.

- [ ] **Step 2: Prerender carries the kickers**

Run a grep over `dist/codening/browser/index.html` for `01 / About` and `02 / Contact`.
Expected: both found (prerendered markup carries them pre-hydration).

- [ ] **Step 3: Screenshot both themes**

Serve `dist/codening/browser` on 4422; capture `refresh-after-midnight.png` (default) and `refresh-after-daylight.png` (toggle to light, or set `localStorage['codening-theme']` + reload). Check the glow subtlety on the light theme and that every new element restyles on flip. Kill the server.

- [ ] **Step 4: Commit**

```bash
git add docs/superpowers/verification
git commit -m "Record the look refresh evidence" -m "- added before and after screenshots of both themes"
```
