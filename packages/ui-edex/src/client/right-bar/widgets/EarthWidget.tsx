/**
 * EARTH widget (replaces the WORLD VIEW globe slot): the reference's large
 * Earth hemisphere visualization — a glowing globe hemisphere with latitude/
 * longitude grid, orbit arcs, and connection nodes. Per Assumption #7 the
 * reference's Earth IS a world-view equivalent, so it replaces the globe
 * implementation directly (no separate featured widget).
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './EarthWidget.module.css'

/** Sample connection nodes (normalized x,y in the 100x100 viewBox). */
const NODES: readonly { x: number; y: number; label: string }[] = [
  { x: 34, y: 30, label: 'MISSION' },
  { x: 62, y: 26, label: 'ORBIT' },
  { x: 72, y: 52, label: 'COMM' },
  { x: 30, y: 60, label: 'SENSOR' },
]

/** EARTH widget: glowing hemisphere with grid, orbit arcs, nodes. */
export function EarthWidget(_props: RightWidgetHooks) {
  return (
    <div className={css.pane} data-testid="edex-earth">
      <svg viewBox="0 0 100 100" className={css.disc} aria-hidden="true">
        {/* glow halo */}
        <circle cx="50" cy="50" r="40" className={css.halo} />
        {/* hemisphere: top-left arc */}
        <path d="M10 50 A40 40 0 0 1 90 50 Z" className={css.hemi} />
        {/* latitude / longitude grid */}
        <path d="M30 50 A20 20 0 0 1 70 50 Z" className={css.grid} />
        <path d="M42 50 A8 8 0 0 1 58 50 Z" className={css.grid} />
        <path d="M50 10 V50" className={css.grid} />
        <path d="M14 33 A40 40 0 0 1 86 33" className={css.grid} />
        {/* orbit arcs */}
        <path d="M8 68 Q50 90 92 68" className={css.orbit} />
        <path d="M16 80 Q50 98 84 80" className={css.orbit} />
        {/* connection lines + nodes */}
        <g className={css.links}>
          {NODES.map((n, i) => (
            <g key={n.label}>
              <line x1="50" y1="50" x2={n.x} y2={n.y} className={css.link} />
              <circle cx={n.x} cy={n.y} r="1.6" className={i === 0 ? css.nodeHot : css.node} />
            </g>
          ))}
        </g>
        {/* rotating orbit sweep — a thin arc that sweeps around the Earth
            (invisible circle makes the bbox symmetric for correct pivot) */}
        <g className={css.sweep}>
          <circle cx="50" cy="50" r="42" fill="none" opacity="0" />
          <path d="M50 8 A42 42 0 0 1 65 10.5" className={css.sweepArc} />
        </g>
      </svg>
      <div className={css.readout}>
        <span className={css.readKey}>STATUS</span>
        <span className={css.readVal}>ONLINE</span>
      </div>
    </div>
  )
}
