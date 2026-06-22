# Sky Solutions — Claude Code Project Instructions

This file tells Claude Code how to work on Sky Solutions applications. Drop it in the root of any new project.

## Design system

This project follows the Sky Solutions design system. Before writing any UI code, read:
- `AI-CONTEXT.md` — complete brand reference (colors, typography, components, patterns)
- `design-tokens.css` — CSS custom properties (source of truth for all values)
- `SkyComponents.jsx` — reusable React component library

Never deviate from the design system without explicit approval. If a pattern isn't in `AI-CONTEXT.md`, ask before inventing one.

## Tech stack defaults

New Sky Solutions applications use:
- **React** (functional components + hooks, no class components)
- **Vite** for bundling and dev server
- **Plain CSS** with design tokens (no Tailwind, no CSS-in-JS, no styled-components)
- **Express** for any backend API
- **SQLite** (better-sqlite3) for local/demo data; PostgreSQL for production

## File organization

For new React apps, follow this structure:
```
src/
  components/      — Shared UI (SkyComponents.jsx lives here)
  pages/           — Top-level views / workspaces
  styles.css       — App-specific styles (import design-tokens.css first)
server/
  index.js         — Express API
  db.js            — Database schema + migrations
public/
  sky-solutions-airplane-icon.png
  sky-solutions-logo-dark.png
```

Keep components small and focused. If a component file exceeds 400 lines, split it.

## Styling rules

- Always use `var(--sky-*)` CSS custom properties — never raw hex values in component styles
- Never use `!important` except for the two semantic utility classes (`.sky-impact`, `.sky-risk`)
- Transitions: always `160ms ease`
- Border-radius: `8px` standard, `999px` pills, `14px` modals only
- Do not add CSS comments explaining what a rule does — the class names are self-documenting

## Icons

Use `SkyIcon` exclusively. Never import Heroicons, Lucide, FontAwesome, or any other icon library.

```jsx
import { SkyIcon } from '../components/SkyComponents';
<SkyIcon name="chat" size={20} />
```

Available names: refresh, chat, document, alert, cluster, gauge, database, bars, lock, arrowRight, logout, shield, eye, search, agent, send, thumbUp, thumbDown

## Color usage rules

| Color | Use for | Never use for |
|---|---|---|
| `--sky-teal` | Active states, links, eyebrow labels, icons | Body text, backgrounds |
| `--sky-blue` | Bar fills, interactive secondary | Primary actions |
| `--sky-gold` | Gap/risk pressure only | Success states |
| `--sky-green` | Positive deltas, "impact" values | Warning states |
| `--sky-red` | Error and risk states only | Neutral labels |
| `--sky-muted` | Secondary labels, descriptions | Headings |

## API design

Express endpoints follow this pattern:
- `GET /api/<resource>` — list/query with optional query params
- `POST /api/<resource>` — create
- Always return `application/json`
- Validate `content-type` on POST requests
- Use parameterized SQL — never string concatenation for queries

## What to avoid

- Do not suggest Tailwind as an alternative — it is not part of this design system
- Do not create light-mode variants — all apps are dark-mode only
- Do not add external font imports beyond Inter and Roboto Condensed
- Do not use `console.log` in production code paths
- Do not store credentials or API keys in frontend code
- Do not commit `.env` files

## Branding assets location

The full branding book lives at:
`C:\Users\JackCochran\OneDrive - Sky Solutions LLC\Documents\Branding Book\`

When starting a new project, copy these files from the branding book:
- `design-tokens.css`
- `sky-base.css`
- `SkyComponents.jsx`
