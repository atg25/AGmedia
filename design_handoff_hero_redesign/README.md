# Handoff: AGmedia Hero Redesign (Material 3)

## Overview

A redesigned hero section + package preview for **agmedia.vercel.app**, replacing the current generic indigo-on-white SaaS-template look with a committed **Material 3** design language. The redesign covers:

- Top app bar with brand, navigation, and a primary CTA
- Hero block: assist chip status, expressive headline, supporting copy, button group
- Studio snapshot card (large numeric statistic + supporting facts)
- Three-up package preview cards (Starter / Premium / Partnership)
- Light/dark theme toggle (Material 3 tonal palettes — Teal & Midnight)

## About the Design Files

The HTML file in this bundle (`Hero - Final.html`) is a **design reference**, not production code to copy directly. It is a prototype showing the intended visual language, layout, typography, color, motion, and interaction model.

Your task is to **recreate this design in the AGmedia codebase** (currently Vercel-hosted; appears to be Next.js / React based on the URL pattern) using whatever component primitives and conventions are already in place. If the codebase is a from-scratch Next.js app and there is no existing UI framework, consider:

- A minimal MD3 implementation hand-rolled with CSS custom properties (recommended — what the prototype does)
- [`@material/web`](https://github.com/material-components/material-web) web components, if you want stock M3 components and don't mind the bundle weight
- Building React components with Tailwind, using the M3 tokens defined below as Tailwind theme extension

Recreate the design pixel-faithfully — colors, type, spacing, radii, and motion are intentional and specified below.

## Fidelity

**High-fidelity.** Every value below is final. Match exactly.

## Design Direction Summary

| Aspect | Direction |
|---|---|
| **System** | Material 3 (Material You) |
| **Seed color** | Teal `#006A60` |
| **Themes** | Light (default) + Dark (Midnight) |
| **Type** | Outfit (display) + Plus Jakarta Sans (body) |
| **Icons** | Material Symbols Rounded |
| **Shape language** | Mixed scale — pill buttons (full), 16px cards, 28px feature card |
| **Voice** | Confident, plainspoken, anti-jargon |

The "one thing" a visitor should remember: **a small, careful studio — modern, but not slick for slickness' sake.**

---

## Screens / Views

### Hero Page

**Purpose:** Landing-page hero. Above-the-fold conversion: communicate who AGmedia is, what they make, and prompt a primary action.

**Layout (desktop, ≥980px):**

- Page container: full-width, max-width inner of **1320px**, horizontal padding **24px** (page) + **8px** (inner)
- Top app bar: **72px** tall, three-column grid (`1fr auto 1fr`), centered brand
- Hero: two-column grid `1.2fr 1fr`, gap `48px 56px`, `align-items: end`, top padding **48px**
- Packages: three-column grid `repeat(3, 1fr)`, gap **16px**, margin-top **48px**

**Layout (mobile, <980px):** Single column. Nav hidden, exposed via menu icon.

---

## Components (with exact specs)

### 1. Top App Bar (`.appbar`)

| Property | Value |
|---|---|
| Height | 72px |
| Grid | `1fr auto 1fr`, items vertically centered |
| Left | Menu `icon-btn` + "South Jersey" location label |
| Center | Brand lockup (`.brand`) |
| Right | Nav links (`.nav-text` × 3) + "Get in touch" `.btn-filled` |

**Brand lockup**
- "AG" tile: 30×30, `--shape-sm` (8px), `--md-sys-color-primary` bg, `--md-sys-color-on-primary` text, weight 800, font 14px, `--elev-1` shadow
- "AGmedia" text: Outfit 700, 20px, `letter-spacing: -0.01em`

**Nav text buttons (`.nav-text`)**
- Padding `10px 14px`, border-radius `--shape-full`, font 14px / weight 500, color `--md-sys-color-on-surface-variant`
- Hover: color becomes `--md-sys-color-on-surface`, state layer at `currentColor` × `8%` opacity covers the pill
- Copy: **Work**, **Method**, **Packages**

**Icon button (`.icon-btn`)**
- 40×40, full circle, transparent
- State layer: pseudo-element `::before` with `currentColor` background, opacity 0 → 0.08 hover → 0.12 pressed
- 22px Material Symbol inside

### 2. Buttons (`.btn`)

Three variants. All share: height 44px, padding `0 22px`, `--shape-full` radius, font-weight 600, font-size 14px, `letter-spacing: 0.01em`, gap 10px to icon, state layer overlay, 18px icons.

| Variant | Background | Text |
|---|---|---|
| `.btn-filled` | `--md-sys-color-primary` | `--md-sys-color-on-primary`. Hover adds `--elev-1`. |
| `.btn-outlined` | transparent, 1px border `--md-sys-color-outline` | `--md-sys-color-on-surface` |
| `.btn-text` | transparent, padding 0 12px | `--md-sys-color-primary` |

**State layer** (all variants): `::before` overlay using `currentColor`, opacity 0 → 0.08 hover → 0.12 pressed, 150ms ease.

### 3. Assist Chip (`.chip`)

| Property | Value |
|---|---|
| Height | 32px |
| Padding | `0 14px` |
| Background | `--md-sys-color-surface-container-high` |
| Border | 1px `--md-sys-color-outline-variant` |
| Border-radius | `--shape-sm` (8px) |
| Font | 13px, weight 600, `letter-spacing: 0.01em` |
| Width | `max-content` |
| Gap to icon/dot | 8px |

**Pulsing dot (`.pulse`)** inside the chip:
- 8×8, circular, `--md-sys-color-primary` background
- Glow: `box-shadow: 0 0 0 4px color-mix(in oklab, var(--md-sys-color-primary) 22%, transparent)`
- Animation `pulse 1.8s ease-in-out infinite` cycling opacity 1 → 0.45 → 1

### 4. Display Headline (`.headline-display`)

- Font: **Outfit**, weight 600
- Size: `clamp(56px, 8.6vw, 124px)`
- Line-height: 0.98
- Letter-spacing: -0.025em
- Color: `--md-sys-color-on-surface`
- Two lines with `<br>`: "Websites," / "built with **care****.**"

**`.accent` span** wraps "care": color `--md-sys-color-primary`, **italic**, weight 500.

**`.end-dot`** is a decorative circle, *not* a text period:
- `display: inline-block`, 0.22em × 0.22em, `border-radius: 50%`
- `background: --md-sys-color-primary`
- `transform: translateY(-0.05em)`, `margin-left: 0.05em`

### 5. Supporting Copy (`.sub`)

- Font: Plus Jakarta Sans 17px / 1.55
- Color: `--md-sys-color-on-surface-variant`
- Max-width: 54ch
- `text-wrap: pretty`
- Copy: *"A small web studio for small businesses. We design, build, and quietly maintain websites that earn trust on day one and keep working for years — no jargon, no upsells, no template smell."*

### 6. Action Row (`.actions`)

Flex row, `gap: 12px`, `flex-wrap: wrap`. Three buttons in order:

1. **Begin a build** — `.btn-filled`, trailing `arrow_forward` icon
2. **Watch reel · 1 min** — `.btn-outlined`, leading `play_arrow` icon
3. **See recent work** — `.btn-text`

### 7. Feature Card — Studio Snapshot (`.feature-card`)

Filled card with a decorative tonal blob.

| Property | Value |
|---|---|
| Background | `--md-sys-color-surface-container` |
| Border | 1px `--md-sys-color-outline-variant` |
| Border-radius | `--shape-xl` (28px) |
| Padding | 28px |
| Display | flex column, gap 18px |
| `position` | relative, `overflow: hidden` |

**Decorative blob** (`::after`):
- 180×180 circle, `--md-sys-color-primary-container`, opacity 0.55
- Positioned `top: -40px; right: -40px`
- All direct children `position: relative; z-index: 1` so they sit above

**Card head row**: icon tile (36×36, `--shape-sm`, `primary-container`) + "Studio snapshot" label (13px/600, `--md-sys-color-on-surface-variant`), with `north_east` icon-btn on the right.

**Big stat**:
- Font: Outfit 600, `clamp(72px, 10vw, 132px)`, line-height 0.92, letter-spacing -0.04em
- Number: **32**
- Suffix `<small>builds shipped</small>`: 0.28em, weight 500, `--md-sys-color-on-surface-variant`, `transform: translateY(-1.3em); margin-left: 6px`

**Bottom row**: three stat items in a flex `space-between`, top-bordered with `--md-sys-color-outline-variant`, padding-top 18px.
Items:
- *Avg. response* — `< 1 hour`
- *Client rating* — `4.96 / 5`
- *Founded* — `2024`

Each item: key 11px uppercase `letter-spacing: 0.08em` in `--md-sys-color-on-surface-variant`; value Outfit 600 / 18px in `--md-sys-color-on-surface`.

### 8. Package Cards (`.pkg-card`)

Three filled cards. Two are surface-container; the middle "Premium" one is **featured** (primary-container background).

**Base card:**
| Property | Value |
|---|---|
| Background | `--md-sys-color-surface-container-low` |
| Hover bg | `--md-sys-color-surface-container` |
| Border-radius | `--shape-lg` (16px) |
| Padding | 24px |
| Display | flex column, gap 14px |
| Hover | `box-shadow: --elev-1`, `transform: translateY(-1px)` |
| Transition | 200ms ease on `background, box-shadow, transform` |

**Featured variant (`.pkg-card.featured`):**
- Background: `--md-sys-color-primary-container`
- Color: `--md-sys-color-on-primary-container`
- Inner muted text uses `color-mix(in oklab, --on-primary-container 75%, transparent)` for body, `80%` for "who" line
- Inner borders/icons mix `--on-primary-container` at 14–20% as the surface

> **Dark-mode note:** The `.pkg-chip` inside `.featured` deliberately shifts from `tertiary-container`/`on-tertiary-container` (used in light mode for non-featured chips) to `on-primary-container`-tinted surfaces. This is **intentional** — in dark mode the primary-container background is deep enough that a tertiary chip would clash. Keep this override; don't normalize it back to the tertiary palette.

**Icon tile (`.ic`):**
- 44×44, `--shape-md` (12px), `--md-sys-color-surface-container-high` bg, `--md-sys-color-on-surface` icon
- In featured: bg is `color-mix(in oklab, --on-primary-container 14%, transparent)`
- 24px Material Symbol

**Name (`.name`):** Outfit 600, 24px, line-height 1.1, letter-spacing -0.01em. Featured includes a `.pkg-chip` ("Most chosen") inline.

**`.pkg-chip`** (small tag):
- Height 22px, padding `0 8px`, `--shape-full`
- Bg `--md-sys-color-tertiary-container`, text `--md-sys-color-on-tertiary-container`
- 11px, weight 600, `letter-spacing: 0.04em`, uppercase

**Body text:** `.body-m` — 14px / 1.5, `--md-sys-color-on-surface-variant`.

**"Who" footer** (`.who`):
- `margin-top: auto`, `padding-top: 14px`, top border `--md-sys-color-outline-variant`
- Flex row with 18px Material Symbol + text
- Font 13px, color `--md-sys-color-on-surface-variant`

**Arrow badge** (top-right of each card):
- 32×32 circle, absolute `top: 18px; right: 18px`
- Initially rotated `-45deg`; on card hover rotates to `0deg` (250ms ease)
- `--md-sys-color-surface-container-high` bg

**Package contents:**

| Card | Icon | Name | Body | Who |
|---|---|---|---|---|
| Starter | `rocket_launch` | Starter | "A single, considered page to plant your flag online — fast to ship, ready to grow into." | `storefront` · For new businesses |
| Premium *(featured)* | `auto_awesome` | Premium + chip **Most chosen** | "A multi-page website with the search work, structure, and polish to compete in your category." | `trending_up` · For scaling companies |
| Partnership | `handshake` | Partnership | "A custom build with us on retainer — long-term care, analytics, and unhurried iteration." | `workspace_premium` · For established brands |

### 9. Theme Toggle FAB (`.theme-fab`)

Floating action button, fixed bottom-right.

| Property | Value |
|---|---|
| Position | `fixed; right: 24px; bottom: 24px; z-index: 30` |
| Padding | `10px 16px` |
| Background | `--md-sys-color-surface-container-high` |
| Border | 1px `--md-sys-color-outline-variant` |
| Border-radius | `--shape-full` |
| Shadow | `--elev-2` |
| Font | 13px, weight 600 |

Shows current target (e.g. "Dark" with `dark_mode` icon when light is active). Clicking toggles `data-theme="dark"` on `<html>` and persists to `localStorage`.

---

## Interactions & Behavior

### Theme toggle
- On load: read `localStorage.getItem('agm-theme')`. If absent, fall back to `prefers-color-scheme`.
- Click: toggles between `light` and `dark`, persists, updates icon (`dark_mode` ↔ `light_mode`) and label.
- Theme attribute lives on `<html>`: `data-theme="dark"` for dark; absent for light.

### Card hover
- Package cards: lift 1px, gain `--elev-1` shadow, deepen background by one tonal step.
- Arrow badge rotates from `-45deg` to `0deg` (250ms ease).

### Buttons
- State layers: pseudo-element overlay at `8%` hover, `12%` pressed (MD3 spec).
- Filled buttons add `--elev-1` on hover.
- Filled button "Begin a build" should be the focal point — keep it primary on every CTA placement.

### Chip pulse
- 1.8s ease-in-out infinite, opacity 1 → 0.45.
- Pair with a glow halo via `box-shadow`.

### Responsive breakpoints
- **≥ 980px:** desktop two-column hero + three-column packages
- **< 980px:** single column hero, single column packages, nav hidden, brand visible, mobile menu icon active
- **< 560px:** tighter page padding, FAB shifts to `right: 12px; bottom: 12px`

---

## State Management

Minimal. Only one piece of persisted state:

```
agm-theme: 'light' | 'dark'  (localStorage)
```

In React, wrap with a `ThemeProvider` that:
1. Reads `localStorage` + `prefers-color-scheme` on mount
2. Sets `data-theme` on `<html>` (or `<body>`)
3. Exposes a `toggleTheme()` callback to the FAB

No other dynamic state. Booking pulse and stats are static for now.

---

## Design Tokens

### Material 3 color roles — Light (Teal seed)

```css
--md-sys-color-surface: #F7FBF9;
--md-sys-color-surface-container-lowest: #FFFFFF;
--md-sys-color-surface-container-low: #F1F5F2;
--md-sys-color-surface-container: #EBEFEC;
--md-sys-color-surface-container-high: #E5E9E7;
--md-sys-color-surface-container-highest: #DFE4E1;

--md-sys-color-on-surface: #181D1C;
--md-sys-color-on-surface-variant: #3F4947;

--md-sys-color-outline: #6F7977;
--md-sys-color-outline-variant: #BEC9C6;

--md-sys-color-primary: #006A60;
--md-sys-color-on-primary: #FFFFFF;
--md-sys-color-primary-container: #9DF2E4;
--md-sys-color-on-primary-container: #00201C;

--md-sys-color-secondary: #4A6360;
--md-sys-color-on-secondary: #FFFFFF;
--md-sys-color-secondary-container: #CCE8E3;
--md-sys-color-on-secondary-container: #051F1D;

--md-sys-color-tertiary: #455F7B;
--md-sys-color-on-tertiary: #FFFFFF;
--md-sys-color-tertiary-container: #CCE5FF;
--md-sys-color-on-tertiary-container: #001D33;
```

### Material 3 color roles — Dark (Midnight)

```css
--md-sys-color-surface: #101414;
--md-sys-color-surface-container-lowest: #0B0F0F;
--md-sys-color-surface-container-low: #181D1C;
--md-sys-color-surface-container: #1C2120;
--md-sys-color-surface-container-high: #262B2A;
--md-sys-color-surface-container-highest: #313635;

--md-sys-color-on-surface: #DEE4E2;
--md-sys-color-on-surface-variant: #BEC9C6;

--md-sys-color-outline: #889390;
--md-sys-color-outline-variant: #3F4947;

--md-sys-color-primary: #82D5C8;
--md-sys-color-on-primary: #003731;
--md-sys-color-primary-container: #005048;
--md-sys-color-on-primary-container: #9DF2E4;

--md-sys-color-secondary: #B0CCC8;
--md-sys-color-secondary-container: #324B48;
--md-sys-color-on-secondary-container: #CCE8E3;

--md-sys-color-tertiary: #ADC9E8;
--md-sys-color-tertiary-container: #2D4862;
--md-sys-color-on-tertiary-container: #CCE5FF;
```

### Shape scale

```css
--shape-xs: 4px;
--shape-sm: 8px;
--shape-md: 12px;
--shape-lg: 16px;
--shape-xl: 28px;
--shape-full: 9999px;
```

### Elevation

```css
--elev-1: 0 1px 2px rgba(0,0,0,.08), 0 1px 3px 1px rgba(0,0,0,.05);
--elev-2: 0 1px 2px rgba(0,0,0,.10), 0 2px 6px 2px rgba(0,0,0,.07);
```

In dark mode, reduce shadow intensity — MD3 dark surfaces use surface-tint elevation rather than dropped shadows. If shipping a strict M3 implementation, replace `box-shadow` on hover with a tonal shift to the next-higher surface container.

### State layer opacities

```css
--state-hover: 0.08;
--state-pressed: 0.12;
--state-focus: 0.12;
--state-dragged: 0.16;
```

### Typography

| Token | Font family | Weight | Size | Line-height | Tracking |
|---|---|---|---|---|---|
| Display large | Outfit | 600 | `clamp(56px, 8.6vw, 124px)` | 0.98 | -0.025em |
| Display medium | Outfit | 600 | `clamp(44px, 6vw, 80px)` | 1.06 | -0.02em |
| Headline medium | Outfit | 600 | 28px | 1.15 | -0.01em |
| Title large | Outfit | 600 | 22px | 1.25 | 0 |
| Title medium | Plus Jakarta Sans | 600 | 16px | 1.4 | 0.01em |
| Body large | Plus Jakarta Sans | 400 | 17px | 1.55 | 0 |
| Body medium | Plus Jakarta Sans | 400 | 14px | 1.5 | 0 |
| Label large | Plus Jakarta Sans | 600 | 13px | 1 | 0.02em |
| Label small | Plus Jakarta Sans | 600 | 11px | 1 | 0.06em, uppercase |

**Font sources (Google Fonts):**

```html
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0">
```

If self-hosting, download from Google Fonts and serve via your `next/font` setup. Subset Material Symbols to only the icons used (list below) to save bandwidth.

### Spacing

There's no strict 4/8/12 scale enforced — used values are 4, 8, 10, 12, 14, 16, 18, 22, 24, 28, 32, 48, 56, 72px. Codify these into your spacing tokens if you have a scale; otherwise the inline values in the CSS are authoritative.

### Iconography

All icons are **Material Symbols Rounded**, weight 400, opsz 24. Used glyphs (subset list for self-hosting):

- `menu`
- `location_on`
- `calendar_month`
- `arrow_forward`
- `play_arrow`
- `verified`
- `north_east`
- `rocket_launch`
- `auto_awesome`
- `handshake`
- `storefront`
- `trending_up`
- `workspace_premium`
- `dark_mode`
- `light_mode`

---

## Copy (canonical strings)

| Slot | Copy |
|---|---|
| Top-left label | South Jersey |
| Brand wordmark | AGmedia |
| Nav | Work · Method · Packages |
| Top CTA | Get in touch |
| Hero chip | Booking 2 slots this quarter |
| Hero headline | Websites, built with *care*. |
| Hero sub | A small web studio for small businesses. We design, build, and quietly maintain websites that earn trust on day one and keep working for years — no jargon, no upsells, no template smell. |
| Primary CTA | Begin a build |
| Secondary CTA | Watch reel · 1 min |
| Tertiary link | See recent work |
| Card label | Studio snapshot |
| Card big stat | 32 builds shipped |
| Card row | Avg. response: < 1 hour · Client rating: 4.96 / 5 · Founded: 2024 |
| Pkg 1 name | Starter |
| Pkg 1 desc | A single, considered page to plant your flag online — fast to ship, ready to grow into. |
| Pkg 1 audience | For new businesses |
| Pkg 2 name | Premium *(featured, "Most chosen")* |
| Pkg 2 desc | A multi-page website with the search work, structure, and polish to compete in your category. |
| Pkg 2 audience | For scaling companies |
| Pkg 3 name | Partnership |
| Pkg 3 desc | A custom build with us on retainer — long-term care, analytics, and unhurried iteration. |
| Pkg 3 audience | For established brands |

**Notes:**
- The booking number (`2 slots this quarter`) and the "32 builds shipped" / "4.96 / 5" / "2024" stats should be **content-managed** if you have a CMS, since they will drift. If not, keep them as constants in a config module and update on release.

---

## Implementation Notes

### Recommended approach (Next.js, no UI library)

1. Create a `theme.css` file exporting all CSS custom properties under `:root` and `[data-theme="dark"]`. Import in your root layout.
2. Wire a `ThemeProvider` client component that sets `data-theme` on `<html>` and persists to `localStorage`. To **prevent FOUC** (flash of wrong theme on load), add a blocking inline script in your root layout's `<head>` *before* any stylesheets:

```html
<script>
  // Apply saved theme before first paint — must be blocking (no defer/async)
  (function() {
    var t = localStorage.getItem('agm-theme');
    if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  })();
</script>
```

   In Next.js, use `next/script` with `strategy="beforeInteractive"` or place this snippet directly in a custom `_document.tsx` / root `layout.tsx` `<head>`. The key requirement: it must execute **synchronously before the first paint**.
3. Build React components for each block (`<AppBar>`, `<HeroChip>`, `<HeroHeadline>`, `<HeroActions>`, `<StudioSnapshotCard>`, `<PackageCard>`). The HTML structure in `Hero - Final.html` maps 1:1.
4. Replace inline `<span class="material-symbols-rounded">` with whatever icon component pattern your codebase uses, or keep the symbol font.
5. Use `next/font` to load Outfit + Plus Jakarta Sans with `display: 'swap'`. Material Symbols can stay as a stylesheet link; consider subsetting.

### Recommended approach (with `@material/web`)

The hand-rolled CSS gives you finer control. If you want stock M3 components, you can swap:
- `.btn-filled` → `<md-filled-button>`
- `.btn-outlined` → `<md-outlined-button>`
- `.btn-text` → `<md-text-button>`
- `.chip` → `<md-assist-chip>`
- `.icon-btn` → `<md-icon-button>`
- `.feature-card` / `.pkg-card` → `<md-elevated-card>` or `<md-filled-card>`

Note that `@material/web` ships its own styling; you'll still need to set the M3 tokens via CSS custom properties (`--md-sys-color-*`) on the host, which the components already consume.

### Avoid

- Adding box-shadows in dark mode (use tonal shifts).
- Inserting indigo (`#4F46E5`) — the prior brand color. The redesign deliberately moves away from it.
- Re-introducing gradient text fills on the headline.
- Inter / Roboto as type substitutes — they undermine the Outfit + Plus Jakarta pairing.

---

## Assets

No images, photos, or proprietary illustrations are referenced. The "AG" lockup is the only mark and is rendered in HTML/CSS (rounded square tile + uppercase text). If a real logo lands later, swap the `.brand .logo` span for an `<svg>` of equivalent size (30×30, `--shape-sm` corners).

If you want to introduce hero imagery in a later iteration, use a real photograph (workshop / printed proof / local context) — not stock or abstract illustration.

---

## Files

```
design_handoff_hero_redesign/
├── README.md               ← this file
├── Hero - Final.html       ← the design reference (open in any browser)
├── screenshot-light.png    ← visual reference — Light theme
└── screenshot-dark.png     ← visual reference — Dark / Midnight theme
```

Open `Hero - Final.html` in a browser and use the bottom-right FAB to toggle between light and dark to see the full token system in action.

---

## Out of scope (for follow-up)

This handoff is **hero + package preview only**. The remaining sections of the AGmedia site (full Services page, Method/Process steps, full Pricing table, Contact form, Footer) need a follow-up pass to be brought into the Material 3 system. Apply the same tokens, type, and component vocabulary defined here when extending.
