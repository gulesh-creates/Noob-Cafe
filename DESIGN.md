# Noob Cafe Dongargaon — Design System & Motion Specification

## 1. Committed Visual World
- **Subject:** Noob Cafe Dongargaon (`@noob.cafe`) — a youth-centric pop-culture hangout cafe on Shani Mandir Road, near Lalli Traders, Dongargaon, Chhattisgarh.
- **Physical Grounding:** Unifies the high-energy **Crimson & Marigold Exterior Banner / Laminated Menu** (`NOOB CAFE`, `"CHAY. | CHAT. | CHILL."`, `"EK CUP KHUSHI"`) with the cozy **After-Dark Espresso Wood & Amber LED Interior** (anime/manga collage wall, Marvel posters, supercar wall, yellow & royal-blue chairs, pearl heart mirror).
- **Surface Mode:** Persuade + Experience (Home, Vibe, Story) paired with crisp Operate discipline on the interactive Menu & WhatsApp Ordering Bag.

## 2. Palette Tokens (Contrast-Verified ≥ 4.5:1)
- `--bg-paper`: `#F6EFE2` (Warm poster paper base — light sections)
- `--bg-paper-elevated`: `#EFE5D2` (Subtle paper step for grouped trays/inputs)
- `--bg-espresso`: `#16110F` (After-dark cafe wood — dark narrative & footer sections)
- `--bg-espresso-elevated`: `#221A17` (Warm wood elevation on dark surfaces)
- `--ink-primary`: `#1B1210` (Warm espresso ink — 15.8:1 on paper)
- `--ink-muted`: `#59463B` (Roasted umber secondary ink — 7.4:1 on paper)
- `--ink-on-dark`: `#FAF4E8` (Warm cream text on espresso — 16.4:1)
- `--ink-on-dark-muted`: `#CBBBA9` (Warm parchment secondary on espresso — 9.1:1)
- `--brand-crimson`: `#C81D2E` (Exact signboard & laminated menu crimson)
- `--brand-crimson-deep`: `#9E1422` (Hover/pressed crimson)
- `--brand-gold`: `#F6C51E` (Logo crown & electric yellow chairs)
- `--glow-amber`: `#E89B3C` (Interior LED ceiling cove glow)
- `--pop-cobalt`: `#2155CD` (Electric royal-blue chairs — reserved for student pass & interactive accents)

## 3. Typography
- **Display:** `Bricolage Grotesque` (700–800, tracking `-0.025em`, `text-wrap: balance`, max `5.25rem`).
- **Body & UI:** `Plus Jakarta Sans` (400–700, `16px` base, line-height `1.55`, `font-variant-numeric: tabular-nums` for rupee prices).
- **Menu Callout Script:** `Caveat` (700) — restricted strictly to short authentic menu annotations (`"Ek Cup Khushi"`, `"10–15% Off"`, `"Fresh in 15–20 min"`).

## 4. Hard Craft Bans (Synthesized from `impeccable`, `frontend-design`, `emil-design-eng`)
- Zero kickers/eyebrows above section headings.
- Zero decorative `01 / 02 / 03` section numbers unless denoting a real step sequence.
- Zero nested cards, zero identical 3-column icon-heading-text SaaS grids.
- Zero gradient text, zero decorative glassmorphism, zero one-sided border bars, zero `feTurbulence` fake noise.
- Zero emoji icons in interactive chrome (crisp `lucide-react` & bespoke geometric SVGs only).
- Declare elevation once per surface (clean border OR soft offset shadow, never both).

## 5. Motion Budget (`animate` + `choreograph` + `emil-design-eng`)
- **Easing Tokens:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrances, press, tabs)
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (on-screen shifts)
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (Order Bag & mobile drawers)
- **Durations:** Press `140ms`, UI controls `180–240ms`, Drawers `380ms`, Hero authored beat `560ms`.
- **Properties:** Exclusively GPU-composited `transform`, `opacity`, and `clip-path`. Never `scale(0)` (start from `scale(0.95)` + `opacity: 0`). Never `transition: all`.
- **Choreography:** One authored entrance per container; lead moves first, support overlaps with shrinking non-uniform delays; zero stagger on high-frequency menu filtering.
- **Safety:** Every hover lift gated in `@media (hover: hover) and (pointer: fine)`; every animation collapses cleanly to gentle opacity under `prefers-reduced-motion: reduce`.
