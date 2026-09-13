# DD Robocon 2026 Site — UI/UX Audit

Source: `C:\Users\vasus\OneDrive\Desktop\Website\DD-Robocon` (Create React App + React 18 + React Router 6 + Tailwind CSS 3.2 + framer-motion 12 + Swiper 11 + react-icons 5). Homepage is a thin wrapper (`src/pages/Homepage.jsx`) around `src/components/Hero.jsx`, so the entire home experience lives in Hero.jsx plus the shared `DesignSystem.jsx` primitives.

---

## Color palette (token, hex, usage)

CSS custom properties are defined once in `src/index.css` (`:root`), but components mostly use raw Tailwind classes; the hexes below are the Tailwind default-palette equivalents actually rendered.

| Token | Hex | Usage |
|---|---|---|
| `--color-primary` / `slate-900` | `#0f172a` | Primary ink (headings, nav wordmark), "ink block" chips (timeline date squares `h-14 w-14 bg-slate-900 text-white`, round-label pills, dark sponsor logo tile, ButtonLink `dark` variant) |
| `--color-secondary` / `slate-800` | `1e293b` | Secondary ink (document-flow h3) |
| `slate-700` | `#334155` | Body copy emphasis, document-flow text |
| `--color-muted` / `slate-500`–`slate-600` | `#64748b` / `#475569` | Default body/subtitle text, losing-team names |
| `slate-400` | `#94a3b8` | Strikethrough "old" dates, disabled/loser dots, vs divider |
| `--color-border` / `slate-200` | `#e2e8f0` | ALL borders (cards, navbar, footer, table rules) + hero blueprint grid lines |
| `slate-100` / `slate-50` | `#f1f5f9` / `#f8fafc` | Page background (`page-surface`, `bg-slate-50`), table header fill, hover fills |
| `--color-accent-blue` / `blue-600` | `#2563eb` | **Primary accent**: buttons, active nav pill, links, icon chips, bracket winner paths/arrows, focus ring |
| `blue-700` | `#1d4ed8` | Eyebrow text, link hovers, hover button state |
| `blue-50` / `blue-200` / `blue-300` | `#eff6ff` / `#bfdbfe` / `#93c5fd` | Icon chips, status chips, mobile active ring, secondary-button hover border |
| `--color-accent-gold` / `amber-600` | `#d97706` | Champion arrow/label, `champion-glow` pulse `rgba(217,119,6,.12)`, ButtonLink `gold` |
| `amber-500` / `amber-50`–`amber-900` | `#f59e0b` + tints | Champion row fill, "National Champion" crown bar, podium gold ring/chip, warning banners |
| `red-600` / `red-50` / `red-200` | `#dc2626` / `#fef2f2` / `#fecaca` | Urgency: missed-pre-registration notice card + its CTA, red note text on Final page |
| `--color-success` / `green-600` | `#16a34a` | Success banners, registration "Price" tile |
| `purple-600`/`700`, `yellow-600`, `cyan-700` | `#9333ea`/`#7e22ce`, `#ca8a04`, `#0e7490` | Ad-hoc section-heading colors on Sponsorship page only (off-system) |
| `slate-300` (svg) | `#cbd5e1` | Bracket base connector strokes, scrollbar thumb |

Roles: background = slate-50/white; primary ink = slate-900; accent = blue-600 (interactive), amber/gold = reserved exclusively for championship/winner moments; red = deadlines/urgency; green = success/money info. Light theme only — `color-scheme: light`, no dark mode.

---

## Typography

- **Family**: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` set on `body` in `index.css`. **Inter is never actually loaded** (no `@font-face`, no Google Fonts link, no `fontFamily` in tailwind.config) — every visitor sees the system font stack.
- **Scale** (Tailwind classes, used consistently):
  - Hero H1: `text-4xl sm:text-5xl lg:text-6xl` (36→48→60px), `font-bold` (700), `tracking-normal`, slate-900
  - `PageHero` H1 (inner pages): `text-3xl sm:text-4xl lg:text-5xl` (30→36→48px) bold
  - `SectionHeader` H2: `text-2xl sm:text-3xl lg:text-4xl` bold
  - Card H3: `text-lg` (18px) bold; card titles `text-2xl` bold
  - Eyebrow: `text-sm font-semibold uppercase tracking-[0.18em]–[0.2em] text-blue-700` — the site's signature label style
  - Body: `text-base leading-8 text-slate-600` (upgrades to `text-lg` on sm+); document pages `leading-7`/`leading-8`
  - Micro-labels: `text-[9px]`, `text-[11px]`, `text-xs` `font-bold uppercase tracking-wide` (chips, "vs", "Winner", "QF*")
- **Weights**: 600 (semibold, buttons/links), 700 (bold, all headings & active nav), 800 (extrabold — only navbar wordmark + document-flow h2). `index.css` also uses non-standard 650/750 weights (browsers round to 600/700).
- **Line-length control**: content constrained by `Container` = `max-w-7xl px-4 sm:px-6 lg:px-8`; text blocks capped at `max-w-3xl`/`max-w-4xl`.

---

## Homepage section map (ordered list, each with content summary)

Homepage = `<Hero/>` only. Structure inside:

1. **Hero band** (`bg-slate-50`, bottom border, `min-h-[calc(100vh-76px)]`): full-bleed **blueprint grid background** — 1px `#e2e8f0` lines on a 42px square grid at 70% opacity (44px at 45% on inner-page PageHero). Two-column `lg:grid-cols-[1fr_0.92fr]`.
   - Left: blue uppercase eyebrow *"Win a Chance to Represent India in Hong Kong!"* → H1 *"Introducing DD Robocon India 2026"* → two institutional paragraphs (organizers IIT Delhi / Prasar Bharati / STPI, ABU Robocon 2026 framing, winner goes to Hong Kong) → two CTAs: **primary blue** "🎥 Watch DD ROBOCON Promo Video" (Google Drive) and **secondary white** "(Hindi)". ButtonLink auto-appends a `FaArrowRight`.
   - Right: **Swiper carousel** (Navigation + clickable Pagination, 3 slides, `280px→460px` tall) inside a white bordered card (`p-2 shadow-xl`); slides are event photos (robot basketball match, court setup, competing robots), first slide `loading="eager"`.
2. **Important Dates + announcements** (`bg-white`): grid `lg:grid-cols-[0.85fr_1.4fr]`.
   - Left: `Static.png` mascot/stationery visual, `max-w-sm mix-blend-multiply`.
   - Right: **warning AnnouncementBanner** "Final Results Are Out Now!" (amber, links `#/final?section=results`) → `SectionHeader "Important Dates"` → **6 TimelineCards** (3-col grid): each = slate-900 square with big day number, "Updated"/"Upcoming" status pill (blue-50/blue-700), date (revised dates shown as strikethrough old + bold new), description; covers pre-registration → Stage 1 → shortlist → Stage 2 → final event Jul 2–5.
   - Below: **red urgency card** (`border-red-200 bg-red-50`): "Have you missed pre-registration…?" + fee detail + red CTA button to a Google Form for late Stage-1 submission.
3. **Technical Doubts / FAQ pointer** (`bg-slate-50`): grid `lg:grid-cols-[1fr_0.85fr]`.
   - Left `Card`: blue icon chip (`FaPlayCircle`), H2 "Technical Doubts?", copy pointing to the international ABU Robocon FAQ, primary blue CTA "Visit International Robocon FAQ".
   - Right: framed `Poster.jpeg` image card with hover-shadow lift.

Surrounding chrome: sticky Navbar above, Footer below (site-wide).

---

## Motion & animation patterns (with code-level detail: spring values, durations)

**No springs are used anywhere.** All motion is duration/ease tweened, short and restrained.

- **Shared variants** (`src/components/DesignSystem.jsx`):
  - `fadeUp = { hidden: {opacity:0, y:18}, visible: {opacity:1, y:0} }` — the one reveal pattern reused everywhere.
  - `staggerContainer = { hidden:{}, visible:{ transition:{ staggerChildren: 0.08 } } }` (bracket redefines 0.06 inline).
- **Standard tween**: `transition={{ duration: 0.4, ease: "easeOut" }}`; variants of 0.25 (FAQ), 0.3 (intern list rows), 0.45 (podium cards, round columns).
- **Scroll reveals**: `initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1–0.3 }}` (amount varies: 0.25 SectionHeader, 0.18 Card, 0.2 grids, 0.05–0.1 bracket). Hero uses `animate="visible"` on mount instead; hero image column mounts with `{opacity:0, y:20}→{opacity:1,y:0}`, `delay: 0.1`.
- **Sequential column reveal**: bracket round columns get `delay: index * 0.12`.
- **FAQ accordion**: `animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}`, `duration: 0.25, ease: "easeOut"`, `initial={false}`.
- **CSS keyframes** (`index.css`):
  - `championGlow`: box-shadow `0 0 0 5px rgba(217,119,6,0.12)` pulse, `3.4s ease-in-out infinite` on the champion match card.
  - `bracketFlow`: `stroke-dashoffset: -28`, `1.1s linear infinite` on `stroke-dasharray: 9 7` dashed connectors — "flowing" animated bracket paths (blue = advances, amber = championship run). Wrapped in `@media (prefers-reduced-motion: reduce)` to disable.
- **Hover micro-interactions** (pure CSS): cards `transition duration-200 hover:-translate-y-0.5 hover:shadow-md`; buttons darken one step (`blue-600→700`); navbar/dropdowns `transition-all duration-300`.
- **Navbar scroll state**: passive scroll listener, `window.scrollY > 8` toggles `shadow-sm + backdrop-blur-xl` (else `backdrop-blur-lg`).
- **Mobile menu**: overlay fade (`opacity-0 invisible` ↔ `opacity-100 visible`, 300ms), panel slides `-translate-y-4 → 0`; sponsor submenu accordion via `grid-rows-[0fr]→[1fr]` trick; `body.overflow = hidden` while open.
- **Tailwind config keyframes** (`fadeIn/slideIn/slideInRight/slideInUp`, 1–2s) and `react-locomotive-scroll` are **defined/installed but unused** — no smooth-scroll library is active; only `html { scroll-behavior: smooth }`.
- **Bracket connectors**: hand-measured SVG cubic bezier paths (`bend = max(24, (endX-startX)*0.48)`), recomputed via `ResizeObserver` + rAF + 900ms settle timer, overlaid behind the match cards (desktop only; mobile falls back to chevron dividers).

---

## Navbar & navigation

- **Structure** (`src/components/Navbar.jsx`): sticky `top-0 z-50` header, `min-h-[68px]`, inner `max-w-[1500px]` (wider than the page's `max-w-7xl`). Left: three logos side-by-side (`IITD.png`, `DDLogo-removebg-preview.png`, `STPI_Logo_Final_8_4v5[1].png`, `h-9 sm:h-10`) + wordmark "DD Robocon 2026" (`text-lg/xl font-extrabold`, hidden below sm).
- **Desktop nav**: links sit inside a **pill container** — `rounded-2xl border border-slate-200 bg-white/90 p-1 shadow-[0_8px_24px_rgba(15,23,42,0.06)]`. `NavLink`s are `rounded-xl px-3 text-sm font-bold` pills; active = `bg-blue-600 text-white shadow-sm`, hover = `bg-slate-100`.
- **Links**: Home, Contest Rules, Game Videos, Stage-1, Stage-2, Final, **Sponsor ▾** dropdown (Sponsorship, MathWorks Modeling Award, Autodesk Fusion Award — animated `translate-y/opacity` dropdown), Contact, external "DD-Robocon 2025" (vercel link). Routes from `App.js`: `/`, `/important-dates`, `/contest-rules`, `/game-videos`, `/registration`, `/contact`, `/stage1`, `/stage2`, `/final`, `/mathworks`, `/autodesk-fusion-award`, `/sponsorship` (+ `/sponsors`, `/sponsor` redirects).
- **Right cluster**: social icon buttons (YouTube, Instagram, Facebook), `rounded-xl h-10 w-10`, hover `bg-blue-50 text-blue-700`.
- **Mobile**: `RiMenu3Line/RiCloseLine` hamburger (bordered white square, `lg:hidden`); scrim `bg-slate-900/40 backdrop-blur-sm` + full-width white panel below header (`max-h-[calc(100vh-68px)]` overflow-y-auto); full-height link list (`min-h-11`, active = `bg-blue-50 text-blue-700 ring-1 ring-blue-200`), accordion Sponsor submenu, social circles at bottom; closes on route change and scrim tap; locks body scroll.
- Leftover: `src/hooks/navbar.css` defines `.navbar-hidden { translateY(-100%) }` — hide-on-scroll-down behavior that the current navbar no longer uses.
- Accessibility: `aria-label` on nav, `aria-expanded`/`aria-haspopup` on toggles, visible `:focus-visible` outline (blue-600) globally.

---

## Footer

`src/components/Footer.jsx` — `bg-white border-t border-slate-200`, `Container py-10/12`, 3-column grid `lg:grid-cols-[1.2fr_1fr_1fr]`:

1. **Brand/address**: the same three logos, each boxed (`h-12`, `rounded border border-slate-200 bg-white p-1`), then secretariat block — "DD Robocon 2026 Secretariat", "Department of Mechanical Engineering, Indian Institute of Technology Delhi", "Hauz Khas, New Delhi - 110016, INDIA".
2. **Important links**: heading `text-sm font-semibold uppercase tracking-[0.18em]`, 2-column link grid (Home, Contest Rules, Game Videos, Stage-1, Stage-2, Final, Sponsorship, Contact) + external DD-Robocon 2025.
3. **Contact**: phone `+91-90138-99145`, mailto `ddroboconiitd@gmail.com`, social circles (bordered, hover blue).

Bottom bar: border-t, `Copyright © 2025-26, DD Robocon` left; "Website created and designed by **Vasu Sharma**" (LinkedIn link) right.

---

## Assets

**Referenced in the live UI** (all under `src/assets/`):
- Navbar/Footer logos: `IITD.png`, `DDLogo-removebg-preview.png`, `STPI_Logo_Final_8_4v5[1].png`
- Hero: `Image1.jpg`, `Image 2.jpg`, `Image 3.jpg` (carousel), `Static.png` (stationery visual), `Poster.jpeg`
- Sponsor/knowledge-partner logos (Sponsorship page): `MathLogo.png`, `autodesk-logo-primary-rgb-white-small.png` (white logo — mounted on a slate-900 tile), `PeersRobotics.png`, `TRSLogo.png`, `FSMLogo.png`, `IHFCLogo.png`
- Favicon: inline base64 PNG in `public/index.html`

**`public/` downloads**: `result-dd-robocon-2026.pdf`, `awards-dd-robocon-2026.docx` (Results page), `MathWorks_Modeling_Award_DD_Robocon_India_2026 (1).pdf`, `autodesk-fusion-generative-design-challenge-2026.pdf`, `PDF.pdf`, `robots.txt`.

**Dead/legacy in `src/assets/`** (unused or commented out): `NamtechLogo.png` (removed from imports to fix CI), `DDLogo.jpg/.png`, `logo.png`, `pixelcut-export.*`, `DriveSS.png`, `Static-Photoroom.jpg`, `WhatsApp Image 2026-06-28…jpeg`, `MathWorks_Logo_Colour.*`, plus ~12 2025-era sponsor logos (AMS, Maxwell, Probus, Yuva, Vinsys, GSL, Zeeker, Playto, Nicola, Pramith, MCITI, iit-delhi…jpg) referenced only inside a large commented-out block in Sponsorship.jsx.

---

## Design language traits (the essence to preserve)

- **Light, institutional slate scheme**: near-white `slate-50` ground, white cards, `slate-900` ink, `slate-200` hairline borders everywhere — clean government-institute credibility, not a flashy dark hackathon look.
- **One blue accent**: `blue-600 #2563eb` carries all interactivity (buttons, active nav, links, focus, icon chips); amber/gold is *rationed* for champion/winner moments only.
- **Blueprint grid-paper hero**: faint 1px `#e2e8f0` line grids behind page heroes — the engineering-drawing signature motif.
- **Restrained shadcn-like cards**: `rounded-lg border-slate-200 bg-white shadow-sm` with a 2px hover lift; almost no glassmorphism except the navbar's subtle backdrop-blur.
- **Eyebrow → bold headline → gray body** typography rhythm; eyebrows are uppercase, letter-spaced, blue.
- **Slate-900 "ink block" anchors**: solid black date squares, round pills and dark tiles punctuate the light layout.
- **Fast, quiet motion**: 18px fade-ups at 0.4s easeOut, 0.06–0.08s staggers, once-only reveals — with two theatrical exceptions (amber champion glow, animated dashed bracket flow lines).
- **Status-color semantics**: blue = info, amber = warning/notice, green = success/price, red = deadline urgency (strikethrough revised dates + "Updated" chips are a recurring content pattern).
- **Data dignity**: results/bracket/sponsorship treated as first-class designed content (SVG bracket, podium cards, tiered award chips), not plain tables.
- **Triple-identity branding**: IIT Delhi + DD + STPI logos always travel together in navbar and footer.

---

## What to improve in the 2027 rebuild (top 8 recommendations)

1. **Actually ship Inter** via `next/font` (self-hosted, `display: swap`) and codify the type scale as Tailwind tokens — today "Inter" is declared but never loaded, so the site silently renders system fonts, and heading sizes are hand-typed per component.
2. **Single-source the palette**: port the `:root` CSS variables into `tailwind.config` theme tokens and delete the duplicated hexes in `index.css`; kill the off-system Sponsorship heading colors (purple/yellow/cyan/green) and the `text-gray-*`/`slate-*` mix in favor of semantic tokens.
3. **Real images pipeline**: hero JPGs are unoptimized and the first carousel slide is eager-loaded; use `next/image` with AVIF/WebP, art-directed hero, and `priority` only on the true LCP element. Also give the mascot/poster images proper aspect-ratio boxes.
4. **Motion tokens + reduced motion**: extract the implicit system (durations 0.25/0.3/0.4/0.45, `easeOut`, stagger 0.06/0.08, y:18) into one `motion.ts` module, honor `prefers-reduced-motion` globally (today only the bracket line does), and drop the unused `react-locomotive-scroll` dep and unused tailwind keyframes.
5. **Fix the routing/information architecture**: `Results` is only reachable through the `/final` guidelines page and linked via a hashbang `#/final?section=results`; give results its own route, collapse the 9-item navbar into fewer top-level groups, and add real metadata/OG tags (index.html has only a title).
6. **Content components over prose dumps**: Stage/Registration pages are giant hand-marked-up text blocks — build `Prose`, `DateRow` (with a designed "rescheduled" state instead of raw strikethrough), `FeeTable`, and `NoticeBanner` primitives so tone stays consistent and pages stop drifting (Stage1/Final mix red inline notes, blue h2s, ad-hoc spacing).
7. **Replace emoji CTAs and unify icon language**: "🎥 Watch DD ROBOCON Promo Video" should use react-icons consistent with the rest; ButtonLink always appending `FaArrowRight` (even to "Watch" actions) double-metaphors — define icon-per-intent.
8. **Dead-code and asset hygiene**: delete `Header.jsx` (2025 placeholder), `navbar-hidden` css + hooks dir, ~20 unused legacy logos, the commented-out sponsor blocks, and `k6`/`PDF.pdf` cruft — the 2027 repo should start from only the assets in the audit's live list.
