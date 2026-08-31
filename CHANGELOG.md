# Changelog

All notable changes to **dsh-edex-astro-ui**.

## [0.1.0] - 2026-08-31

### Added
- **ASTRO theme** from the star-map mission-control HUD reference
  (`images (8).jpeg`): electric-blue `#58afc6` accent on deep space navy
  `#0b1015` canvas with `#16222d` panel surfaces; chamfered corner-bracket
  card frames (1px, subtle electric glow).
- **EARTH widget** replacing the WORLD VIEW globe (a world-view equivalent per
  Assumption #7): glowing hemisphere with lat/lon grid, orbit arcs, connection
  nodes, and a rotating orbit sweep.
- **ORBIT MAP widget** (right bar, replaces traffic): dual orbit arcs chart.
- **PLANET CARDS widget** (left bar, replaces processes): Earth/Moon/Mars/Rhea
  status cards.
- Corner-bracket card chrome on every `WidgetSection` plus a center
  "ASTRO WORKSPACE" title-bar frame over the original UI.
- Animated preview (`preview.gif`) and static screenshot in the README.

### Notes
- npm packages staged at `0.1.0`: `@danielng23/dsh-edex-astro-ui` +
  `dsh-astro-client-ui-edex` + `dsh-astro-client-ui-theme-terminal` +
  `dsh-astro-host-system-metrics`.
