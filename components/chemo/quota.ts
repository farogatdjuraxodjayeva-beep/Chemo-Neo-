export type PlanId = 'free' | 'plus' | 'pro' | 'vip'

export type Plan = {
  id: PlanId
  name: string
  price: string
  day1: number
  daily: number
  unlimited?: boolean
  rank: number
}

export const plans: Plan[] = [
  { id: 'free', name: 'Free', price: '$0', day1: 3, daily: 3, rank: 0 },
  { id: 'plus', name: 'Plus', price: '$4.99', day1: 10, daily: 5, rank: 1 },
  { id: 'pro', name: 'Pro', price: '$12.99', day1: 30, daily: 10, rank: 2 },
  { id: 'vip', name: 'VIP', price: '$29.99', day1: 0, daily: 0, unlimited: true, rank: 3 },
]

export const planById = Object.fromEntries(plans.map((p) => [p.id, p])) as Record<PlanId, Plan>

export type Quota = { plan: PlanId; remaining: number; day: number }

export function startQuota(plan: PlanId): Quota {
  return { plan, remaining: planById[plan].day1, day: 1 }
}

export function canVerify(q: Quota) {
  return planById[q.plan].unlimited || q.remaining > 0
}

export function consume(q: Quota): Quota {
  return planById[q.plan].unlimited ? q : { ...q, remaining: Math.max(0, q.remaining - 1) }
}

/** Free resets to its daily allotment; paid tiers add their daily unlock on top of what remains. */
export function advanceDay(q: Quota): Quota {
  const p = planById[q.plan]
  if (p.unlimited) return { ...q, day: q.day + 1 }
  const remaining = p.id === 'free' ? p.daily : q.remaining + p.daily
  return { ...q, remaining, day: q.day + 1 }
}

export function msUntilMidnight(now = new Date()) {
  const next = new Date(now)
  next.setHours(24, 0, 0, 0)
  return next.getTime() - now.getTime()
}

export function formatCountdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return `${h}:${m}:${sec}`
}
