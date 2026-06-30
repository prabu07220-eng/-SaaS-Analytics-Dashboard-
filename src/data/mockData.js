const DAY_MS = 86400000

/** Deterministic PRNG so the dashboard shows the same numbers on every reload. */
function mulberry32(seed) {
  let s = seed
  return function () {
    s |= 0
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const FIRST_NAMES = ['Ava', 'Liam', 'Maya', 'Noah', 'Zara', 'Kai', 'Priya', 'Leo', 'Nora', 'Ravi', 'Elena', 'Omar']
const LAST_NAMES = ['Sharma', 'Chen', 'Patel', 'Kim', 'Garcia', 'Müller', 'Singh', 'Nair', 'Park', 'Costa', 'Khan', 'Lopez']
const COMPANIES = ['Northwind', 'Brightframe', 'Loopline', 'Cedarworks', 'Vantage', 'Pixelhive', 'Solstice', 'Marble & Co', 'Driftway', 'Kettlebrook']
const PLANS = ['Starter', 'Pro', 'Enterprise']

function generateFullSeries(totalDays, seed) {
  const rand = mulberry32(seed)
  const series = []
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  let userBase = 3100

  for (let i = totalDays - 1; i >= 0; i--) {
    const date = new Date(today.getTime() - i * DAY_MS)
    const dayOfWeek = date.getDay()
    const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.76 : 1
    const trendProgress = (totalDays - i) / totalDays
    const growth = 1 + trendProgress * 1.7
    const noise = 0.86 + rand() * 0.28

    const revenue = Math.round(5200 * growth * weekendFactor * noise)
    const newUsers = Math.round(14 * growth * weekendFactor * (0.7 + rand() * 0.6))
    userBase += newUsers - Math.round(newUsers * 0.18 * rand())

    series.push({
      date: date.toISOString().slice(0, 10),
      revenue,
      users: Math.round(userBase),
      newUsers,
    })
  }
  return series
}

function generateTransactions(count, seed) {
  const rand = mulberry32(seed)
  const txns = []
  for (let i = 0; i < count; i++) {
    const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]
    const company = COMPANIES[Math.floor(rand() * COMPANIES.length)]
    const plan = PLANS[Math.floor(rand() * PLANS.length)]
    const base = plan === 'Starter' ? 29 : plan === 'Pro' ? 99 : 399
    const amount = Math.round(base * (0.92 + rand() * 0.24))
    const roll = rand()
    const status = roll < 0.8 ? 'paid' : roll < 0.93 ? 'pending' : 'failed'
    const daysAgo = Math.floor(rand() * 89)

    txns.push({
      id: `TXN-${2000 + i}`,
      customer: `${first} ${last}`,
      company,
      email: `${first.toLowerCase()}.${last.toLowerCase()}@${company.toLowerCase().replace(/[^a-z]/g, '')}.com`,
      plan,
      amount,
      status,
      daysAgo,
      date: new Date(Date.now() - daysAgo * DAY_MS).toISOString().slice(0, 10),
    })
  }
  return txns.sort((a, b) => a.daysAgo - b.daysAgo)
}

function derivePlanSplit(totalRevenue, seedOffset) {
  const rand = mulberry32(500 + seedOffset)
  const starter = 0.26 + rand() * 0.08
  const pro = 0.44 + rand() * 0.08
  const enterprise = 1 - starter - pro
  return [
    { name: 'Starter', value: Math.round(totalRevenue * starter) },
    { name: 'Pro', value: Math.round(totalRevenue * pro) },
    { name: 'Enterprise', value: Math.round(totalRevenue * enterprise) },
  ]
}

const FULL_SERIES = generateFullSeries(760, 42)
const ALL_TRANSACTIONS = generateTransactions(60, 7)

export function getDashboardData(rangeDays) {
  const current = FULL_SERIES.slice(FULL_SERIES.length - rangeDays)
  const previous = FULL_SERIES.slice(FULL_SERIES.length - rangeDays * 2, FULL_SERIES.length - rangeDays)

  const sum = (arr, key) => arr.reduce((s, d) => s + d[key], 0)
  const currentRevenue = sum(current, 'revenue')
  const previousRevenue = sum(previous, 'revenue') || currentRevenue

  const currentUsers = current[current.length - 1].users
  const previousUsers = previous[previous.length - 1]?.users ?? currentUsers

  const monthsInRange = rangeDays / 30
  const mrr = Math.round(currentRevenue / monthsInRange)
  const previousMrr = Math.round(previousRevenue / monthsInRange)

  const churnRand = mulberry32(900 + rangeDays)
  const churnRate = +(2.1 + churnRand() * 1.7).toFixed(2)
  const churnDelta = +(churnRand() * 1.1).toFixed(2)

  const pct = (curr, prev) => (prev ? ((curr - prev) / prev) * 100 : 0)

  return {
    series: current,
    totals: {
      revenue: currentRevenue,
      mrr,
      activeUsers: currentUsers,
      churnRate,
    },
    deltas: {
      revenue: pct(currentRevenue, previousRevenue),
      mrr: pct(mrr, previousMrr),
      activeUsers: pct(currentUsers, previousUsers),
      churnRate: -churnDelta,
    },
    sparklines: {
      revenue: current.slice(-14).map((d) => d.revenue),
      activeUsers: current.slice(-14).map((d) => d.users),
      churn: Array.from({ length: 10 }, () => +(churnRate + (churnRand() - 0.5) * 0.8).toFixed(2)),
    },
    planSplit: derivePlanSplit(currentRevenue, rangeDays),
    transactions: ALL_TRANSACTIONS.filter((t) => t.daysAgo <= rangeDays),
  }
}
