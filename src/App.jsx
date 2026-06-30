import { useEffect, useMemo, useState } from 'react'
import { LayoutGrid, Users, RefreshCw, TrendingUp, Calendar } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import KpiCard from './components/KpiCard'
import RevenueChart from './components/RevenueChart'
import PlanSplitChart from './components/PlanSplitChart'
import TransactionsTable from './components/TransactionsTable'
import CommandPalette from './components/CommandPalette'
import { useDashboardData } from './hooks/useDashboardData'
import { formatCompact, formatNumber } from './utils/format'

const RANGE_LABEL = { 7: 'last 7 days', 30: 'last 30 days', 90: 'last 90 days', 365: 'last 12 months' }

export default function App() {
  const [view, setView] = useState('overview')
  const [range, setRange] = useState(30)
  const [metric, setMetric] = useState('revenue')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const data = useDashboardData(range)

  useEffect(() => {
    function onKey(e) {
      const isK = e.key === 'k' || e.key === 'K'
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function handleRefresh() {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 600)
  }

  const actions = useMemo(
    () => [
      { id: 'view-overview', label: 'Go to Overview', group: 'Navigate', icon: LayoutGrid, onRun: () => setView('overview') },
      { id: 'view-customers', label: 'Go to Customers', group: 'Navigate', icon: Users, onRun: () => setView('customers') },
      { id: 'metric-revenue', label: 'Switch chart to Revenue', group: 'Chart', icon: TrendingUp, onRun: () => setMetric('revenue') },
      { id: 'metric-users', label: 'Switch chart to Users', group: 'Chart', icon: TrendingUp, onRun: () => setMetric('users') },
      { id: 'range-7', label: 'Set range: 7 days', group: 'Range', icon: Calendar, onRun: () => setRange(7) },
      { id: 'range-30', label: 'Set range: 30 days', group: 'Range', icon: Calendar, onRun: () => setRange(30) },
      { id: 'range-90', label: 'Set range: 90 days', group: 'Range', icon: Calendar, onRun: () => setRange(90) },
      { id: 'range-365', label: 'Set range: 12 months', group: 'Range', icon: Calendar, onRun: () => setRange(365) },
      { id: 'refresh', label: 'Refresh data', group: 'Actions', icon: RefreshCw, onRun: handleRefresh },
    ],
    []
  )

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar activeView={view} onChangeView={setView} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar
          title={view === 'overview' ? 'Overview' : 'Customers'}
          range={range}
          onRangeChange={setRange}
          onOpenPalette={() => setPaletteOpen(true)}
          onRefresh={handleRefresh}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-5">
          {refreshing ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="card h-28 skeleton" />
              ))}
            </div>
          ) : view === 'overview' ? (
            <>
              <p className="text-xs text-ink-faint">Showing data for the {RANGE_LABEL[range]}</p>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <KpiCard
                  label="Revenue"
                  value={formatCompact(data.totals.revenue)}
                  delta={data.deltas.revenue}
                  sparkline={data.sparklines.revenue}
                />
                <KpiCard
                  label="MRR"
                  value={formatCompact(data.totals.mrr)}
                  delta={data.deltas.mrr}
                  sparkline={data.sparklines.revenue}
                />
                <KpiCard
                  label="Active users"
                  value={formatNumber(data.totals.activeUsers)}
                  delta={data.deltas.activeUsers}
                  sparkline={data.sparklines.activeUsers}
                />
                <KpiCard
                  label="Churn rate"
                  value={`${data.totals.churnRate}%`}
                  delta={data.deltas.churnRate}
                  sparkline={data.sparklines.churn}
                  goodDirection="down"
                />
              </div>

              <div className="grid lg:grid-cols-3 gap-4 sm:gap-5">
                <div className="lg:col-span-2">
                  <RevenueChart series={data.series} metric={metric} onMetricChange={setMetric} />
                </div>
                <PlanSplitChart data={data.planSplit} />
              </div>

              <div>
                <h2 className="text-sm font-medium text-ink mb-3">Recent activity</h2>
                <TransactionsTable transactions={data.transactions} compact />
              </div>
            </>
          ) : (
            <>
              <p className="text-xs text-ink-faint">{formatNumber(data.transactions.length)} transactions in the {RANGE_LABEL[range]}</p>
              <TransactionsTable transactions={data.transactions} />
            </>
          )}
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} actions={actions} />
    </div>
  )
}
