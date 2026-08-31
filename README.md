# dsh-edex-astro-ui

**DeepSeek Harness eDEX-UI shell plugin — ASTRO theme** — a terminal-inspired
eDEX-UI overlay for the DSH web GUI, themed after the holographic star-map
mission-control HUD: deep space navy surfaces with an electric-blue `#58afc6`
accent, chamfered corner-bracket card frames with a subtle glow, and a rotating
Earth orbit sweep.

![theme preview](preview.gif)

![dsh-edex-astro-ui screenshot](screenshot.png)

## Features

- **Left bar** — system overview: clock/specs, CPU/memory readouts, and
  **PLANET CARDS** (Earth/Moon/Mars/Rhea status cards with live CPU readings)
- **Right bar** — network status, the featured **EARTH** widget (a glowing
  hemisphere with lat/lon grid, orbit arcs, connection nodes, and a rotating
  orbit sweep — the reference's world-view equivalent), and an **ORBIT MAP**
  dual-orbit chart
- **Bottom panel** — filesystem browser, file preview/editor, and a real host
  terminal, sharing the same corner-bracket card chrome
- **Terminal-styled composer** — flattened input capsule, electric-blue block
  caret, and a `~/<workspace>` path prompt at the left edge of the input area
- **Workspace-follow** — the dir panel and prompt track the active
  conversation's workspace
- **ASTRO skin** — token overrides recolour the entire original UI:
  electric-blue accent, `#16222d` panel surface, chamfered corner-bracket
  borders with subtle `#58afc6` glow

## Theme

| Token | Value |
|---|---|
| Accent | `#58afc6` |
| Background | `#0b1015` |
| Panel surface | `#16222d` |
| Border | `#2e6f8a` |
| Text | `#d7eaf2` |
| Success | `#63d67a` |
| Warn | `#d6a34e` |
| Error | `#d96b6b` |

Border language: thin electric-blue corner brackets at each card's corners
(partial segments, not closed rectangles), 0px radius, subtle glow.

## Installation

The plugin is published to npm as `@danielng23/dsh-edex-astro-ui`. From the
harness checkout:

```sh
pnpm dsh plugin --profile web add @danielng23/dsh-edex-astro-ui
pnpm dsh web   # serves the ASTRO-themed shell over the default GUI
```

To run the local checkout instead of the npm release (for development), add
the bundle with a `file:` path:

```sh
pnpm dsh plugin --profile web add file:/path/to/dsh-edex-astro-ui/packages/bundle
```

See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for the full build, install,
and iteration workflow, and [WIDGETS.md](WIDGETS.md) for the shell-bar widget
architecture. The palette and border-language mapping is documented in
[THEME.md](THEME.md), the reference analysis in `analysis.json` / `analysis.md`,
and the project history in [CHANGELOG.md](CHANGELOG.md).

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project layout, widget contract,
and the checks to run before a PR. `scripts/verify-theme.mjs` sanity-checks the
CSS palette against `analysis.json`:

```sh
node scripts/verify-theme.mjs
```

## Packages

| Package | Host/Client | Description |
|---|---|---|
| `packages/bundle` | — | Installable bundle (`cordis.patch.yml`) |
| `packages/ui-edex` | client | The eDEX shell frame and all panels (ASTRO theme) |
| `packages/ui-theme-terminal` | client | Appearance → Terminal theme row |
| `packages/host/system-metrics` | host | System telemetry RPC + file read/write + `runCommand` shell execution |

## License

MIT

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for the project layout, widget contract,
and the checks to run before a PR. `scripts/verify-theme.mjs` sanity-checks the
CSS palette against `analysis.json`:

```sh
node scripts/verify-theme.mjs
```
