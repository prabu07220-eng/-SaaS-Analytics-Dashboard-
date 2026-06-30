import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { formatCompact, formatNumber, formatDate } from '../utils/format'

function ChartTooltip({ active, payload, metric }) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload
  return (
    <div className="bg-base-raised border border-base-line rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="text-ink-faint mb-1">{formatDate(point.date)}</p>
      <p className="num text-ink font-medium">
        {metric === 'revenue' ? formatCompact(point.revenue) : `${formatNumber(point.users)} users`}
      </p>
    </div>
  )
}

export default function RevenueChart({ series, metric, onMetricChange }) {
  const stroke = metric === 'revenue' ? '#FF7A33' : '#3FCB7C'
  const dataKey = metric === 'revenue' ? 'revenue' : 'users'

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-ink">Growth over time</h2>
        <div className="flex items-center gap-1 bg-base-raised rounded-lg p-1">
          {[
            { key: 'revenue', label: 'Revenue' },
            { key: 'users', label: 'Users' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => onMetricChange(tab.key)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                metric === tab.key ? 'bg-base-panel text-ink' : 'text-ink-faint hover:text-ink-dim'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="metric-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={stroke} stopOpacity={0.3} />
                <stop offset="100%" stopColor={stroke} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A2A2E" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={formatDate}
              tick={{ fill: '#5E5E66', fontSize: 11 }}
              axisLine={{ stroke: '#2A2A2E' }}
              tickLine={false}
              minTickGap={40}
            />
            <YAxis hide domain={['auto', 'auto']} />
            <Tooltip content={<ChartTooltip metric={metric} />} />
            <Area type="monotone" dataKey={dataKey} stroke={stroke} strokeWidth={2} fill="url(#metric-fill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
