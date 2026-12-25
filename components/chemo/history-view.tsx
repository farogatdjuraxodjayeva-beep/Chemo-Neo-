'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import type { Check, Verdict } from './data'
import { CheckRow } from './check-row'
import { StatusDot } from './status'
import { EmptyChecks } from './glass'
import { cn } from '@/lib/utils'
import { useT, type DictKey } from './i18n'

type Filter = 'all' | Verdict
const filters: { id: Filter; label: DictKey }[] = [
  { id: 'all', label: 'all' },
  { id: 'false', label: 'vFalse' },
  { id: 'verified', label: 'vVerified' },
  { id: 'unverified', label: 'vUnverified' },
]
const groupKey: Record<Check['dateGroup'], DictKey> = { Today: 'today', Yesterday: 'yesterday', Earlier: 'earlier' }

export function HistoryView({
  checks,
  savesHistory,
  onSelect,
}: {
  checks: Check[]
  savesHistory: boolean
  onSelect: (c: Check) => void
}) {
  const t = useT()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return checks.filter(
      (c) =>
        (filter === 'all' || c.verdict === filter) &&
        (!q || c.title.toLowerCase().includes(q) || c.origin.toLowerCase().includes(q)),
    )
  }, [checks, query, filter])

  const groups = (['Today', 'Yesterday', 'Earlier'] as const)
    .map((g) => ({ name: g, items: filtered.filter((c) => c.dateGroup === g) }))
    .filter((g) => g.items.length > 0)

  return (
    <div className="flex flex-col gap-5 px-4 pb-8 pt-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-semibold">{t('navHistory')}</h1>
        <span className="text-xs tabular-nums text-subtle">{checks.length} {t('checks')}</span>
      </div>

      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <label htmlFor="history-search" className="sr-only">
          {t('searchHistory')}
        </label>
        <input
          id="history-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('searchHistory')}
          className="h-11 w-full glass rounded-xl pl-9 pr-3 text-sm text-foreground placeholder:text-subtle focus:border-ring focus:outline-none"
        />
      </div>

      <div role="group" aria-label="Filter by verdict" className="-mx-4 flex gap-2 overflow-x-auto px-4">
        {filters.map((f) => {
          const active = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                'flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors',
                active
                  ? 'border-foreground bg-foreground text-primary-foreground'
                  : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {f.id !== 'all' && <StatusDot verdict={f.id} />}
              {t(f.label)}
            </button>
          )
        })}
      </div>

      {checks.length === 0 ? (
        <EmptyChecks savesHistory={savesHistory} />
      ) : groups.length === 0 ? (
        <p className="glass rounded-2xl px-4 py-10 text-center text-sm text-muted-foreground">
          {t('noMatch')}
        </p>
      ) : (
        groups.map((g) => (
          <section key={g.name} aria-label={t(groupKey[g.name])} className="flex flex-col gap-2">
            <h2 className="text-xs font-medium uppercase tracking-wider text-subtle">{t(groupKey[g.name])}</h2>
            <ul className="glass divide-y divide-hairline overflow-hidden rounded-2xl">
              {g.items.map((c) => (
                <CheckRow key={c.id} check={c} onSelect={onSelect} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}
