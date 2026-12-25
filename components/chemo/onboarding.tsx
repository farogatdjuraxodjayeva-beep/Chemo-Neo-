'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, Check, Info, UserRound } from 'lucide-react'
import { Emblem, PrimaryButton } from './glass'
import { LanguageList } from './language-list'
import { PlanCards } from './plan-cards'
import { useT, type LangCode } from './i18n'
import type { PlanId } from './quota'
import { cn } from '@/lib/utils'

export type Session = { mode: 'account'; name: string; email: string } | { mode: 'guest' }

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? '?').slice(0, 2)).toUpperCase()
}

function StepFrame({
  step,
  onBack,
  title,
  sub,
  children,
  footer,
}: {
  step: number
  onBack: () => void
  title: string
  sub: string
  children: ReactNode
  footer: ReactNode
}) {
  const t = useT()
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center justify-between px-3">
        <button
          type="button"
          onClick={onBack}
          aria-label={t('back')}
          className="press flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-glass hover:text-foreground"
        >
          <ArrowLeft className="size-5 rtl:rotate-180" strokeWidth={1.5} />
        </button>
        <div className="flex gap-1.5" aria-label={`Step ${step} of 3`}>
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              aria-hidden="true"
              className={cn(
                'h-1 rounded-full transition-all duration-500 ease-spring',
                i === step ? 'w-6 bg-foreground' : i < step ? 'w-1.5 bg-foreground/50' : 'w-1.5 bg-hairline',
              )}
            />
          ))}
        </div>
        <span className="size-9" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-5 pb-4 pt-2">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[28px] font-semibold leading-tight text-balance">{title}</h1>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{sub}</p>
        </div>
        {children}
      </div>
      <div className="shrink-0 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3">{footer}</div>
    </div>
  )
}

export function SplashScreen({ onStart }: { onStart: () => void }) {
  const t = useT()
  return (
    <div className="flex h-full flex-col items-center justify-between px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-24">
      <div className="flex flex-col items-center gap-7 text-center">
        <div className="animate-rise">
          <Emblem />
        </div>
        <div className="flex animate-rise flex-col gap-2 [animation-delay:120ms]">
          <h1 className="text-[34px] font-semibold leading-none tracking-[-0.03em]">Chemo-Neo</h1>
          <p className="mx-auto max-w-[260px] text-sm leading-relaxed text-muted-foreground text-pretty">
            {t('splashTagline')}
          </p>
        </div>
      </div>
      <div className="flex w-full animate-rise flex-col items-center gap-4 [animation-delay:240ms]">
        <PrimaryButton onClick={onStart}>{t('start')}</PrimaryButton>
        <span className="text-[11px] tabular-nums tracking-wider text-subtle">v4.2 · SOC 2 Type II</span>
      </div>
    </div>
  )
}

export function LanguageScreen({
  lang,
  onChange,
  onBack,
  onNext,
}: {
  lang: LangCode
  onChange: (l: LangCode) => void
  onBack: () => void
  onNext: () => void
}) {
  const t = useT()
  return (
    <StepFrame
      step={1}
      onBack={onBack}
      title={t('langTitle')}
      sub={t('langSub')}
      footer={<PrimaryButton onClick={onNext}>{t('continue')}</PrimaryButton>}
    >
      <LanguageList value={lang} onChange={onChange} />
    </StepFrame>
  )
}

export function AccountScreen({
  session,
  onChange,
  onBack,
  onNext,
}: {
  session: Session | null
  onChange: (s: Session | null) => void
  onBack: () => void
  onNext: () => void
}) {
  const t = useT()
  const [name, setName] = useState(session?.mode === 'account' ? session.name : '')
  const [email, setEmail] = useState(session?.mode === 'account' ? session.email : '')
  const [error, setError] = useState(false)
  const signedIn = session?.mode === 'account'
  const isGuest = session?.mode === 'guest'

  function submit(e: FormEvent) {
    e.preventDefault()
    const trimmed = name.trim().replace(/\s+/g, ' ').slice(0, 60)
    if (trimmed.length < 2) {
      setError(true)
      return
    }
    setError(false)
    onChange({ mode: 'account', name: trimmed, email: email.trim().slice(0, 120) })
  }

  const field =
    'h-11 w-full rounded-xl border border-hairline bg-card px-3.5 text-[15px] text-foreground placeholder:text-subtle transition-[border-color,box-shadow] duration-300 ease-spring focus:border-foreground/40 focus:outline-none focus:ring-4 focus:ring-foreground/5 disabled:opacity-60'

  return (
    <StepFrame
      step={2}
      onBack={onBack}
      title={t('accTitle')}
      sub={t('accSub')}
      footer={
        <PrimaryButton onClick={onNext} disabled={!session}>
          {t('next')}
        </PrimaryButton>
      }
    >
      <form
        onSubmit={submit}
        noValidate
        aria-labelledby="profile-title"
        className={cn(
          'glass flex flex-col gap-4 rounded-2xl p-4 transition-[border-color,opacity] duration-500 ease-spring',
          signedIn && 'border-foreground/30',
          isGuest && 'opacity-60',
        )}
      >
        <div className="flex flex-col gap-0.5">
          <h2 id="profile-title" className="text-[15px] font-semibold">
            {t('profileTitle')}
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">{t('profileSub')}</p>
        </div>

        {signedIn ? (
          <div className="flex animate-rise items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-primary-foreground">
              {initials(session.name)}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-1.5 text-sm font-medium">
                <Check className="size-3.5 text-verified" strokeWidth={2} aria-hidden="true" />
                <span className="truncate">{t('signedInAs', { name: session.name })}</span>
              </span>
              {session.email && <span className="truncate text-xs text-muted-foreground">{session.email}</span>}
            </span>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="press h-8 rounded-lg px-2.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              {t('edit')}
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="acc-name" className="text-xs font-medium text-muted-foreground">
                {t('nameLabel')} <span aria-hidden="true">*</span>
              </label>
              <input
                id="acc-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (error) setError(false)
                }}
                onFocus={() => isGuest && onChange(null)}
                required
                maxLength={60}
                autoComplete="name"
                placeholder={t('namePlaceholder')}
                aria-invalid={error}
                aria-describedby={error ? 'acc-name-error' : undefined}
                className={cn(field, error && 'border-false/60')}
              />
              {error && (
                <p id="acc-name-error" role="alert" className="text-xs text-false">
                  {t('nameRequired')}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="acc-email" className="text-xs font-medium text-muted-foreground">
                {t('emailLabel')}
              </label>
              <input
                id="acc-email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => isGuest && onChange(null)}
                maxLength={120}
                autoComplete="email"
                inputMode="email"
                placeholder={t('emailPlaceholder')}
                className={field}
              />
            </div>
            <button
              type="submit"
              className="press h-11 rounded-xl border border-foreground/15 bg-card text-sm font-semibold text-foreground hover:bg-secondary"
            >
              {t('createSignIn')}
            </button>
          </>
        )}
      </form>

      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-hairline" />
        <span className="text-[11px] uppercase tracking-wider text-subtle">or</span>
        <span className="h-px flex-1 bg-hairline" />
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          aria-pressed={isGuest}
          onClick={() => onChange(isGuest ? null : { mode: 'guest' })}
          className={cn(
            'glass press flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-start',
            isGuest ? 'border-foreground/40 bg-glass-strong' : 'hover:bg-glass-strong',
          )}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-hairline text-foreground">
            <UserRound className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[15px] font-medium text-foreground">{t('guest')}</span>
            <span className="text-xs text-muted-foreground">{t('guestNoSave')}</span>
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'size-5 shrink-0 rounded-full border transition-[border-width,border-color] duration-300 ease-spring',
              isGuest ? 'border-[6px] border-foreground' : 'border-ring',
            )}
          />
        </button>

        <div
          aria-live="polite"
          className={cn(
            'grid transition-[grid-template-rows,opacity] duration-500 ease-spring',
            isGuest ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="overflow-hidden">
            {isGuest && (
              <div className="flex gap-3 rounded-2xl border border-unverified/30 bg-unverified/5 p-4">
                <Info className="mt-0.5 size-4 shrink-0 text-unverified" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-[13px] leading-relaxed text-foreground/80">{t('guestNotice')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </StepFrame>
  )
}

export function PlanScreen({
  initial,
  onBack,
  onNext,
}: {
  initial: PlanId
  onBack: () => void
  onNext: (p: PlanId) => void
}) {
  const t = useT()
  const [plan, setPlan] = useState<PlanId>(initial)
  return (
    <StepFrame
      step={3}
      onBack={onBack}
      title={t('planTitle')}
      sub={t('planSub')}
      footer={<PrimaryButton onClick={() => onNext(plan)}>{t('next')}</PrimaryButton>}
    >
      <PlanCards value={plan} onChange={setPlan} />
    </StepFrame>
  )
}
