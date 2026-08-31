# Analysis — ASTRO

**Reference**: `images (8).jpeg` — holographic star-map / mission-control HUD (Earth hemisphere visualization, planet status cards Earth/Moon/Mars/Rhea, orbit/connection lines, toolbar)

## Theme Colors

| Token | Value | Notes |
|-------|-------|-------|
| Background | `#0b1015` | deep space navy |
| Panel tone | `#16222d` | dark navy-blue panel surface |
| Primary accent | `#58afc6` | electric blue — borders, earth, highlights |
| Secondary accent | `#2e6f8a` | dim blue — lines, dividers |
| Text primary | `#d7eaf2` | pale blue-white |
| Text secondary | `#88a6b2` | muted blue-gray |
| Success | `#63d67a` | green (STATUS: ONLINE) |
| Warn | `#d6a34e` | amber |
| Error | `#d96b6b` | red |
| Glow | `#58afc6` | electric-blue glow |

## Border Language

- **Frame**: thin electric-blue hairline with corner brackets / partial segments, 1px, subtle glow.
- **Cards**: each panel has a thin electric-blue bracket frame (corner brackets + partial segments), 1px, `#58afc6`, subtle glow, 0px radius, dark navy fill.
- **Dividers**: thin blue-gray 1px separators, no glow.
- **Inputs**: composer inherits the electric-blue hairline language.
- **Active indicators**: brighter electric-blue lines with moderate glow.

## Layout & Key Elements

- **Right bar**: the featured **EARTH** hemisphere visualization with blue glow + orbit arcs; **PLANET CARDS** (Earth/Moon/Mars/Rhea status).
- **Center**: star-map backdrop with orbit/connection lines and nodes (ORBIT MAP).
- **Left bar**: vertical toolbar + mission data.
- **Bottom bar**: status/time bar + data panels.

## Widget Reconciliation

| Reference widget | eDEX slot | Match |
|------------------|-----------|-------|
| **EARTH** (hemisphere) | `globe` | **high** — the reference's Earth IS a world-view equivalent (Assumption #7), so it replaces the WORLD VIEW globe implementation directly |
| PLANET CARDS | `processes` | partial |
| ORBIT MAP | `traffic` | partial |

**Featured widget**: EARTH — the Earth hemisphere visualization with glow and orbit arcs replaces the `WORLD VIEW` globe (world-view equivalent, per Assumption #7).