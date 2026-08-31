# Architecture

`dsh-edex-astro-ui` overlays a themed eDEX-UI shell on the DeepSeek Harness
web GUI. The shell is a fixed full-viewport layer registered into the
`shell.overlay` list slot: an empty top panel, a left bar, a right bar, and a
bottom widget panel tile around the ORIGINAL UI, which is reshaped into the
center region (≈55% × 70%). The shell is purely additive.

## Data flow

- `packages/host/system-metrics` — a Host Remote serving `node:os` snapshots
  (load, CPU busy, memory, network, files, processes) plus file read/write and
  `runCommand` shell execution.
- `packages/ui-edex` — the browser half: `EdexShell` mounts the three bars;
  each bar iterates a widget registry; every widget subscribes to a snapshot
  selector hook (`usePanel` / `useNetwork` / `useFiles`).
- `packages/ui-theme-terminal` — registers the Appearance → Terminal theme row
  and applies the alias-token overrides.

## Theming

One accent color (`ui-edex.themeColor`, default `#58afc6`) derives the full
`--edex-*` palette via `paletteFor()`. The same palette feeds the token
override layer (`tokenOverridesFor()`) that recolors the workspace so it reads
as one surface with the shell panels.

## Widget replacement

A widget slot is one registry entry: `{ id, title?, fill?, compact?, bleed?,
Component }`. Replacing a widget = swap the `Component` (and its folder under
the bar's `widgets/`). This variant replaces: PLANET CARDS → `processes`,
EARTH → `globe` (a world-view equivalent per Assumption #7), ORBIT MAP →
`traffic`.
