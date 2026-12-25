'use client'

import { useMemo, useState } from 'react'
import { Check, Search } from 'lucide-react'
import { languages, useT, type LangCode } from './i18n'
import { cn } from '@/lib/utils'

export function LanguageList({ value, onChange }: { value: LangCode; onChange: (l: LangCode) => void }) {
  const t = useT()
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return languages.filter(
      (l) => !s || l.name.toLowerCase().includes(s) || l.native.toLowerCase().includes(s) || l.code.includes(s),
    )
  }, [q])

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-subtle"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <label htmlFor="lang-search" className="sr-only">
          {t('langSearch')}
        </label>
        <input
          id="lang-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('langSearch')}
          className="glass h-11 w-full rounded-xl ps-9 pe-3 text-sm text-foreground placeholder:text-subtle focus:border-foreground/40 focus:outline-none"
        />
      </div>
      <ul role="listbox" aria-label={t('langTitle')} className="glass divide-y divide-hairline overflow-hidden rounded-2xl">
        {list.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted-foreground">{t('noLang')}</li>}
        {list.map((l) => {
          const selected = value === l.code
          return (
            <li key={l.code} role="option" aria-selected={selected}>
              <button
                type="button"
                onClick={() => onChange(l.code)}
                className={cn(
                  'flex w-full items-center gap-3 px-4 py-3 text-start transition-colors duration-300 ease-spring',
                  selected ? 'bg-glass-strong' : 'hover:bg-glass',
                )}
              >
                <span className="flex min-w-0 flex-1 flex-col">
                  <span lang={l.code} dir={l.rtl ? 'rtl' : undefined} className="text-sm font-medium text-foreground">
                    {l.native}
                  </span>
                  <span className="text-xs text-subtle">{l.name}</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">{l.code}</span>
                <span className="flex size-4 items-center justify-center">
                  {selected && <Check className="size-4 text-foreground" strokeWidth={2} aria-hidden="true" />}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
