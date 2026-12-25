'use client'

import { useEffect, useState } from 'react'
import { Clock } from 'lucide-react'
import { GlassSheet, PrimaryButton } from './glass'
import { PlanCards } from './plan-cards'
import { useT } from './i18n'
import { formatCountdown, msUntilMidnight, planById, plans, type PlanId } from './quota'

function Countdown() {
  const [ms, setMs] = useState(msUntilMidnight)
  useEffect(() => {
    const id = setInterval(() => setMs(msUntilMidnight()), 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="font-mono text-sm tabular-nums text-foreground">{formatCountdown(ms)}</span>
}

export function UpgradeSheet({
  open,
  current,
  exhausted,
  onClose,
  onSelect,
}: {
  open: boolean
  current: PlanId
  exhausted: boolean
  onClose: () => void
  onSelect: (p: PlanId) => void
}) {
  const t = useT()
  const currentRank = planById[current].rank
  const nextUp = plans.find((p) => p.rank === currentRank + 1)?.id ?? current
  const [choice, setChoice] = useState<PlanId>(nextUp)

  useEffect(() => {
    if (open) setChoice(exhausted ? nextUp : current)
  }, [open, exhausted, nextUp, current])

  return (
    <GlassSheet open={open} onClose={onClose} labelledBy="upgrade-title">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 id="upgrade-title" className="text-xl font-semibold">
            {exhausted ? t('quotaTitle') : t('switchPlan')}
          </h2>
          {exhausted && <p className="text-sm leading-relaxed text-muted-foreground">{t('quotaSub')}</p>}
        </div>

        {exhausted && current === 'free' && (
          <div className="glass flex items-center justify-between rounded-2xl px-4 py-3">
            <span className="flex items-center gap-2 text-[13px] text-muted-foreground">
              <Clock className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {t('resetsIn')}
            </span>
            {open && <Countdown />}
          </div>
        )}

        <PlanCards
          value={choice}
          onChange={setChoice}
          current={current}
          minRank={exhausted ? currentRank + 1 : 0}
        />

        <div className="flex flex-col gap-2">
          <PrimaryButton onClick={() => onSelect(choice)} disabled={choice === current}>
            {t('switchPlan')} · {planById[choice].name}
          </PrimaryButton>
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {t('notNow')}
          </button>
        </div>
      </div>
    </GlassSheet>
  )
}
