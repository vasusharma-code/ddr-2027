# Apple-Style Design System — Web Adaptation (Light Theme)

> Reference for a fast, refined, motion-rich Next.js marketing site. Values sourced from Apple HIG (typography, materials, color, motion — current iOS 26/27 "Liquid Glass" era), the Apple iOS & iPadOS 27 UI kit (verified accessible; specs below follow HIG where the kit's internal values aren't extractable), and Apple.com's shipped CSS behavior. Everything here is implementation-ready: copy tokens verbatim.

## Principles

- **Content is the interface.** Chrome recedes; photography, product, and type carry the page. No decorative panels competing with content (HIG: "deference").
- **Depth from materials, not borders.** Separate layers with translucency + blur + soft shadows — never with hard 1px gray outlines everywhere (Liquid Glass: a distinct functional layer floating above content).
- **One accent color, used sparingly.** Links, primary actions, and key highlights only. Everything else is grayscale hierarchy (HIG Color: "use color sparingly in nongame apps").
- **Hierarchy through weight and size, not extra fonts.** One typeface (SF Pro / Inter), weights 400–700, distinct sizes per role. HIG: minimize typefaces; avoid Ultralight/Thin/Light weights (illegible at small sizes).
- **8pt grid everywhere.** Spacing, sizing, and radii snap to 4/8 multiples. Nothing arbitrary.
- **Concentric geometry.** Nested rounded corners share a center of curvature (inner radius = outer radius − padding), so surfaces feel machined, not stacked.
- **Motion is physical and purposeful.** Springs, not linear tweens. Brief, precise feedback; cancellable; never blocks input; never the only channel for information (HIG Motion).
- **Translucency earns its cost.** Glass on floating chrome only (nav, sticky bars, modals) — not on content cards that sit on flat backgrounds (HIG: don't use Liquid Glass in the content layer).
- **Accessibility is table stakes.** 44px touch targets, visible focus rings, reduced-motion support, contrast-safe label colors on every material.
- **Whitespace is the layout.** Sections breathe (96–160px rhythm); max content width is narrow (~980px) so type measures 45–75 characters.

## Color tokens

iOS system colors in **light** appearance (exact values from HIG Color specifications), adapted to CSS variables. Apple's own note applies: don't hard-code these inside native apps — on the web, hard-coding is the point.

```css
:root {
  /* Backgrounds */
  --bg-primary:   #FFFFFF;   /* systemBackground (light) */
  --bg-secondary: #F5F5F7;   /* Apple.com signature light gray; iOS systemGray6 = #F2F2F7 */
  --bg-tertiary:  #F2F2F7;   /* systemGroupedBackground (light) — alt section banding */
  --bg-elevated:  #FFFFFF;   /* cards/sheets on top of --bg-secondary */

  /* Labels (iOS light dynamic colors) */
  --label-primary:   rgba(0, 0, 0, 0.85);      /* near-black, softer than #000 on glass */
  --label-solid:     #000000;                  /* on solid white only */
  --label-secondary: rgba(60, 60, 67, 0.60);   /* iOS secondaryLabel (light) */
  --label-tertiary:  rgba(60, 60, 67, 0.30);   /* iOS tertiaryLabel */
  --label-quaternary:rgba(60, 60, 67, 0.18);   /* disabled/watermark */
  --placeholder:     rgba(60, 60, 67, 0.30);   /* iOS placeholderText */

  /* Separators */
  --separator:        rgba(60, 60, 67, 0.36);  /* iOS separator (light) — lets content ghost through */
  --separator-opaque: #C6C6C8;                 /* iOS opaqueSeparator (light) */
  --hairline:         rgba(0, 0, 0, 0.08);     /* non-iOS convention for glass edges */

  /* Accent — one system blue (iOS systemBlue light) */
  --accent:        #007AFF;
  --accent-hover:  #0071E3;   /* Apple.com button blue */
  --accent-active: #0064D2;
  --accent-visited:#007AFF;
  --on-accent:     #FFFFFF;

  /* Status (iOS light values) — use only for real status */
  --red:    #FF3B30;  --orange: #FF9500;  --yellow: #FFCC00;
  --green:  #34C759;  --mint:   #00C7BE;  --teal:   #30B0C7;
  --cyan:   #32ADE6;  --indigo: #5856D6;  --purple: #AF52DE;
  --pink:   #FF2D55;  --brown:  #A5845E;

  /* Grays (iOS systemGray 1–6, light) */
  --gray1: #8E8E93;  --gray2: #AEAEB2;  --gray3: #C7C7CC;
  --gray4: #D1D1D6;  --gray5: #E5E5EA;  --gray6: #F2F2F7;

  /* Glass materials (light) — see Materials & depth for full recipe */
  --glass-nav:        rgba(251, 251, 253, 0.80); /* Apple.com global nav */
  --glass-card:       rgba(255, 255, 255, 0.65);
  --glass-thin:       rgba(255, 255, 255, 0.40);
  --glass-edge:       rgba(255, 255, 255, 0.55); /* top sheen highlight */

  /* Focus */
  --focus-ring: 0 0 0 3px rgba(0, 125, 250, 0.35); /* pair with 2px accent outline */
}
```

Rules: dark text on light glass only; test label contrast against the *most colorful* content that can scroll beneath the material; never place `--label-secondary` on `--glass-thin` (too low contrast — mirrors HIG's quaternary-label-on-thin-material warning).

## Typography scale

Font stack — SF Pro on Apple devices via system stack, Inter (self-hosted, `next/font`) everywhere else:

```tsx
// app/layout.tsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
// <html className={inter.variable}>
```

```css
:root {
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display",
               var(--font-inter), "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}
body { font-family: var(--font-sans); font-synthesis: none; text-rendering: optimizeLegibility; }
```

Scale maps iOS text styles (Large default column: size / leading / weight, tracking in em from HIG SF Pro tracking table) to web roles. Marketing display sizes extrapolate above `largeTitle` the way Apple.com does:

| Token | px / rem | Weight | Line-height | Letter-spacing | iOS analogue |
|---|---|---|---|---|---|
| `display-xl` | 64 / 4 | 600 | 1.05 | +0.005em | marketing hero |
| `display` | 56 / 3.5 | 600 | 1.07 | +0.006em | marketing hero (56pt: +6/1000em) |
| `title-xl` | 48 / 3 | 600 | 1.08 | +0.007em | marketing section |
| `title-lg` | 40 / 2.5 | 600 | 1.10 | +0.010em | marketing section (40pt: +10) |
| `title-md` | 34 / 2.125 | 600 | 1.12 | +0.012em | Large Title 34/41, +12 |
| `title-sm` | 28 / 1.75 | 600 | 1.14 | +0.014em | Title 1 28/34, +14 |
| `headline` | 22 / 1.375 | 600 | 1.27 | −0.012em | Title 2 22/28, −12 |
| `headline-sm` | 20 / 1.25 | 600 | 1.25 | −0.023em | Title 3 20/25, −23 |
| `body-lg` | 19 / 1.1875 | 400 | 1.47 | −0.024em | xLarge Body 19/24, −24 |
| `body` | 17 / 1.0625 | 400 | 1.47* | −0.026em | Body 17/22, −26 |
| `callout` | 16 / 1 | 400 | 1.50 | −0.020em | Callout 16/21, −20 |
| `subhead` | 15 / 0.9375 | 400–500 | 1.33 | −0.016em | Subhead 15/20, −16 |
| `footnote` | 13 / 0.8125 | 400 | 1.38 | −0.006em | Footnote 13/18, −6 |
| `caption` | 12 / 0.75 | 400 | 1.33 | 0 | Caption 1 12/16, 0 |
| `caption-xs` | 11 / 0.6875 | 400 | 1.18 | +0.006em | Caption 2 11/13, +6 (legal minimum size) |
| `eyebrow` | 12 / 0.75 | 600 | 1.2 | +0.06em, uppercase | marketing addition |

\* Use 1.29 (22/17) for single-line UI text; 1.47–1.6 for multi-column paragraphs. Never go below 11px (HIG iOS minimum). Numerals in stats/prices: `font-variant-numeric: tabular-nums`.

Fluid display sizes: `font-size: clamp(2.5rem, 1.2rem + 5vw, 4rem)` for `display`, `clamp(2rem, 1.1rem + 3.2vw, 2.5rem)` for `title-xl`. Body copy stays fixed (17px) — only display/titles scale.

## Spacing & layout

```css
:root {
  /* 4/8pt grid */
  --sp-1: 4px;   --sp-2: 8px;   --sp-3: 12px;  --sp-4: 16px;
  --sp-5: 20px;  --sp-6: 24px;  --sp-8: 32px;  --sp-10: 40px;
  --sp-12: 48px; --sp-16: 64px; --sp-20: 80px; --sp-24: 96px;
  --sp-32: 128px; --sp-40: 160px;

  --container: 980px;    /* Apple.com content column */
  --container-wide: 1200px;
  --gutter: clamp(20px, 5vw, 48px);
  --nav-h: 48px;         /* Apple.com global nav height */
}
```

- **Section rhythm:** `padding-block: clamp(64px, 10vw, 160px)` — 64px mobile, 96–160px desktop. Alternate `--bg-primary` / `--bg-secondary` bands; no borders between sections.
- **Vertical stack inside a section:** eyebrow → title (mt 12px) → body (mt 20px) → CTA row (mt 32px). Title-to-content always ≥ 20px.
- **Grid:** 4 columns mobile, 8 at ≥734px, 12 at ≥1068px; gap 16px mobile / 24px desktop.
- **Card padding:** 24px mobile, 32px desktop. Modal padding: 24px, radius per system below.
- **Safe-area gutters (fixed bars & full-bleed):** `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, then `padding-inline: max(var(--gutter), env(safe-area-inset-left)) …` and `padding-bottom: max(16px, env(safe-area-inset-bottom))` on sticky/fixed elements.
- Measure: body text column 640–720px max (45–75 chars).

## Corner radius system

Concentric rule: **inner radius = outer radius − padding** (so nested corners share a center of curvature). Values echo iOS 26/27's rounder Liquid Glass geometry:

```css
:root {
  --r-xs:  6px;   /* chips inside 12px-padded containers */
  --r-sm:  8px;   /* inputs, small media */
  --r-md:  12px;  /* buttons (non-capsule), menus, tooltips */
  --r-lg:  16px;  /* inner cards */
  --r-xl:  20px;  /* standard card */
  --r-2xl: 28px;  /* hero panels, feature cards */
  --r-3xl: 36px;  /* large media, modals */
  --r-pill: 980px; /* capsules: buttons, pills, search */
}
```

| Element | Radius | Notes |
|---|---|---|
| Primary/secondary buttons | `--r-pill` (capsule) | iOS Liquid Glass buttons are capsules |
| Tertiary/inline buttons | `--r-md` | |
| Text inputs | `--r-sm` (8px) | with 12px inner padding |
| Standard card | `--r-xl` (20px) | padding 20px → nested chips `--r-xs` (6px) = 20−(2×7)? use 20px padding → inner 0? see below |
| Hero/feature panel | `--r-2xl` (28px) | padding 20px → inner elements 8px |
| Modal/sheet | `--r-3xl` (36px), top-only on mobile sheets | |
| Concentric example | outer 28, padding 20 → inner **8** | 28 − 20 = 8 ✓ |

Squircle note: CSS `border-radius` is close enough at these sizes; for hero surfaces optionally use an SVG `clip-path` squircle or `border-radius: 28px` + slight `outline` glow. Never mix radii that violate the formula on nested surfaces.

## Materials & depth

Light-theme glass recipe (`backdrop-filter` + rgba fill + hairline edge + shadow). The iOS material ladder maps to blur/opacity tiers:

```css
/* 1 — Navbar / sticky chrome (Apple.com global nav values) */
.glass-nav {
  background: rgba(251, 251, 253, 0.80);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--hairline);
}

/* 2 — Card glass ≈ iOS "regular" material (default) */
.glass-card {
  background: rgba(255, 255, 255, 0.65);
  -webkit-backdrop-filter: saturate(150%) blur(16px);
  backdrop-filter: saturate(150%) blur(16px);
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: inset 0 1px 0 var(--glass-edge), var(--shadow-card);
}

/* 3 — Thin glass ≈ iOS "thin" (more translucent) */
.glass-thin {
  background: rgba(255, 255, 255, 0.40);
  -webkit-backdrop-filter: saturate(120%) blur(8px);
  backdrop-filter: saturate(120%) blur(8px);
}

/* 4 — Clear glass ≈ Liquid Glass "clear" over imagery/media */
.glass-clear {
  background: rgba(255, 255, 255, 0.12);
  -webkit-backdrop-filter: blur(6px) saturate(110%);
  backdrop-filter: blur(6px) saturate(110%);
  border: 1px solid rgba(255, 255, 255, 0.25);
}
/* HIG rule: if content behind clear glass is bright, add a 35% dark dimming layer:
   overlay { background: rgba(0, 0, 0, 0.35); } between content and glass */
```

Shadows (light theme — soft, low-opacity, layered):

```css
:root {
  --shadow-sm:   0 1px 2px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.03);
  --shadow-card: 0 2px 8px  rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06);
  --shadow-float:0 4px 12px rgba(0,0,0,0.06), 0 16px 40px rgba(0,0,0,0.12);
  --shadow-nav:  0 1px 0 rgba(0,0,0,0.05); /* paired with glass-nav border */
}
```

Depth ladder: flat content (0) → cards on `--bg-secondary` (`--shadow-sm`) → glass chrome (blur + `--shadow-card`) → modals/menus (`--shadow-float`, scale 0.96→1 spring-in). Elevation is never communicated by darker borders. Every `backdrop-filter` element needs `background` rgba fill (blur without fill washes out); include `-webkit-` prefix for Safari. Provide a solid fallback: `@supports not (backdrop-filter: blur(1px)) { .glass-nav { background: rgba(251,251,253,0.97); } }`.

## Motion system

Named springs, defined once, physics-matched across framer-motion and CSS. Spring math: stiffness = ω²·mass, damping = 2ζω√mass (ω = 2π/response).

```ts
// lib/motion.ts — framer-motion (mass 1 everywhere)
export const springs = {
  gentle:  { type: "spring", stiffness: 100, damping: 20 },            // response≈0.65, ζ=1.0 — large surfaces, no overshoot
  default: { type: "spring", stiffness: 130, damping: 19 },            // response≈0.55, ζ=0.825 — SwiftUI default; UI element moves
  snappy:  { type: "spring", stiffness: 250, damping: 24 },            // response≈0.40, ζ=0.75 — buttons, hovers, small cards
  bouncy:  { type: "spring", stiffness: 200, damping: 15 },            // response≈0.45, ζ=0.55 — hero accents, playful overshoot
};
export const stagger = (i: number) => ({ delay: Math.min(i * 0.05, 0.25) }); // 50ms steps, 250ms ceiling
```

CSS equivalents — `linear()` springs (physically derived from the same response/damping values; use with the durations below) plus cubic-bezier fallbacks for short transitions:

```css
:root {
  /* default spring (response .55, ζ .825, ~1% overshoot) — pair with 0.9s */
  --spring-default: linear(0, 0.12 5%, 0.35 10%, 0.57 15%, 0.74 20%, 0.87 25%,
    0.94 30%, 0.98 35%, 1 40%, 1.01 50%, 1.008 55%, 1.006 60%, 1.004 65%,
    1.002 70%, 1 80%);
  /* snappy spring (response .4, ζ .75, ~2.8% overshoot) — pair with 0.6s */
  --spring-snappy: linear(0, 0.21 8%, 0.54 17%, 0.80 25%, 0.95 33%,
    1.01 42%, 1.03 50%, 1.02 58%, 1.01 67%, 1 83%);

  /* short-transition curves */
  --ease-reveal: cubic-bezier(0.28, 0.11, 0.32, 1);  /* Apple.com scroll-reveal ease */
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);      /* strong decel, exits/fade-ups */
  --ease-press:  cubic-bezier(0.3, 0.7, 0.4, 1);     /* press-in, 120ms */
  --ease-overshoot: cubic-bezier(0.34, 1.56, 0.64, 1); /* bouncey fallback where linear() unsupported */
}
```

**Durations**
- Press feedback: 120ms in (`--ease-press`), spring release out
- Hover state: 200–250ms (`--spring-snappy`, 0.6s total travel is fine)
- Scroll reveal: 600–800ms (`--ease-reveal` or `--spring-default`)
- Section/hero entrance: 800–1200ms (`--spring-default` at 0.9s)
- Never exceed ~1.2s to perceptible completion; feedback never queues (HIG: let people cancel motion)

**Stagger rules**
- Lists/grids: 50ms per item, hard cap 250ms total so the group reads as one motion
- Hero sequence: eyebrow 0ms → title lines +80ms each → body +160ms → CTA +240ms
- Direction: one axis only (usually Y). Mixed-axis staggers read as chaos.

**Scroll reveal pattern (CSS-first, JS fallback)**

```css
@supports (animation-timeline: view()) {
  .reveal {
    animation: reveal-up 0.7s var(--ease-reveal) both;
    animation-timeline: view();
    animation-range: entry 0% entry 60%;
  }
  @keyframes reveal-up { from { opacity: 0; transform: translateY(28px); } }
}
@supports not (animation-timeline: view()) {
  .reveal { opacity: 0; transform: translateY(28px);
    transition: opacity 0.7s var(--ease-reveal), transform 0.7s var(--ease-reveal); }
  .reveal.is-visible { opacity: 1; transform: none; }
}
/* JS fallback: IntersectionObserver { threshold: 0.2, rootMargin: "0px 0px -15%" }, unobserve after reveal (once) */
```

Rise distance 24–32px, fade always accompanies it. Never reveal on X *and* Y. Parallax/zoom: tie to `animation-timeline: view()` (or `scroll()`) — never to scroll listeners.

**Reduced motion (mandatory)**

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important; animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important; scroll-behavior: auto !important;
  }
  .reveal { opacity: 1 !important; transform: none !important; }
}
```

And in framer-motion: `const reduce = useReducedMotion()` → swap springs for `{ duration: 0.01 }` or opacity-only (≤200ms) transitions. State changes must still be communicated without motion (HIG: make motion optional).

## Signature effects

**1. Liquid hover on buttons (cursor-tracking highlight)**

```css
.btn-liquid { position: relative; overflow: hidden; isolation: isolate; /* capsule radius */ }
.btn-liquid::before { /* sheen follows cursor */
  content: ""; position: absolute; inset: 0; opacity: 0;
  background: radial-gradient(120px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.35), transparent 60%);
  transition: opacity 0.25s var(--ease-out);
}
.btn-liquid:hover::before { opacity: 1; }
```

```tsx
// pointermove → el.style.setProperty("--mx", `${e.offsetX}px`) (same for --my)
// Hover: scale(1.02) springs.snappy · Active: scale(0.96) 120ms --ease-press, release springs.bouncy
```

**2. Elastic press states** — `:active { transform: scale(0.96); }` with 120ms press-in; release animates back on `--spring-snappy` (overshoot reads as elasticity). For cards: press scales 0.98 and lifts shadow down one tier.

**3. Glass navbar on scroll** — transparent over hero at scrollY = 0; after 8px add `.scrolled`: `--glass-nav` fill + `saturate(180%) blur(20px)` + `--shadow-nav` + hairline border; transition 300ms `--ease-out`. Toggle class from a single rAF-throttled scroll listener (or `animation-timeline: scroll()`). Height 48px; content fades 200ms on hide-on-scroll-down (optional), springs back on scroll-up.

**4. Hero text mask reveal** — each line in `overflow: hidden` wrapper; inner `span` starts `translateY(110%) rotate(1.5deg)` (slight rotation = liquid feel) → 0 on `--spring-default` (0.9s), 80ms stagger. Alternative: `clip-path: inset(0 0 100% 0)` → `inset(0)` with same timing. Apply once on load; never loop.

**5. Scroll-linked hero zoom** — hero media `scale: 1 → 1.15` bound to `view()` timeline across the section (Apple product-page move). Under reduced motion: static 1.0.

**6. Glass pill morph on nav links** — hovering nav items slides one shared `--glass-thin` capsule behind the active link (layoutId in framer-motion, `springs.snappy`) — Liquid-Glass-like tab bar behavior.

Rules: at most **one** signature effect per viewport; effects never delay content (LCP element renders without JS); pointer-driven effects gated to `(hover: hover) and (pointer: fine)`.

## Responsive rules

Breakpoints follow Apple.com's shipped behavior (mobile-first, switch at 734px):

```css
/* base = ≤733px mobile */
@media (min-width: 734px)  { /* tablet / small desktop layout */ }
@media (min-width: 1068px) { /* full desktop */ }
@media (min-width: 1442px) { /* large desktop: wider media, +type step */ }
```

- **Fluid type** on display/titles only: `clamp(min, preferred + vwΔ, max)` (values in Typography scale). Body remains 17px at every breakpoint; `title-md` 28→34 between 734/1068.
- **Touch targets:** minimum 44×44px hit area (HIG); visually smaller links get transparent padding to reach 44px. Minimum spacing between tap targets 8px.
- **Grids:** 4 cols → 8 (734px) → 12 (1068px); cards 1-up mobile, 2-up ≥734, 3-up ≥1068.
- **Mobile menu:** hamburger (44px) → full-screen sheet sliding from top with `--spring-default`, `--bg-secondary` solid background (no glass on full-screen mobile surfaces), links at `title-md`/44px rows, staggered 40ms fade-up; close on back-gesture/Esc; focus trap + `aria-expanded` + body scroll lock.
- **Nav:** full links hidden ≤733px; persistent capsule CTA remains.
- Images/media full-bleed mobile, contained ≥734px. Test at 320px (no horizontal scroll, no clipped shadows).
- `hover` styles behind `@media (hover: hover)`; always provide an active/focus-visible equivalent for touch.

## Performance rules

- **Fonts:** system stack costs 0 KB on Apple devices; Inter via `next/font` self-hosts, preloads, swaps, subsets — variable font only (single woff2). Never load SF Pro from a CDN for non-Apple users. Set `size-adjust`-tuned fallback (next/font does this) so CLS from font swap = 0.
- **Minimal client JS:** Server Components by default; `"use client"` only for interactive islands (nav state, menu, cursor-follow hovers, counters). Use `LazyMotion` + `m.` (or `domAnimation` features only) instead of full framer-motion import — saves ~20 KB gz. No animation libraries for anything CSS already does.
- **CSS-first animation:** hover/press/reveal via CSS (see Motion system); scroll effects via `animation-timeline` with IntersectionObserver fallback; JS never writes per-frame styles during scroll — timelines/IO only.
- **Compositor-only properties:** animate `transform` and `opacity` exclusively; `will-change` only on elements mid-animation (remove after); `contain: content` on heavy sections; `content-visibility: auto` + `contain-intrinsic-size` below the fold.
- **Images:** `next/image` everywhere; AVIF/WebP with fallback; explicit width/height (CLS 0); `priority` + `fetchpriority="high"` for the LCP hero only — everything else lazy; `sizes` attr mandatory; hero still ≤ 200KB; `placeholder="blur"` or dominant-color backgrounds; hero video: `muted autoplay loop playsinline`, `preload="none"`, poster image.
- **Budgets:** LCP < 2.5s (hero is text or preloaded image, never client-rendered), CLS < 0.1 (target 0), INP < 200ms, first-load JS < 150 KB gz on marketing routes.
- **Glass costs:** each `backdrop-filter` element forces compositing — cap simultaneous glass surfaces at ~3 per viewport; skip blur on elements with nothing moving beneath (use solid `--bg-elevated` instead).
- No layout-shifting scroll effects (no `scroll-margin` hacks that resize); no `position: sticky` on glass without a defined `top` and solid fallback.

## Do / Don't checklist

1. **Do** use one accent color for all interactive elements. **Don't** introduce a second hue for decoration.
2. **Do** keep body text ≥ 15px (17px preferred) at weight 400. **Don't** use weights below 400 anywhere (HIG: avoid Light/Thin).
3. **Do** pair every `backdrop-filter` with an rgba fill and `-webkit-` prefix. **Don't** ship blur without a solid `@supports` fallback.
4. **Do** apply the concentric radius formula (inner = outer − padding). **Don't** eyeball nested corner radii.
5. **Do** stagger reveals 50ms/item, cap 250ms. **Don't** cascade whole pages or stagger on two axes.
6. **Do** make all touch targets ≥ 44×44px. **Don't** shrink hit areas to match visual size.
7. **Do** honor `prefers-reduced-motion` in both CSS and framer-motion. **Don't** ship looping/ambient animation that can't be disabled.
8. **Do** use `--label-secondary` (60% alpha) for supporting copy. **Don't** invent new grays — the 6-step `systemGray` ladder is the palette.
9. **Do** keep glass to floating chrome (nav, sticky bar, modal). **Don't** put blur on cards sitting on flat backgrounds (HIG: no Liquid Glass in the content layer).
10. **Do** animate `transform`/`opacity` only. **Don't** animate `top/left/width/height/filter` in scroll paths.
11. **Do** keep line-length 45–75ch in a 980px container. **Don't** run body text full-bleed on wide screens.
12. **Do** show a visible focus ring (`:focus-visible`, 2px accent + ring token). **Don't** rely on hover alone for affordance.
13. **Do** add the 35% dark scrim under clear glass over bright imagery (HIG value). **Don't** put white text on thin glass in light theme.
14. **Do** give buttons capsule radii and 120ms press-in at 0.96 scale. **Don't** animate button presses longer than ~150ms in.
15. **Do** use tabular numerals for stats/counters. **Don't** let digits jiggle during count-ups.
16. **Do** ship LCP content server-rendered without JS. **Don't** gate hero text/imagery behind hydration or entrance animations.
17. **Do** set explicit dimensions on every image/video. **Don't** accept CLS from unsized media or late fonts.
18. **Do** keep one signature motion per viewport. **Don't** combine hero mask reveal + parallax + counters + glass morph in the same view.
19. **Do** use separators at 36% alpha, full-width hairlines. **Don't** use drop shadows or borders to separate list rows.
20. **Do** delete any animation that communicates nothing. **Don't** add motion "for the sake of adding motion" (HIG).

## Sources

- Apple Human Interface Guidelines — Typography (incl. iOS Dynamic Type sizes, tracking tables): https://developer.apple.com/design/human-interface-guidelines/typography
- Apple HIG — Materials (Liquid Glass regular/clear, material thickness, 35% dimming, vibrancy levels): https://developer.apple.com/design/human-interface-guidelines/materials
- Apple HIG — Color (iOS system color RGB specifications, dynamic label/separator semantics): https://developer.apple.com/design/human-interface-guidelines/color
- Apple HIG — Motion (purposeful motion, cancellable, reduced-motion guidance): https://developer.apple.com/design/human-interface-guidelines/motion
- Apple HIG — overview: https://developer.apple.com/design/human-interface-guidelines/
- Apple SF font family (SF Pro download / licensing): https://developer.apple.com/fonts/
- iOS & iPadOS 27 UI kit (Figma community file; verified accessible, updated Aug 12 2026 for Liquid Glass — internal specs follow HIG values above): https://www.figma.com/community/file/1651309003795292092
- Apple.com shipped front-end (global-nav glass values `rgba(251,251,253,.8)` + `saturate(180%) blur(20px)`, 48px nav, 980px column, 734/1068/1442 breakpoints, reveal easing) — inspected reference: https://www.apple.com/
- MDN — CSS scroll-driven animations (`animation-timeline: view()/scroll()`): https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline
- MDN — `linear()` easing and `backdrop-filter`: https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function/linear
