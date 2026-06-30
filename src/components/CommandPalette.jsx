import { useEffect, useMemo, useState } from 'react'
import { Search, CornerDownLeft } from 'lucide-react'

export default function CommandPalette({ open, onClose, actions }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter((a) => a.label.toLowerCase().includes(q) || a.group?.toLowerCase().includes(q))
  }, [query, actions])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, 0))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        const action = filtered[activeIndex]
        if (action) {
          action.onRun()
          onClose()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, activeIndex, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-base-panel border border-base-line rounded-xl shadow-2xl overflow-hidden animate-slide-down"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-base-line">
          <Search className="w-4 h-4 text-ink-faint" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a view, switch chart, set range…"
            className="flex-1 bg-transparent outline-none text-sm text-ink placeholder:text-ink-faint"
          />
          <kbd className="px-1.5 py-0.5 rounded bg-base-raised text-[10px] text-ink-faint">Esc</kbd>
        </div>

        <div className="max-h-72 overflow-y-auto py-1.5">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-ink-faint py-8">No matching actions.</p>
          ) : (
            filtered.map((action, i) => (
              <button
                key={action.id}
                onClick={() => {
                  action.onRun()
                  onClose()
                }}
                onMouseEnter={() => setActiveIndex(i)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                  i === activeIndex ? 'bg-base-raised text-ink' : 'text-ink-dim'
                }`}
              >
                <span className="flex items-center gap-2">
                  {action.icon && <action.icon className="w-3.5 h-3.5 text-ink-faint" />}
                  {action.label}
                </span>
                {i === activeIndex && <CornerDownLeft className="w-3.5 h-3.5 text-ink-faint" />}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
