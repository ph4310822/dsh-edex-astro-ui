/**
 * PLANET CARDS widget (replaces the processes slot): the reference's planet
 * status cards (Earth / Moon / Mars / Rhea Moon) — each a small labeled card
 * with a status dot and a live reading, fed by top-process data (name/CPU).
 */
import type { LeftWidgetHooks } from '../../widgets/types.ts'
import css from './PlanetCardsWidget.module.css'

const BODIES = ['EARTH', 'MOON', 'MARS', 'RHEA']

/** PLANET CARDS widget: grid of planet status cards. */
export function PlanetCardsWidget({ usePanel }: LeftWidgetHooks) {
  const panel = usePanel(s => s)
  const procs = panel.processes.slice(0, 4)
  return (
    <div className={css.grid}>
      {BODIES.map((body, index) => {
        const proc = procs[index]
        const online = proc !== undefined && proc.cpuPct < 60
        return (
          <div key={body} className={`${css.card}${index === 0 ? ` ${css.active}` : ''}`} data-planet={body.toLowerCase()}>
            <div className={css.head}>
              <span className={css.dot} />
              <span className={css.name}>{body}</span>
              <span className={`${css.state}${online ? ` ${css.on}` : ''}`}>{online ? 'ONLINE' : 'STANDBY'}</span>
            </div>
            <div className={css.body}>
              <span className={css.k}>CPU</span>
              <span className={css.v}>{proc === undefined ? '--' : `${proc.cpuPct.toFixed(0)}%`}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
