import Sparkline from './Sparkline'
import { formatPercent } from '../utils/format'

/**
 * `goodDirection` lets each metric define what "improving" means -
 * for revenue/users that's up, but for churn a *decrease* is the win.
 * The delta is already sign-corrected by the data layer, so this just
 * controls color and the sparkline tint.
 */
export default function KpiCard({ label, value, delta, sparkline, goodDirection = 'up' }) {
  const isGood = goodDirection === 'up' ? delta >= 0 : delta <= 0
  const deltaColor = isGood ? 'text-up' : 'text-down'

  return (
    <div className="card p-4 sm:p-5">
      <p className="text-xs text-ink-dim mb-2">{label}</p>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="num text-xl sm:text-2xl font-semibold text-ink leading-none">{value}</p>
          <p className={`num text-xs mt-1.5 ${deltaColor}`}>{formatPercent(delta)} vs prior period</p>
        </div>
        {sparkline && <Sparkline data={sparkline} positive={isGood} />}
      </div>
    </div>
  )
}
