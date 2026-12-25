'use client'

import { ChevronRight, Info } from 'lucide-react'
import { languages, useT, type LangCode } from './i18n'
import { planById, type Quota } from './quota'
import { initials, type Session } from './onboarding'

type Props = {
  quota: Quota
  lang: LangCode
  session: Session
  onPlan: () => void
  onLanguage: () => void
  onNextDay: () => void
  onRestart: () => void
}

export function AccountView({ quota, lang, session, onPlan, onLanguage, onNextDay, onRestart }: Props) {
  const t = useT()
  const plan = planById[quota.plan]
  const language = languages.find((l) => l.code === lang)
  const isGuest = session.mode === 'guest'

  const rows: { label: string; value: string; onClick?: () => void }[] = [
    { label: t('plan'), value: `${plan.name} · ${plan.price}`, onClick: onPlan },
    { label: t('remainingToday'), value: plan.unlimited ? '∞' : String(quota.remaining) },
    { label: t('language'), value: `${language?.native} · ${lang.toUpperCase()}`, onClick: onLanguage },
    { label: t('session'), value: isGuest ? t('guestMode') : t('accountMode') },
  ]

  return (
    <div className="flex flex-col gap-6 px-4 pb-8 pt-6">
      <h1 className="text-2xl font-semibold">{t('navAccount')}</h1>

      <div className="glass flex items-center gap-3 rounded-2xl p-4">
        <span
          className={
            isGuest
              ? 'flex size-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-card text-sm font-medium text-muted-foreground'
              : 'flex size-11 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-primary-foreground'
          }
        >
          {session.mode === 'account' ? initials(session.name) : 'G'}
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold">
            {session.mode === 'account' ? session.name : t('guestMode')}
          </span>
          <span className="truncate text-xs text-muted-foreground">
            {session.mode === 'account' ? session.email || t('accountMode') : t('guestNoSave')}
          </span>
        </div>
      </div>

      {isGuest && (
        <div className="glass flex gap-3 rounded-2xl p-4">
          <Info className="mt-0.5 size-4 shrink-0 text-unverified" strokeWidth={1.75} aria-hidden="true" />
          <p className="text-[13px] leading-relaxed text-muted-foreground">{t('guestNotice')}</p>
        </div>
      )}

      <ul className="glass divide-y divide-hairline overflow-hidden rounded-2xl">
        {rows.map((r) => {
          const content = (
            <>
              <span className="text-foreground">{r.label}</span>
              <span className="flex items-center gap-1.5 tabular-nums text-muted-foreground">
                {r.value}
                {r.onClick && <ChevronRight className="size-4 text-subtle rtl:rotate-180" strokeWidth={1.5} aria-hidden="true" />}
              </span>
            </>
          )
          return (
            <li key={r.label}>
              {r.onClick ? (
                <button
                  type="button"
                  onClick={r.onClick}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-sm transition-colors hover:bg-glass"
                >
                  {content}
                </button>
              ) : (
                <div className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm">{content}</div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={onNextDay}
          className="flex h-11 items-center justify-center rounded-xl border border-hairline text-sm font-medium text-foreground transition-colors hover:bg-glass"
        >
          {t('simulateDay')}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="h-11 rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {isGuest ? t('createSignIn') : t('signOut')}
        </button>
      </div>
    </div>
  )
}
