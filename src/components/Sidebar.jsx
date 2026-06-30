import { LayoutGrid, Users, FileBarChart, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { key: 'overview', label: 'Overview', icon: LayoutGrid },
  { key: 'customers', label: 'Customers', icon: Users },
  { key: 'reports', label: 'Reports', icon: FileBarChart, disabled: true },
  { key: 'settings', label: 'Settings', icon: Settings, disabled: true },
]

export default function Sidebar({ activeView, onChangeView }) {
  return (
    <aside className="w-16 sm:w-56 bg-base-panel border-r border-base-line flex flex-col shrink-0">
      <div className="h-16 flex items-center gap-2 px-3 sm:px-5 border-b border-base-line">
        <span className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-sm font-bold text-white shrink-0">
          P
        </span>
        <span className="hidden sm:inline font-semibold text-ink tracking-tight">Pulse</span>
      </div>

      <nav className="flex-1 py-3 px-2 sm:px-3 space-y-1">
        {NAV_ITEMS.map(({ key, label, icon: Icon, disabled }) => (
          <button
            key={key}
            onClick={() => !disabled && onChangeView(key)}
            disabled={disabled}
            className={`w-full flex items-center gap-2.5 px-2.5 sm:px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeView === key
                ? 'bg-base-raised text-ink'
                : disabled
                  ? 'text-ink-faint cursor-not-allowed'
                  : 'text-ink-dim hover:text-ink hover:bg-base-raised/60'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{label}</span>
            {disabled && <span className="hidden sm:inline ml-auto text-[10px] text-ink-faint">Soon</span>}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-base-line flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-full bg-base-raised flex items-center justify-center text-xs font-semibold text-ink shrink-0">
          PT
        </span>
        <div className="hidden sm:block min-w-0">
          <p className="text-xs font-medium text-ink truncate">Prabu T.</p>
          <p className="text-[11px] text-ink-faint truncate">Workspace admin</p>
        </div>
      </div>
    </aside>
  )
}
