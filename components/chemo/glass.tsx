'use client'

import { useEffect, type ReactNode } from 'react'
import { Inbox, ShieldCheck } from 'lucide-react'
import { useT } from './i18n'
import { cn } from '@/lib/utils'

export function Emblem({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  return (
    <span
      className={cn(
        'glass relative flex items-center justify-center shadow-[0_18px_40px_-16px_rgb(11_11_13/0.18),inset_0_1px_0_rgb(255_255_255/0.9)]',
        size === 'lg' ? 'size-20 rounded-3xl' : 'size-9 rounded-xl',
      )}
    >
      <ShieldCheck
        className={cn('text-foreground', size === 'lg' ? 'size-9' : 'size-4')}
        strokeWidth={1.25}
        aria-hidden="true"
      />
    </span>
  )
}

export function EmptyChecks({ savesHistory }: { savesHistory: boolean }) {
  const t = useT()
  return (
    <div className="glass flex flex-col items-center gap-3 rounded-2xl px-6 py-10 text-center">
      <span className="flex size-11 items-center justify-center rounded-full border border-hairline bg-card text-muted-foreground">
        <Inbox className="size-5" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-[15px] font-semibold">{t('noChecks')}</p>
        <p className="mx-auto max-w-[260px] text-[13px] leading-relaxed text-muted-foreground text-pretty">
          {savesHistory ? t('noChecksSub') : t('guestNoHistory')}
        </p>
      </div>
    </div>
  )
}

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        'flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-[opacity,transform] duration-[420ms] ease-spring hover:opacity-90 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40',
        className,
      )}
    >
      {children}
    </button>
  )
}

export function GlassSheet({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <div className={cn('absolute inset-0 z-40', !open && 'pointer-events-none')} inert={!open}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-foreground/15 backdrop-blur-[2px] transition-opacity duration-500 ease-spring',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={cn(
          'glass absolute inset-x-2 bottom-2 flex max-h-[86%] flex-col overflow-hidden rounded-[28px] bg-glass-strong transition-transform duration-[560ms] ease-spring',
          open ? 'translate-y-0' : 'translate-y-[110%]',
        )}
      >
        <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-9 shrink-0 rounded-full bg-hairline" />
        <div className="overflow-y-auto px-5 pb-6 pt-4">{children}</div>
      </div>
    </div>
  )
}
