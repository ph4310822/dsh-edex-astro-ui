/**
 * ORBIT MAP widget (replaces the traffic slot): the reference's star map with
 * orbit/connection lines and nodes — dual up/down throughput rendered as two
 * orbit arcs with node markers, fed by live network history.
 */
import type { RightWidgetHooks } from '../../widgets/types.ts'
import css from './OrbitMapWidget.module.css'

/** Orbit chart: two arcs (up/down) over a faint grid. */
function OrbitChart({ up, down }: { up: readonly number[]; down: readonly number[] }) {
  const W = 200
  const H = 56
  const PAD = 2
  const toPoints = (series: readonly number[]): string => {
    const max = Math.max(1, ...series)
    return series
      .map((value, index) => {
        const x = series.length <= 1 ? 0 : (index / (series.length - 1)) * W
        const y = PAD + (1 - value / max) * (H - 2 * PAD)
        return `${x.toFixed(1)},${y.toFixed(1)}`
      })
      .join(' ')
  }
  const hLines = [0.33, 0.66].map(f => PAD + f * (H - 2 * PAD))
  const vLines = Array.from({ length: 6 }, (_, i) => (W / 7) * (i + 1))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={css.chart} preserveAspectRatio="none" aria-hidden="true">
      <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1">
        {hLines.map(y => <line key={`h${y}`} x1="0" y1={y} x2={W} y2={y} />)}
        {vLines.map(x => <line key={`v${x}`} x1={x} y1="0" x2={x} y2={H} />)}
      </g>
      <polyline points={toPoints(down)} fill="none" stroke="var(--edex-green)" strokeWidth="1.4" opacity="0.9" />
      <polyline points={toPoints(up)} fill="none" stroke="var(--edex-cyan)" strokeWidth="1.4" opacity="0.9" />
    </svg>
  )
}

/** ORBIT MAP widget: up/down header + orbit chart. */
export function OrbitMapWidget({ useNetwork }: RightWidgetHooks) {
  const network = useNetwork(s => s)
  return (
    <>
      <div className={css.header}>
        <span><span className={css.key}>UP</span> {network.upMbs.toFixed(2)}</span>
        <span><span className={css.key}>DOWN</span> {network.downMbs.toFixed(2)}</span>
      </div>
      <OrbitChart up={network.upHistory} down={network.downHistory} />
    </>
  )
}
