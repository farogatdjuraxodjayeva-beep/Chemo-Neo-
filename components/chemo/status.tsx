'use client'

import { cn } from '@/lib/utils'
import { verdictMeta, type Verdict } from './data'
import { useT, type DictKey } from './i18n'

export const verdictKey: Record<Verdict, DictKey> = {
  verified: 'vVerified',
  false: 'vFalse',
  unverified: 'vUnverified',
}

export function StatusDot({ verdict, className }: { verdict: Verdict; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-1.5 shrink-0 rounded-full', verdictMeta[verdict].colorClass, className)}
    />
  )
}

export function StatusLabel({ verdict, className }: { verdict: Verdict; className?: string }) {
  const t = useT()
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-xs text-muted-foreground', className)}>
      <StatusDot verdict={verdict} />
      {t(verdictKey[verdict])}
    </span>
  )
}
