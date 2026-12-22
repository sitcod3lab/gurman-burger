# Гурман Бургер — responsive night kitchen

**Version 3 · 22 December 2026**

This revision keeps the original Г mark and PNG favicon from `0fc4270`. It supersedes the historical v2 layout below. The app remains a static bilingual site with a click-to-call order flow. No backend or payment service is required.

- Use the warm charcoal palette, amber action buttons, red price seal, and locally hosted Oswald, Manrope and JetBrains Mono variable fonts. The same logo, number and item prices appear in both themes.
- The grill and daylight covers are AI-assisted restylings of `assets/images/hero-gurman-burger.jpg`. The menu uses the original photos where available and category symbols for items without a matching image.
- Use a single row of navigation links from 62rem up. Smaller screens use a disclosure with Escape support and a scrollable panel for landscape phones. The wordmark yields space to the controls when text is enlarged.
- Below 45rem, center the cover and stack the photo between the call buttons and opening details. The illustrated category strip replaces the moving text. The price stays upright and no essential content waits for animation or viewport intersection.
- Render the four featured dishes from the same 20 items used for the full menu. Each dish opens a native details dialog with a phone link. Filter and sort in place. Preserve the query, selected category and expanded FAQs across language changes.
- In `assets/data.js`, update both languages when changing menu details. Mirror names, descriptions and prices in the structured data in `index.html`. Keep the original verification date until another menu check is completed.

## Verification

Run `node --test` in the repository root. For browser checks, serve the root over HTTP and open `/tests/responsive.html` in a fresh test tab. The page checks 22 widths, both languages and themes, enlarged text, search, sorting, keyboard focus, category counts, FAQs and item dialogs. It restores the two stored preferences after the run. The Cloudflare asset exclusions keep tests and documentation out of the public files.

## Historical v2 specification

**Version:** 2.0 · 2026-12-21 · Owner: sitcod3.lab
**Status:** Codifies the "night kitchen" theme as shipped on `main` (6ef3efd) plus the premium logo refinement introduced on `feat/premium-logo-spec`.
**Scope:** `index.html`, `assets/styles.css`, `assets/app.js`, `assets/data.js`, `assets/fonts/`, `assets/images/`, `assets/brand/`.

---

### 1. Brand character — "night kitchen"

The site reads like a late-evening grill counter: near-black warm backgrounds, ember amber and deep red accents, ticket-stub navigation, a rotating 300 ден. sticker, and food photographed straight from the official Wolt/Facebook ads. The voice is Macedonian-first, short and concrete ("Горечно од ќошето."). Premium means **restraint and craft inside this character** — not a different brand.

### 2. Logo system

### 2.1 The mark (refined premium version)

The badge is a 48×48 rounded square: dark panel `#0e0503`, hairline stroke `#4a2415`, and a layered burger built from five flat layers plus one soft ember glow:

| Layer | Geometry | Fill |
|---|---|---|
| Ember glow | circle r=17 at (24, 27), radial fade | `#ee9d3d` at 22% → 0% |
| Top bun | shallow dome, x 9→39, base y≈25 | gradient `#f7bb63` → `#d9821f` |
| Sesame | 3 ellipses, rx 1.9, rotated −14°/4°/16° | `#ffe9c4` |
| Lettuce | 6 ruffle waves, slightly wider than the bun | `#7cc242` |
| Patty | rect 30.8×4.6, rx 2.3 | `#4a1a08` |
| Cheese drip | 2 drips falling over the bottom bun | `#f2a83e` |
| Bottom bun | rect 29×4.6, rx 2.3 | gradient `#b45a17` → `#5e1504` |

Rules:

- Draw order is fixed: glow → top bun → sesame → lettuce → patty → bottom bun → cheese drip (the drip overlaps both patty and bottom bun).
- Gradients use `gradientUnits="userSpaceOnUse"` so the mark renders identically wherever it is inlined.
- The mark is always inlined as SVG with `role="img"` and a Macedonian `aria-label`. Never rasterize it.
- Clear space: half the badge width on all sides. Minimum size: 28px (in-header 40px).

### 2.2 Favicon

`assets/brand/favicon.svg` uses the same layered burger at 64×64 with **flat fills only** (no gradients) so it stays legible at 16px. Do not use text-only marks ("ГБ") for the favicon; the burger mark is the identity.

### 2.3 Wordmark

- Pattern: `ГУРМАН·БУРГЕР` — Oswald 700, uppercase, letter-spacing 2px, the middot colored `--amber`.
- Sub-line: JetBrains Mono 8.5px, letter-spacing 3px, uppercase, `--smoke` (e.g. "Скопје · ноќна кујна").
- The footer repeats the wordmark at 28px and paints a giant ghost "ГУРМАН" with a 1px `--ghost-stroke` outline behind the columns. Never fill the ghost word.

### 2.4 Hero sticker

Rotating circular text "ГУРМАН БУРГЕР • СКОПЈЕ • ПРАВО ОД СКАРА •" around a red core with "300 ДЕН.". Spins 22s linear; disabled under `prefers-reduced-motion`.

### 3. Color tokens

Defined once on `:root`, per theme on `[data-theme='dark']` / `[data-theme='light']`. Dark is the default.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#070201` | `#ece0d2` | page background |
| `--bg2` | `#0e0503` | `#f4ece1` | alternating sections, footer |
| `--panel` | `#160806` | `#f4ece1` | cards, inputs |
| `--ink` | `#ece0d2` | `#160a04` | primary text |
| `--tan` | `#ddc09b` | `#6b4a32` | secondary text |
| `--smoke` | `#8a7360` | `#8a7360` | meta text, hairline details |
| `--line` / `--line2` | `#2b120a` / `#4a2415` | 14% / 28% ink | borders |
| `--rust` | `#5e1504` | `#ba4009` | marquee band, gradients |
| `--amber` | `#ee9d3d` | `#ba4009` | accent, prices, focus ring |
| `--red` | `#ce1203` | `#ce1203` | fire accent, brand red |
| `--header-bg` | 93% `#070201` | 94% `#ece0d2` | scrolled header |

Rules: accent pairs are always amber-on-dark or cream-on-red. Never place red text on rust. The cream `#ece0d2` and `#160a04` are the only "paper" values.

### 4. Typography

Self-hosted in `assets/fonts/` (cyrillic + latin subsets, woff2):

- **Oswald** 400–700 — display: `h1.mega`, `h2.big`, section heads, card titles. Always uppercase with negative tracking (−1px on h1).
- **Manrope** 400–800 — body, buttons, descriptions.
- **JetBrains Mono** 400–700 — meta: kickers, eyebrows, prices, ticket nav, footnotes. Letter-spacing 1.5–4px, uppercase.

Hero scale: `clamp(56px, 9vw, 132px)`. Section scale: `clamp(38px, 5.4vw, 72px)`. Body 16px/1.6.

### 5. Layout

- `.wrap`: max 1220px, 24px gutters. Header inner: max 1280px.
- Sections: 96px vertical padding (70px ≤640px). Hero: `min-height: 100svh` with fixed header offset (`--navh` 66px + `--wireh` 56px).
- Grids: hero 1.05fr/0.95fr; picks `repeat(4, 1fr)` → 2 (≤1080px) → 1 (≤640px); about 0.9fr/1.1fr; contact 1fr/1fr. All collapse to one column ≤1080px.
- `scroll-margin-top` on every section equals header height + 4px.

### 6. Components

- **Buttons** `.btn`: 46px min-height, pill, 800 weight. `.btn-fire` = amber→iron→red gradient with ember shadow; `.btn-paper` = ink-on-bg inversion; `.btn-ghost` = hairline border, amber on hover.
- **Ticket nav**: cream stubs hanging from a dashed wire, alternating ±1.6° rotation, hole punched via ::before/::after; active stub turns amber. This is the signature nav — do not flatten it.
- **Menu board**: category headers + rows (no · 64px thumb · name/desc · mono price), dashed separators, ember hover wash.
- **Pick cards 01–04**: numbered ghost digits (92px outline stroke), photo top (16/10), one card `card-red`, one `card-cream` per board for rhythm.
- **FAQ**: grid-template-rows 0fr→1fr expansion, plus icon rotates 45°.
- **Chips / toggles**: 44px min touch targets everywhere (`pointer: coarse` bumps tickets to 12px padding).

### 7. Motion

- Reveals: `.rv` translateY(26px)→0 + opacity, 0.7s `cubic-bezier(0.2, 0.7, 0.2, 1)`, staggered via `--d`.
- Hero: `floaty` 7s on the photo, `pulse` 5s glow, `spin` 22s sticker, `tick` 30s/38s marquees (pause on hover).
- `prefers-reduced-motion: reduce` kills every animation and shows all `.rv` content statically. Only `transform` and `opacity` animate.

### 8. Accessibility

- Skip link to `#main`; `scroll-cue`, marquees, ghost word are `aria-hidden`.
- Live region on the menu grid (`aria-live="polite"`); `aria-pressed` on language + theme toggles; `aria-expanded` on the nav burger and FAQ.
- `focus-visible`: 2px amber outline, 3px offset. Contrast: `--tan`/`--smoke` only on `--bg`/`--panel`, never on accent fills.
- Lang toggles flip `<html lang>` between `mk` and `en`; all strings ride `data-i18n` — never hardcode user-facing copy outside `data.js`.

### 9. Content & data rules

- Facts live in one place: the JSON-LD block and `assets/data.js`. Phone `+38976355403` (076 355 403), address Московска 15г, Скопје 1000, hours 09:00–21:00 daily, Гурман Бургер 300 ден. / Хамбургер 250 ден.
- Every menu/price/photo claim carries its verification date ("проверено …"). Update the date wherever data changes; do not delete the credit line.
- Menu verified 17.12.2026 from the official Facebook/Wolt advertising.

### 10. Don'ts

- No external fonts, CDNs, or trackers; everything self-hosted.
- No new accent colors; the palette above is closed.
- Don't replace the layered burger mark with clip-art, photos, or text-only logos.
- Don't animate `top/left/width/height`; don't blur scrolling content (backdrop-blur only on the fixed header and mobile menu).
