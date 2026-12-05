# Codening look refresh — type + atmosphere (design, 2026-12-04)

## Intent and why

The landing page reads bland: one type scale, flat backgrounds, no texture or
micro-detail. The owner commissioned a refresh inspired by minimal
one-person developer/studio sites, researched live with Playwright on
2026-12-04 (screenshots in `.playwright-mcp/inspo-*.png`):

- brittanychiang.com — dark slate ground, 48px/700 headline at -1.2px tracking, muted body.
- henry.codes — oversized display section headings (114-189px), warm paper ground.
- tomaszgil.me — monospace for technical meta labels and handles.
- wattenberger.com / rauno.me — restraint and air as the design.
- uitaste.dev (1115 measured pages) — medians 56px headline, 18px body, 40px buttons.

The owner picked the "type + atmosphere" direction from three offered.

## Goals

- Make the page feel designed, not defaulted: stronger type hierarchy, a
  technical mono voice, and quiet atmosphere in the hero.
- Keep every existing owner decision: centered hero stack, logo-led hero,
  two-theme token system, verbatim contact copy, plain-English commits.

## Non-goals / anti-goals

- No new runtime JavaScript; no animation libraries; no scroll effects.
- No layout restructure: the centered hero stack and section order stay.
- No new brand colors; atmosphere uses existing tokens only.
- No contrast regressions: every new rendered pair stays WCAG AA >= 4.5:1.

## Constraints

- Skins stay token-only: all new colors come from the existing custom
  properties (`--accent`, `--text-muted`, `--bg`, `--on-accent`) via
  `color-mix()` where alpha is needed.
- Prerendered static output: everything is SCSS + template markup.
- Gates that must stay green: `ng test --watch=false`, `npm run check:contrast`,
  `npm run check:links`, `npm run format:check`, `ng build` inside budgets.

## Approaches considered

1. Type polish only — scale, mono micro-type, oversized headings, hover
   underlines, selection color. Most conservative; fixes blandness mostly
   through type, leaves the flat background.
2. **Type + atmosphere (chosen)** — approach 1 plus a token-colored radial
   glow behind the hero and more vertical rhythm with hairline section rules.
   Adds depth with pure CSS; the biggest lift per unit of taste risk.
3. Bold composition — approach 2 plus henry-style ghosted oversized section
   words and a vertical-rule hero element. Rejected: fights the owner's
   centered-stack decision and the logo-led hero.

## The design

1. **Type scale.** Hero h1 to `clamp(2.75rem, 6vw, 4.5rem)`, weight 700,
   `letter-spacing: -0.02em`, line-height ~1.05. Section h2s set big and
   tight: `clamp(1.75rem, 3.5vw, 2.75rem)`, `-0.015em`. Body 1.125rem/1.6.
2. **Mono micro-type.** New `--font-mono` token (ui-monospace stack, same in
   both themes). Uppercase mono kickers above section headings — `01 / About`,
   `02 / Contact` — in `--accent`, 0.8125rem, 0.08em tracking. Contact handles
   and the footer colophon line switch to the mono token.
3. **Atmosphere.** Hero gets a `::before` radial glow:
   `radial-gradient(closest-side, color-mix(in srgb, var(--accent) 10%, transparent), transparent)`,
   centered above the headline, `pointer-events: none`. Sections keep their
   `:host` hairline and gain `padding-block: clamp(4rem, 8vw, 6.5rem)`.
4. **Micro-interactions.** In-section links get an underline slide-in
   (background-size 0 -> 100% on hover and focus-visible); primary CTAs get a
   `->` glyph that nudges 2px on hover; `::selection` uses `--accent`/`--on-accent`.
   All transitions sit behind the existing `prefers-reduced-motion` guard.
5. **Verification.** Contrast gate already covers every pair used by kickers
   (accent/bg, muted/bg); no new pairs. Visual proof by Playwright screenshots
   of both themes before and after, committed under
   `docs/superpowers/verification/`.

## What's left for the builder

Exact clamp values, glow size and section padding rhythm are builder's call,
verified against the screenshots and both theme skins.
