'use client'

import { Check } from 'lucide-react'
import { plans, type PlanId } from './quota'
import { useT } from './i18n'
import { cn } from '@/lib/utils'

export function PlanCards({
  value,
  onChange,
  current,
  minRank = 0,
}: {
  value: PlanId
  onChange: (id: PlanId) => void
  current?: PlanId
  minRank?: number
}) {
  const t = useT()
  return (
    <div role="radiogroup" aria-label={t('planTitle')} className="flex flex-col gap-2.5">
      {plans
        .filter((p) => p.rank >= minRank)
        .map((p) => {
          const selected = value === p.id
          return (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(p.id)}
              className={cn(
                'glass flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-[background-color,border-color,transform] duration-300 ease-spring active:scale-[0.99]',
                selected ? 'border-foreground/60 bg-glass-strong' : 'hover:bg-glass-strong',
              )}
            >
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex items-center gap-2">
                  <span className="text-[15px] font-semibold tracking-[-0.01em]">{p.name}</span>
                  {current === p.id && (
                    <span className="rounded-full border border-hairline px-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      {t('current')}
                    </span>
                  )}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {p.unlimited ? (
                    t('unlimited')
                  ) : (
                    <>
                      <span className="tabular-nums text-foreground">
                        {t('day1')} · {p.day1} {t('checks')}
                      </span>
                      <span aria-hidden="true"> · </span>
                      {p.id === 'free' ? t('thenReset') : t('thenPlus', { n: p.daily })}
                    </>
                  )}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="text-sm font-medium tabular-nums text-foreground">
                  {p.price}
                  {p.id !== 'free' && <span className="text-xs text-subtle">/mo</span>}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex size-5 items-center justify-center rounded-full border transition-colors duration-300',
                    selected ? 'border-foreground bg-foreground text-primary-foreground' : 'border-hairline',
                  )}
                >
                  {selected && <Check className="size-3" strokeWidth={2.5} />}
                </span>
              </span>
            </button>
          )
        })}
    </div>
  )
}
