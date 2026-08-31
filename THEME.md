# ASTRO Theme

This variant's visual language is derived from the **star-map mission-control
HUD** reference (`images (8).jpeg`) — a holographic space interface with an
Earth hemisphere visualization. The full structured analysis lives in
`analysis.json`.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--edex-bg` | `#0b1015` | deep space navy canvas |
| `--edex-panel` | `#16222d` | shell panel surface (workspace matches) |
| `--edex-panel-2` | `#101a24` | card fill |
| `--edex-green` | `#58afc6` | primary accent (earth, borders, KPI) |
| `--edex-dim` | `#4a7d91` | secondary text/icons |
| `--edex-border` | `#2e6f8a` | frame/dark border |
| `--edex-cyan` | `#58afc6` | secondary accent (active highlights) |
| `--edex-amber` | `#d6a34e` | warning |
| `--edex-red` | `#d96b6b` | error |

## Border language

- **Cards**: chamfered **corner-bracket** frames — thin 1px electric-blue
  L-brackets at each corner (`--edex-green` with a subtle drop-shadow glow),
  dark navy card fill, 0px radius. Partial segments, not closed rectangles.
- **Dividers**: thin blue-gray 1px separators between grouped rows.
- **Active indicators**: brighter electric-blue lines + moderate glow.
- **Frame**: the outer HUD boundary reads as the same corner-bracket language.

## Widget reconciliation

| Reference widget | Slot | Notes |
|---|---|---|
| PLANET CARDS (Earth/Moon/Mars/Rhea status) | `processes` | replaced `ProcessWidget` |
| EARTH (hemisphere view) | `globe` | world-view equivalent (Assumption #7) — replaced the WORLD VIEW globe |
| ORBIT MAP (orbit arcs) | `traffic` | replaced `TrafficWidget` |

## Workspace integration

The center region keeps the original DSH UI: its background tokens are set to
the `#16222d` panel surface (one surface with the bars), the `WidgetSection`
for the `center` slot is transparent/borderless, and the center container
carries the same card chrome — a 1px border + the electric-blue **ASTRO
WORKSPACE** title bar strip (the workspace frame is inset by the 18px strip).
