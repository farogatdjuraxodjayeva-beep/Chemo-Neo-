import { ChevronRight, FileImage, Link2, Type } from 'lucide-react'
import type { Check } from './data'
import { StatusLabel } from './status'

const kindIcon = { Link: Link2, Headline: Type, Media: FileImage }

export function CheckRow({ check, onSelect }: { check: Check; onSelect: (c: Check) => void }) {
  const Icon = kindIcon[check.kind]
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(check)}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-secondary focus-visible:bg-secondary focus-visible:outline-none"
      >
        <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground">
          <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="truncate text-sm font-medium text-foreground">{check.title}</span>
          <span className="flex items-center gap-2 text-xs text-subtle">
            <StatusLabel verdict={check.verdict} />
            <span aria-hidden="true">·</span>
            <span>{check.kind}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{check.time}</span>
          </span>
        </span>
        <ChevronRight className="size-4 shrink-0 text-subtle" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </li>
  )
}
