# Sky Solutions Branding Book

Design system and AI context for all Sky Solutions applications. Extracted from SkyView — the reference implementation.

---

## Files in this folder

| File | Purpose |
|---|---|
| `AI-CONTEXT.md` | **Start here for AI tools.** Paste into Claude Code, Cursor, Codex, or Copilot when starting any new project. Contains the full design reference. |
| `CLAUDE.md` | Drop this into the root of any new project. Claude Code reads it automatically and follows the branding rules. |
| `design-tokens.css` | CSS custom properties — the source of truth for all colors, gradients, shadows, and radii. Copy into every new project. |
| `sky-base.css` | Global base styles (body, buttons, inputs, layout shell, panel, badge). Import after `design-tokens.css`. |
| `SkyComponents.jsx` | Portable React component library. Copy to `src/components/` in new projects. |

---

## Quick start (new React/Vite project)

1. Copy `design-tokens.css` and `sky-base.css` into `src/`
2. Copy `SkyComponents.jsx` into `src/components/`
3. Copy `CLAUDE.md` into the project root
4. In your entry CSS: `@import './design-tokens.css'; @import './sky-base.css';`
5. Import components: `import { SkyIcon, SkyPanel, SkyKpi } from './components/SkyComponents'`
6. Load **Inter** (Google Fonts or local) — only add **Roboto Condensed** if using the logo component

---

## Using with AI tools

### Claude Code (recommended)
- Drop `CLAUDE.md` in the project root — Claude Code reads it automatically on every session
- For additional context in a specific conversation, paste `AI-CONTEXT.md` content directly

### Cursor / GitHub Copilot / Codex
- Add `AI-CONTEXT.md` to the "custom instructions" or system prompt field
- Or paste the relevant sections (Color System, Components, What NOT to do) at the start of any chat

### Any AI chat
Paste this at the top of your message:
```
I'm building a Sky Solutions application. Read the following design system reference and follow it exactly for all UI code you write:

[paste AI-CONTEXT.md contents here]
```

---

## Color palette at a glance

| Swatch | Name | Hex | Token |
|---|---|---|---|
| Navy | Background | `#0a1628` | `--sky-navy` |
| Teal | Primary accent | `#29b6f6` | `--sky-teal` |
| Blue | Secondary | `#2196f3` | `--sky-blue` |
| Gold | Attention | `#b78316` | `--sky-gold` |
| Green | Success | `#10b981` | `--sky-green` |
| Red | Risk/Error | `#ef4444` | `--sky-red` |

---

## Available icons (SkyIcon component)

`refresh` `chat` `document` `alert` `cluster` `gauge` `database` `bars` `lock` `arrowRight` `logout` `shield` `eye` `search` `agent` `send` `thumbUp` `thumbDown`

---

## Reference application

The canonical reference implementation is **SkyView**, located at:
`C:\Users\JackCochran\Code\Sky-Solutions\SkyView\sky-view\`

When in doubt about how something should look or behave, refer to `src/main.jsx` and `src/styles.css` in that project.

---

*Last extracted: June 2026 from SkyView v1.0*
