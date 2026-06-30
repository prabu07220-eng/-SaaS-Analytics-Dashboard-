import { useMemo, useState } from 'react'
import { Search, ArrowUpDown } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { formatCurrency, formatDate } from '../utils/format'

const STATUS_FILTERS = ['all', 'paid', 'pending', 'failed']

export default function TransactionsTable({ transactions, compact = false }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState({ key: 'daysAgo', dir: 'asc' })

  const rows = useMemo(() => {
    let list = [...transactions]

    if (!compact) {
      if (search.trim()) {
        const q = search.trim().toLowerCase()
        list = list.filter(
          (t) => t.customer.toLowerCase().includes(q) || t.company.toLowerCase().includes(q) || t.email.toLowerCase().includes(q)
        )
      }
      if (status !== 'all') list = list.filter((t) => t.status === status)

      list.sort((a, b) => {
        const av = a[sort.key]
        const bv = b[sort.key]
        const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv
        return sort.dir === 'asc' ? cmp : -cmp
      })
    }

    return compact ? list.slice(0, 6) : list
  }, [transactions, search, status, sort, compact])

  function toggleSort(key) {
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))
  }

  return (
    <div className="card">
      {!compact && (
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-base-line">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-ink-faint" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer or company"
              className="w-full bg-base-raised border border-base-line rounded-md pl-8 pr-3 py-2 text-xs text-ink placeholder:text-ink-faint outline-none focus:border-accent transition-colors"
            />
          </div>
          <div className="flex items-center gap-1">
            {STATUS_FILTERS.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${
                  status === s ? 'bg-base-raised text-ink' : 'text-ink-faint hover:text-ink-dim'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {!compact && (
        <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-3 px-4 py-2.5 border-b border-base-line text-[11px] uppercase tracking-wide text-ink-faint">
          {[
            ['customer', 'Customer'],
            ['plan', 'Plan'],
            ['amount', 'Amount'],
            ['status', 'Status'],
            ['daysAgo', 'Date'],
          ].map(([key, label]) => (
            <button key={key} onClick={() => toggleSort(key)} className="flex items-center gap-1 hover:text-ink-dim text-left">
              {label}
              <ArrowUpDown className="w-2.5 h-2.5" />
            </button>
          ))}
        </div>
      )}

      <div>
        {rows.length === 0 ? (
          <p className="text-center text-sm text-ink-faint py-10">No transactions match.</p>
        ) : (
          rows.map((t) => (
            <div
              key={t.id}
              className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-3 items-center px-4 py-3 border-b border-base-line last:border-0 text-sm"
            >
              <div className="min-w-0 col-span-2 sm:col-span-1">
                <p className="text-ink truncate">{t.customer}</p>
                <p className="text-xs text-ink-faint truncate">{t.company}</p>
              </div>
              <span className="text-ink-dim text-xs sm:text-sm">{t.plan}</span>
              <span className="num text-ink">{formatCurrency(t.amount)}</span>
              <StatusBadge status={t.status} />
              <span className="text-ink-faint text-xs sm:text-sm">{formatDate(t.date)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
