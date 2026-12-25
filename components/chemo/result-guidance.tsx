'use client'

import { FileSearch, Globe, ImageIcon, TriangleAlert } from 'lucide-react'
import type { CheckKind } from './data'
import { useT, type DictKey } from './i18n'

const stepsByKind: Record<CheckKind, { key: DictKey; icon: typeof Globe }[]> = {
  Link: [
    { key: 'stepDomain', icon: Globe },
    { key: 'stepSources', icon: FileSearch },
  ],
  Headline: [
    { key: 'stepSources', icon: FileSearch },
    { key: 'stepDomain', icon: Globe },
  ],
  Media: [
    { key: 'stepReverse', icon: ImageIcon },
    { key: 'stepSources', icon: FileSearch },
  ],
}

export function ResultGuidance({ kind }: { kind: CheckKind }) {
  const t = useT()
  return (
    <section aria-labelledby="guidance-heading" className="glass flex flex-col overflow-hidden rounded-2xl">
      <div role="note" className="flex gap-3 border-b border-hairline bg-glass px-4 py-3.5">
        <TriangleAlert className="mt-0.5 size-4 shrink-0 text-unverified" strokeWidth={1.75} aria-hidden="true" />
        <p className="text-[13px] font-medium leading-relaxed text-foreground text-pretty">{t('disclaimer')}</p>
      </div>
      <div className="flex flex-col gap-3 px-4 py-4">
        <h2 id="guidance-heading" className="text-xs font-medium uppercase tracking-wider text-subtle">
          {t('nextSteps')}
        </h2>
        <ol className="flex flex-col gap-3">
          {stepsByKind[kind].map(({ key, icon: Icon }) => (
            <li key={key} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-hairline text-muted-foreground">
                <Icon className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="pt-1 text-[13px] leading-relaxed text-muted-foreground">{t(key)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
