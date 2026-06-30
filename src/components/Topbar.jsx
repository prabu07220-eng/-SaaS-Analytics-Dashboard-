import { Search, RefreshCw } from 'lucide-react'

const RANGES = [
  { key: 7, label: '7D' },
  { key: 30, label: '30D' },
  { key: 90, label: '90D' },
  { key: 365, label: '12M' },
]

export default function Topbar({ title, range, onRangeChange, onOpenPalette, onRefresh }) {
  return (
    <div className="h-16 border-b border-base-line flex items-center justify-between px-4 sm:px-6 gap-3">
      <h1 className="font-semibold text-ink text-base sm:text-lg">{title}</h1>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-base-panel border border-base-line rounded-lg p-1">
          {RANGES.map((r) => (
            <button
              key={r.key}
              onClick={() => onRangeChange(r.key)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                range === r.key ? 'bg-base-raised text-ink' : 'text-ink-faint hover:text-ink-dim'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <button
          onClick={onRefresh}
          aria-label="Refresh data"
          className="p-2 rounded-lg border border-base-line text-ink-dim hover:text-ink hover:bg-base-panel transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        <button
          onClick={onOpenPalette}
          className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg border border-base-line text-ink-faint hover:text-ink-dim transition-colors text-xs"
        >
          <Search className="w-3.5 h-3.5" />
          Search
          <kbd className="ml-2 px-1.5 py-0.5 rounded bg-base-raised text-[10px] text-ink-faint">⌘K</kbd>
        </button>
      </div>
    </div>
  )
}
