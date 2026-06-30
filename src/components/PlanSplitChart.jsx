import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCompact } from '../utils/format'

const COLORS = ['#5E5E66', '#FF7A33', '#3FCB7C']

export default function PlanSplitChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="card p-4 sm:p-5">
      <h2 className="text-sm font-medium text-ink mb-4">Revenue by plan</h2>
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={42} outerRadius={62} paddingAngle={3} strokeWidth={0}>
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatCompact(value)}
              contentStyle={{ background: '#1E1E21', border: '1px solid #2A2A2E', borderRadius: 8, fontSize: 12 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-1.5 mt-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-ink-dim">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              {d.name}
            </span>
            <span className="num text-ink-dim">{total ? Math.round((d.value / total) * 100) : 0}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
