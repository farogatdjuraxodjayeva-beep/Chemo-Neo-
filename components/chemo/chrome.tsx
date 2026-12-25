'use client'

import { History, ShieldCheck, User } from 'lucide-react'
import { useT, type DictKey } from './i18n'
import { planById, type Quota } from './quota'
import { initials } from './onboarding'
import { cn } from '@/lib/utils'

export type Tab = 'verify' | 'history' | 'account'

export function TopBar({
  quota,
  userName,
  onPlan,
  onProfile,
}: {
  quota: Quota
  userName: string | null
  onPlan: () => void
  onProfile: () => void
}) {
  const t = useT()
  const plan = planById[quota.plan]
  const empty = !plan.unlimited && quota.remaining === 0
  const display = userName ?? t('guestMode')
  return (
    <header className="glass sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 rounded-none border-x-0 border-t-0 px-4 shadow-none">
      <button
        type="button"
        onClick={onProfile}
        className="press -ms-1 flex min-w-0 items-center gap-2.5 rounded-full py-1 pe-2 ps-1 hover:bg-secondary"
      >
        <span
          aria-hidden="true"
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold',
            userName ? 'bg-foreground text-primary-foreground' : 'border border-hairline bg-card text-muted-foreground',
          )}
        >
          {userName ? initials(userName) : <User className="size-4" strokeWidth={1.5} />}
        </span>
        <span className="flex min-w-0 flex-col items-start leading-tight">
          <span className="max-w-[150px] truncate text-sm font-semibold tracking-[-0.01em]">{display}</span>
          <span className="flex items-center gap-1 text-[11px] text-subtle">
            <ShieldCheck className="size-3" strokeWidth={1.5} aria-hidden="true" />
            Chemo-Neo
          </span>
        </span>
      </button>
      <button
        type="button"
        onClick={onPlan}
        aria-label={`${t('plan')}: ${plan.name}. ${t('remainingToday')}: ${plan.unlimited ? '∞' : quota.remaining}`}
        className="press flex h-8 shrink-0 items-center gap-2 rounded-full border border-hairline bg-card ps-2.5 pe-3 text-xs font-medium hover:bg-secondary"
      >
        <span className="uppercase tracking-wider text-foreground">{plan.name}</span>
        <span aria-hidden="true" className="h-3 w-px bg-hairline" />
        <span className={cn('flex items-center gap-1.5 tabular-nums', empty ? 'text-false' : 'text-muted-foreground')}>
          {empty && <span aria-hidden="true" className="size-1.5 rounded-full bg-false" />}
          {plan.unlimited ? '∞' : t('left', { n: quota.remaining })}
        </span>
      </button>
    </header>
  )
}

const items: { id: Tab; label: DictKey; icon: typeof ShieldCheck }[] = [
  { id: 'verify', label: 'navVerify', icon: ShieldCheck },
  { id: 'history', label: 'navHistory', icon: History },
  { id: 'account', label: 'navAccount', icon: User },
]

export function BottomNav({ active, onChange }: { active: Tab; onChange: (t: Tab) => void }) {
  const t = useT()
  return (
    <nav
      aria-label="Primary"
      className="glass sticky bottom-0 z-20 shrink-0 rounded-none border-x-0 border-b-0 pb-[env(safe-area-inset-bottom)] shadow-none"
    >
      <ul className="grid grid-cols-3">
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors duration-300',
                  isActive ? 'text-foreground' : 'text-subtle hover:text-muted-foreground',
                )}
              >
                <Icon className="size-5" strokeWidth={isActive ? 1.75 : 1.5} aria-hidden="true" />
                {t(label)}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
