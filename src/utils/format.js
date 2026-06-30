export function formatCurrency(value) {
  if (value == null) return '—'
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export function formatCompact(value) {
  if (value == null) return '—'
  const units = [
    { value: 1e9, suffix: 'B' },
    { value: 1e6, suffix: 'M' },
    { value: 1e3, suffix: 'K' },
  ]
  for (const unit of units) {
    if (Math.abs(value) >= unit.value) {
      return `$${(value / unit.value).toFixed(1)}${unit.suffix}`
    }
  }
  return `$${value}`
}

export function formatNumber(value) {
  if (value == null) return '—'
  return value.toLocaleString('en-US')
}

export function formatPercent(value, { showSign = true } = {}) {
  if (value == null) return '—'
  const sign = showSign && value > 0 ? '+' : ''
  return `${sign}${value.toFixed(1)}%`
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
