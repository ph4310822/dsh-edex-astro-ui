# @danielng23/dsh-edex-astro-ui

**DeepSeek Harness eDEX-UI shell plugin — ASTRO theme** — a terminal-inspired
overlay for the DSH web GUI themed after the holographic star-map mission-
control HUD: electric-blue `#58afc6` accent on deep space navy surfaces,
chamfered corner-bracket card frames, and a rotating Earth orbit sweep.

![dsh-edex-astro-ui screenshot](screenshot.png)

## Features

- **Left bar** — system overview + **PLANET CARDS** (Earth/Moon/Mars/Rhea
  status cards with live CPU readings)
- **Right bar** — network status, the featured **EARTH** hemisphere widget
  (grid, orbit arcs, connection nodes, rotating orbit sweep), and an **ORBIT
  MAP** dual-orbit chart
- **Bottom-left** — filesystem browser: directory listing, file preview,
  storage bar, with folder/file SVG icons in the theme electric-blue
- **Bottom-right** — file preview pane (text, code, images) and a real host
  terminal
- **Terminal-styled composer** — flattened input capsule, electric-blue block
  caret, and a `~/<workspace>` path prompt at the left edge of the input area
- **Workspace-follow** — the dir panel and prompt track the active
  conversation's workspace
- **ASTRO skin** — token overrides recolour the entire original UI to the
  electric-blue ASTRO palette, without touching the user's theme preference

## Installation

From the harness checkout:

```sh
pnpm dsh plugin --profile web add @danielng23/dsh-edex-astro-ui
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `@danielng23/dsh-edex-astro-ui` | — | Installable bundle (`cordis.patch.yml`) |
| `@danielng23/dsh-astro-client-ui-edex` | client | The eDEX shell frame and all panels |
| `@danielng23/dsh-astro-client-ui-theme-terminal` | client | Appearance → Terminal theme row |
| `@danielng23/dsh-astro-host-system-metrics` | host | System telemetry RPC endpoints |

## License

MIT
