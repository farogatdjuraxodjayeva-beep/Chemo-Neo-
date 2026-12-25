'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check as CheckIcon, Share } from 'lucide-react'
import { useT } from './i18n'
import { verdictKey } from './status'
import { ResultGuidance } from './result-guidance'
import { verdictMeta, type Check, type Source } from './data'
import { StatusDot } from './status'
import { cn } from '@/lib/utils'

const stanceDot: Record<Source['stance'], string> = {
  Corroborates: 'bg-verified',
  Contradicts: 'bg-false',
  Inconclusive: 'bg-unverified',
}

export function ResultView({ check, onBack, onNew }: { check: Check; onBack: () => void; onNew: () => void }) {
  const [shared, setShared] = useState(false)
  const meta = verdictMeta[check.verdict]
  const t = useT()

  async function handleShare() {
    const text = `Chemo-Neo report ${check.id}: ${meta.label} (${check.confidence}% confidence) — ${check.title}`
    try {
      if (navigator.share) await navigator.share({ title: 'Chemo-Neo report', text })
      else await navigator.clipboard.writeText(text)
      setShared(true)
      setTimeout(() => setShared(false), 2000)
    } catch {
      /* user dismissed share sheet */
    }
  }

  return (
    <div className="flex flex-col gap-6 px-4 pb-8 pt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="-ml-2 flex h-8 items-center gap-1.5 rounded-md px-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={1.5} aria-hidden="true" />
          {t('back')}
        </button>
        <span className="font-mono text-[11px] tabular-nums text-subtle">{check.id}</span>
      </div>

      <section aria-labelledby="verdict-heading" className="flex flex-col gap-5 glass rounded-2xl p-5">
        <div className="flex flex-col gap-2">
          <span className="text-xs text-subtle">
            {check.kind} · {check.origin}
          </span>
          <p className="text-[15px] font-medium leading-snug text-foreground text-pretty">{check.title}</p>
        </div>

        <div className="flex items-end justify-between border-t border-border pt-5">
          <div className="flex flex-col gap-2">
            <h1 id="verdict-heading" className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <StatusDot verdict={check.verdict} />
              {t(verdictKey[check.verdict])}
            </h1>
            <span className="text-xs text-subtle">{t('confidence')}</span>
          </div>
          <span className="text-5xl font-semibold tabular-nums tracking-[-0.04em] text-foreground">
            {check.confidence}
            <span className="text-2xl text-subtle">%</span>
          </span>
        </div>
      </section>

      <section aria-labelledby="summary-heading" className="flex flex-col gap-2">
        <h2 id="summary-heading" className="text-xs font-medium uppercase tracking-wider text-subtle">
          {t('summary')}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{check.summary}</p>
      </section>

      <section aria-labelledby="prob-heading" className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
        <div className="flex items-baseline justify-between">
          <h2 id="prob-heading" className="text-sm font-medium text-foreground">
            {check.manipulationLabel}
          </h2>
          <span className="text-sm font-medium tabular-nums text-foreground">{check.manipulation}%</span>
        </div>
        <div
          role="meter"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={check.manipulation}
          aria-label={check.manipulationLabel}
          className="h-1 w-full overflow-hidden rounded-full bg-secondary"
        >
          <div className="h-full rounded-full bg-foreground" style={{ width: `${check.manipulation}%` }} />
        </div>
        <div className="flex justify-between text-[11px] tabular-nums text-subtle">
          <span>0 · Authentic</span>
          <span>100 · Manipulated</span>
        </div>
      </section>

      <section aria-labelledby="sources-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 id="sources-heading" className="text-xs font-medium uppercase tracking-wider text-subtle">
            {t('sources')}
          </h2>
          <span className="text-xs tabular-nums text-subtle">{check.sources.length}</span>
        </div>
        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {check.sources.map((s) => (
            <li key={s.name} className="flex items-center gap-3 px-4 py-3">
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-sm text-foreground">{s.name}</span>
                <span className="truncate text-xs text-subtle">
                  {s.domain} · <span className="tabular-nums">{s.date}</span>
                </span>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                <span aria-hidden="true" className={cn('size-1.5 rounded-full', stanceDot[s.stance])} />
                {s.stance}
              </span>
              <ArrowUpRight className="size-3.5 shrink-0 text-subtle" strokeWidth={1.5} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      <ResultGuidance kind={check.kind} />

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={handleShare}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {shared ? (
            <CheckIcon className="size-4" aria-hidden="true" />
          ) : (
            <Share className="size-4" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span aria-live="polite">{shared ? t('copied') : t('share')}</span>
        </button>
        <button
          type="button"
          onClick={onNew}
          className="flex h-12 w-full items-center justify-center rounded-xl border border-hairline text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          {t('newCheck')}
        </button>
      </div>
    </div>
  )
}
