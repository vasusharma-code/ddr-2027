---
name: ddr-2027-design
description: >
  DD Robocon 2027 site design contract. ALWAYS load this skill before creating or editing any
  page, component, style, animation, image, or copy in this repository — including "small"
  changes like a button label, a spacing tweak, or a hover color. It defines the Apple-inspired
  light-theme design system (liquid glass, spring motion, bubble interactions), the responsive
  and accessibility floor, the performance budget, and the branch-per-change git workflow that
  every UI change must pass before merge.
---

# DD Robocon 2027 — Design & Build Contract

Every pixel of this site should feel like it was designed by Apple's studio for a robotics
contest: calm, precise, alive. Light theme only. Nothing ships that looks vibe-coded.

## Non-negotiables

1. **Light theme ONLY.** No dark mode, no `prefers-color-scheme` color flips, no dark UI
   screenshots. Dark imagery may appear inside media, never as UI chrome. Sole exception:
   **one ink feature card per page** (`bg-ink` with white text) as the single bold content
   moment — the homepage's is the game-objective card in `Game.tsx`; do not add a second.
2. **Responsive by proof, not by claim.** Every change is checked at 375px, 768px, and 1440px
   minimum. No horizontal scroll at any width ≥ 320px. Touch targets ≥ 44×44px.
3. **Every interactive element has motion** — hover, press, focus, and entrance. Motion is
   spring-based (see Motion contract), never linear ease_guesswork.
4. **Nothing unverified ships.** `npm run build` must pass with zero errors before any merge.
5. **One branch per change.** Even a button tweak gets `feat/<name>` → merge to `main` → push.
   See Git workflow.
6. **Contrast floor 4.5:1** for text, 3:1 for large/bold text and UI borders. Compute, don't
   eyeball.
7. **`prefers-reduced-motion` is honored** — animations collapse to opacity fades or none.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/app/globals.css` | Design tokens (CSS custom properties) + base styles + the entire motion system (springs, reveal, orbs, mask reveal). Tokens are the single source of truth. |
| `src/components/` | All UI components. Server Components by default; `"use client"` only where interactivity demands it (Navbar, MotionFX are the only client components). |
| `src/components/MotionFX.tsx` | The whole client-side motion engine: IO reveal fallback + liquid pointer tracking (~1KB). No animation library — never add one. |
| `src/content/` | All copy and data (contest facts, timeline, links). UI files never hardcode facts. |
| `docs/research/` | The research this design is grounded in (ABU Robocon 2027 facts, Apple design system). Read before adding content sections. |
| `.claude/skills/apple-design/` | Full Apple HIG reference (122 pages). Consult `references/hig/` pages relevant to what you're building; use its review lenses before finishing. |

## Design language (Apple, light)

### Color
- Neutral-first: near-white canvas (`#fbfbfd` Apple-style), true white cards, ink-black text
  (`#1d1d1f`). One accent used sparingly (see tokens) + contest-brand colors only inside media.
- Backgrounds may use huge, soft, low-saturation color washes (the "bubble" atmosphere) —
  blurred radial gradients, never hard gradient blocks.
- Color never carries meaning alone; pair with icon/label.

### Typography
- Inter via `next/font` (variable, `display: swap`) with SF-style fallback stack
  `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto`.
- Fluid display sizes via `clamp()` (e.g. hero `clamp(2.75rem, 8vw, 5.5rem)`), weight 600–700,
  tracking `-0.02em` to `-0.03em` on large text. Body ≥ 16px/1.6.
- Maximum ~70ch measure for paragraphs. Eyebrow labels: 12–13px, 600, uppercase, wide tracking,
  accent color.

### Shape & depth
- Concentric corner radii: outer container radius = inner radius + padding (formula and tokens
  in `globals.css`). Buttons ~ pill or 12–14px. Cards 20–28px. Hero media 24–32px.
- Shadows are soft, layered, low-opacity (two-layer recipe in tokens) — never harsh drop
  shadows.
- **Liquid glass**: floating layers (navbar, chips, floating actions) use
  `backdrop-filter: blur(20px) saturate(180%)` over `rgba(255,255,255,0.6–0.72)` with a 1px
  hairline inner border. Content areas never use blur — glass is for the floating layer only.

### The bubble effect (signature)
- Buttons/chips: a soft radial highlight that follows the pointer (`--mx/--my` custom props set
  via JS, radial-gradient at that origin) + gentle scale/spring press (`scale(0.96)`).
- Hero: floating ambient orbs — large blurred radial-gradient circles drifting on slow loops;
  must be pure CSS transforms (GPU) and disabled under reduced motion.
- Micro-interactions spring back with overshoot (stiffness ~400, damping ~17 or the shared
  tokens in `src/lib/motion.ts`).

## Motion contract

- All springs/easings are CSS custom properties in `globals.css`
  (`--spring-default`, `--spring-snappy`, `--ease-reveal`, `--ease-out`, `--ease-press`).
  Named tokens only — never inline raw easing values.
- Entrance reveals: fade + 12–24px rise, spring or `cubic-bezier(0.22, 1, 0.36, 1)`, stagger
  60–90ms between siblings.
- Scroll reveals via `IntersectionObserver`-based `Reveal` wrapper (or CSS
  `animation-timeline: view()` where supported) — never heavy scroll-jacking libraries.
- Hover states: 150–250ms; press: spring scale-down; focus-visible: 2px accent ring with 2px
  offset. Every focusable element has a visible focus state.
- No animation exceeds ~600ms except ambient loops. No layout-shifting animation (transform +
  opacity only) — CLS stays 0.

## Performance budget (super-fast end to end)

- Server Components everywhere possible; `"use client"` only for pointer-follow bubbles,
  mobile menu, and interactive widgets.
- No heavy UI kits. Icons: inline SVG or one icon set, tree-shaken. No web fonts beyond Inter
  (self-hosted by next/font). Zero layout shift: always `width`/`height` or `aspect-ratio` on
  media, priority hero image via `next/image` with explicit sizes.
- Images served via `next/image`, AVIF/WebP. Above-the-fold JS budget: keep the homepage's
  client bundle minimal (target < 100KB gzipped for first-party JS).
- Never add a dependency for something CSS can do.

## Build sequence for any UI change

1. Read `globals.css` tokens + the component you're touching + `docs/research/` for any facts.
2. Implement using existing tokens/components first; add new tokens only if genuinely new.
3. Verify (see gate below), then branch/merge/push.

## Verification gate (run every time, no exceptions)

- [ ] `npm run build` passes clean.
- [ ] Checked at 375px, 768px, 1440px — no horizontal scroll, no clipped text, no overlapping
      elements, tap targets ≥ 44px.
- [ ] Every interactive element: hover, press, focus-visible, and entrance motion present.
- [ ] Contrast computed ≥ 4.5:1 (text) / 3:1 (large text, borders).
- [ ] `prefers-reduced-motion` path exists and works.
- [ ] No new client component unless strictly needed; `next build` output shows the page stays
      static when it can.
- [ ] Facts/copy come from `src/content/` (or you moved them there), sourced from
      `docs/research/abu-robocon-2027.md` — never invented.
- [ ] Design self-review against `.claude/skills/apple-design/` lenses: does it look templated
      or vibe-coded? If yes, redo. Numbers beat adjectives.

## Git workflow (branch per change)

```bash
git checkout -b feat/<short-name>   # or fix/, docs/, chore/
# ... change, verify ...
git add -A && git commit -m "<conventional message>"
git checkout main && git merge --no-ff feat/<short-name> -m "merge: <what>"
git push origin main
```

- Never commit directly to `main` (except repo-init chores like README/gitignore).
- Merge with `--no-ff` so each change is a visible node in history.

## Voice & content

- Confident, minimal, Apple-keynote cadence. Short lines. No filler words, no exclamation
  spam. Numbers and dates stated plainly.
- External facts (dates, venue, rules) come only from `docs/research/` with sources. If a fact
  is unknown, say "to be announced" — never guess.
