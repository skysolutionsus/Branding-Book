# Sky Solutions — AI Branding Context

> Paste this document into any AI tool (Claude Code, Cursor, Codex, Copilot) when starting a new Sky Solutions application. It gives the AI everything it needs to match the established look and feel.

---

## What this design system is

Sky Solutions applications use a **dark glassmorphic dashboard aesthetic** built on a navy + teal palette. The visual language is professional, data-dense, and government-adjacent — designed for internal analytics tools and admin dashboards. Every application should feel like it belongs in the same product family as SkyView.

---

## Tech stack

- **Frontend:** React (functional components, hooks), Vite
- **Styling:** Plain CSS (no Tailwind, no CSS-in-JS) — all variables defined in `design-tokens.css`
- **Icons:** Custom SVG icon set via `SkyIcon` component (no icon library dependency)
- **Fonts:** `Inter` for UI text, `Roboto Condensed` for logo/wordmark only

---

## Color system

All colors are CSS custom properties. Always use the variables — never raw hex values in component styles.

| Variable | Hex | Usage |
|---|---|---|
| `--sky-navy` | `#0a1628` | Page background |
| `--sky-teal` | `#29b6f6` | Primary brand accent, active states, links |
| `--sky-blue` | `#2196f3` | Secondary interactive elements, bar fills |
| `--sky-gold` | `#b78316` | Attention indicators, gap/risk pressure |
| `--sky-green` | `#10b981` | Positive deltas, success, impact labels |
| `--sky-red` | `#ef4444` | Risk, errors, negative states |
| `--sky-ink` | `#f1f5f9` | Primary body text |
| `--sky-muted` | `#94a3b8` | Secondary/subdued text, labels |
| `--sky-link` | `#8bd3ff` | Hyperlink text |

### Surface variables (backgrounds)

| Variable | Value | Usage |
|---|---|---|
| `--sky-surface` | `rgba(10,22,40,0.68)` | Default card/panel background |
| `--sky-surface-raised` | `rgba(15,40,71,0.72)` | Elevated panel, hover states |
| `--sky-paper` | `rgba(13,27,42,0.72)` | Table rows, inner containers |
| `--sky-hover` | `rgba(33,150,243,0.10)` | Button/card hover fill |
| `--sky-soft` | `rgba(33,150,243,0.08)` | Segmented control background |

### Gradient variables

| Variable | Usage |
|---|---|
| `--sky-gradient-primary` | Primary CTA buttons (blue to teal) |
| `--sky-gradient-card` | Glassmorphic panel background |
| `--sky-gradient-bar` | Progress / data bars |
| `--sky-gradient-risk` | Risk / gap pressure bars |

### Page background

Always apply this multi-radial background to `body`:
```css
body {
  background:
    radial-gradient(900px 360px at 12% -12%, rgba(33, 150, 243, 0.13), transparent 62%),
    radial-gradient(920px 380px at 92% -8%,  rgba(41, 182, 246, 0.08), transparent 58%),
    var(--sky-navy);
}
```

---

## Typography

- **UI font:** `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- **Logo/wordmark font:** `"Roboto Condensed", "Helvetica Neue", Arial, sans-serif` (logo component only)
- **Font features:** `font-feature-settings: "cv02", "cv03", "cv04", "tnum";` on body
- **Heading scale:** Use `clamp()` for fluid headings
  - Page title: `clamp(28px, 3vw, 38px)`
  - Section header: `clamp(24px, 2.1vw, 34px)`
  - Hero headline: `clamp(32px, 3.4vw, 52px)`
- **Letter spacing:** Headings use `letter-spacing: -0.01em` to `-0.02em`
- **Eyebrow labels:** `11px, font-weight: 700, text-transform: uppercase, color: var(--sky-teal)`

---

## Spacing & sizing

- **Border radius:** `8px` is the standard. Use `999px` for pills/tags. Use `14px` for large modals. Use `20px` for login container.
- **Panel padding:** `18px` standard, `22px` for hero panels, `14px` for compact cards
- **Gap between panels:** `12px` standard, `14px` for two-column layouts
- **Sidebar width:** `264px` fixed
- **Content max width:** `1760px` centered
- **Transition:** `160ms ease` for all interactive state changes

---

## Elevation & shadow system

Two levels of shadow:
```css
/* Standard shadow */
--sky-shadow: 0 18px 50px rgba(0, 0, 0, 0.24);

/* Panel shadow (most common) */
--sky-panel-shadow: 0 16px 42px rgba(0, 0, 0, 0.24),
                    inset 0 1px 0 rgba(255, 255, 255, 0.035);
```

Panels also use `backdrop-filter: blur(16px–18px)` for the glassmorphic effect.

---

## Layout system

### App shell
```
264px sidebar | flexible main (max 1760px)
```

### Sidebar
- Sticky, full viewport height
- Background: `var(--sky-gradient-card)` + `backdrop-filter: blur(18px)`
- Right border: `1px solid var(--sky-line)`
- Nav items: transparent background, left-aligned, 40px min-height
- Active nav: teal border + `linear-gradient(90deg, rgba(33,150,243,0.16), rgba(33,150,243,0.04))`

### Common grid patterns
```css
/* Dashboard cockpit (3 column) */
grid-template-columns: minmax(0, 1.2fr) minmax(240px, 0.48fr) minmax(300px, 0.72fr);

/* Two-column content */
grid-template-columns: minmax(0, 1.2fr) minmax(420px, 0.8fr);

/* 4-column KPI grid */
grid-template-columns: repeat(4, minmax(0, 1fr));

/* 3-column document summary */
grid-template-columns: repeat(3, minmax(0, 1fr));
```

### Breakpoints
- `1180px` — collapse to single column, sidebar becomes static
- `760px` — mobile, all grids to 1 column, reduce padding

---

## Components reference

### Panel (glassmorphic card)
```css
.panel {
  backdrop-filter: blur(16px);
  background: var(--sky-gradient-card);
  border: 1px solid var(--sky-panel-border);
  border-radius: 8px;
  box-shadow: var(--sky-panel-shadow);
  padding: 18px;
}
```

### Workspace header banner
- Full-width dark band with teal + gold 2px top accent line
- Contains: eyebrow label → h2 → subtitle span
- Background: `linear-gradient(90deg, rgba(18,54,92,0.68), rgba(8,18,32,0.86))`
- `::after` pseudo: `height: 2px; background: linear-gradient(90deg, #29b6f6, transparent, rgba(183,131,22,0.72))`

### Eyebrow label
```css
.eyebrow {
  color: var(--sky-teal);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
```

### Metric/KPI card
- Glassmorphic panel, clickable, lifts `translateY(-1px)` on hover
- Icon box: 38×38px, `border-radius: 8px`, `background: rgba(33,150,243,0.12)`, `color: var(--sky-teal)`
- Label: `13px`, `color: var(--sky-muted)`, `font-weight: 700`
- Value: `28px` bold
- Trend/note: `13px`, `color: var(--sky-muted)`

### Badges / status pills
```css
/* Default (teal) */
border: 1px solid rgba(41,182,246,0.2);
background: rgba(33,150,243,0.10);
color: #cfe9fb;
border-radius: 999px; padding: 0 8px;
font-size: 10px; font-weight: 850; text-transform: uppercase;

/* Gold (attention) */
border-color: rgba(183,131,22,0.30); background: rgba(183,131,22,0.12); color: #f8d99a;

/* Red (risk) */
border-color: rgba(239,68,68,0.34); background: rgba(239,68,68,0.12); color: #fecaca;

/* Green (stable) */
border-color: rgba(16,185,129,0.28); background: rgba(16,185,129,0.09); color: #a7f3d0;
```

### Progress bar
```css
/* Track */
height: 8px; border-radius: 999px; background: rgba(148,163,184,0.12);
/* Fill */
background: linear-gradient(90deg, #29b6f6, #2196f3);
```

### Buttons
- Base: `border: 1px solid var(--sky-line); border-radius: 8px; min-height: 40px; background: var(--sky-surface); font-weight: 650`
- Hover: `border-color: rgba(100,181,246,0.38); background: var(--sky-hover)`
- Primary CTA: `background: var(--sky-gradient-primary); border: 0; box-shadow: 0 8px 24px rgba(37,99,235,0.24)`
- Icon-only: `width: 42px; padding: 0`

### Segmented control
```css
.segmented { display:flex; padding:3px; border:1px solid var(--sky-line); border-radius:8px; background:var(--sky-soft); }
.segmented button { border:0; background:transparent; min-height:34px; }
.segmented .selected { background:rgba(33,150,243,0.16); }
```

### Search box
```css
display:flex; align-items:center; gap:8px; min-height:38px;
border:1px solid var(--sky-line); border-radius:8px;
background:rgba(10,22,40,0.68); padding:0 12px; color:var(--sky-muted);
```

### Tooltip (CSS-only)
```css
/* On the element: */
position: relative;
/* ::after content reads data-tooltip attribute */
/* Shows on :hover and :focus-visible */
```
Add `class="sky-has-tooltip" data-tooltip="Text here"` to any element.

### Modal / dialog
- Backdrop: `position:fixed; inset:0; z-index:1000; background:rgba(3,8,18,0.68); backdrop-filter:blur(12px)`
- Panel: `border-radius:14px; border:1px solid rgba(100,181,246,0.28); max-width:920px`
- Close button: top-right, `border-radius:50%; width:34px`

### Login page
- Full-viewport dark gradient: `linear-gradient(135deg, #060a14 0%, #0c1527 42%, #0a1020 100%)`
- Two blue orbs (blurred radial gradients, `filter: blur(80px); opacity: 0.34`)
- Two-panel card: brand panel (left) + form panel (right), `max-width: 980px; border-radius: 20px`
- Brand panel: teal/cyan gradient tint
- Form panel: `background: rgba(10,16,32,0.95)`
- Input fields: `border: 1px solid rgba(255,255,255,0.08); border-radius:10px; background:rgba(255,255,255,0.04)`
- Focus ring: `border-color: rgba(59,130,246,0.5); box-shadow: 0 0 0 3px rgba(59,130,246,0.1)`
- Submit button: full-width, `var(--sky-gradient-primary)`

---

## Icon system

Use the `SkyIcon` component from `SkyComponents.jsx`. All icons are 20×20 SVG, `viewBox="0 0 20 20"`, stroke-based (no fill), `strokeWidth: 1.55`.

Available icon names:
- `refresh` — circular arrows
- `chat` — speech bubble
- `document` — page with folded corner
- `alert` — warning triangle
- `cluster` — connected boxes
- `gauge` — speedometer arc
- `database` — cylinder stack
- `bars` — vertical bar chart
- `lock` — padlock
- `arrowRight` — right arrow
- `logout` — door with arrow
- `shield` — shield with checkmark
- `eye` — visibility
- `search` — magnifying glass
- `agent` — robot face
- `send` — paper plane
- `thumbUp` — thumbs up
- `thumbDown` — thumbs down

Usage:
```jsx
<SkyIcon name="chat" size={20} />
```

---

## Data visualization patterns

### Sparkline (LineTrend)
SVG path with circle dots, stroke `#29b6f6`, dot fill `#0a1628` + stroke `#64b5f6`.

### Horizontal ranked bars (RankedBars)
3-column grid: label | bar track+fill | value. Bar fill: `linear-gradient(90deg, #1565c0, #29b6f6)`. Risk variant: `linear-gradient(90deg, #ef4444, #f59e0b)`.

### Conic ring gauge (QualityGauge)
`conic-gradient(#29b6f6 <deg>, rgba(148,163,184,0.16) 0)` as background of a circle. Inner solid circle `background: #0a1628` for the "donut hole."

### Stacked feedback split (FeedbackSplit)
`height: 18px` flex bar: left span = green→teal (positive), right `<i>` = amber→red (negative).

### Heatmap
CSS Grid matrix. Cell background: `color-mix(in srgb, var(--blue) calc(var(--heat) * 88%), rgba(10,22,40,0.75))` where `--heat` is 0–1.

---

## Semantic utility classes

```css
.sky-impact { color: var(--sky-green) !important; font-weight: 800 !important; }
.sky-risk   { color: var(--sky-red)   !important; font-weight: 800 !important; }
```

---

## Assets

All public assets live in `/public/`:
- `/sky-solutions-airplane-icon.png` — Airplane icon used in logos
- `/sky-solutions-logo-dark.png` — Full horizontal logo (dark bg)
- `/sky-solutions-logo.png` — Full horizontal logo (light bg)
- `/skyview-logo.svg` — SkyView SVG wordmark

---

## What NOT to do

- Do not use Tailwind utility classes — all styling is custom CSS via design tokens
- Do not use any external icon library (Heroicons, Lucide, etc.) — use `SkyIcon` exclusively
- Do not use light backgrounds or light color schemes — all Sky Solutions apps are dark
- Do not use bright/saturated colors outside the palette — especially avoid pure white backgrounds
- Do not use `box-shadow` values outside the two defined shadow levels
- Do not use border-radius values other than `6px / 8px / 10px / 14px / 20px / 999px`
- Do not add colored gradients in component backgrounds unless they follow the established teal/blue/navy pattern
- Do not use `font-weight` values outside: 500, 620, 650, 700, 750, 800, 850, 900 (this app intentionally uses non-standard weight values for fine-grained type control)

---

## Quick-start checklist for a new project

1. Copy `design-tokens.css` and `sky-base.css` into the project
2. Import both in your root CSS/entry point
3. Copy `SkyComponents.jsx` into `src/components/`
4. Add the body background gradient (see Color system above)
5. Set `color-scheme: dark` in `:root`
6. Load Inter font (Google Fonts or local) — Roboto Condensed only needed if using the logo
7. Use `SkyLogo`, `SkyIcon`, `SkyPanel`, `SkyWorkspaceHeader`, and `SkyKpi` for new pages
8. Follow the layout patterns: 264px sidebar + flexible main, max-width 1760px

---

*Extracted from SkyView (sky-view/) — Sky Solutions internal training intelligence dashboard. Design and component system by Sky Solutions.*
