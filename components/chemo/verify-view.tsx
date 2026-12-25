'use client'

import { useRef, useState } from 'react'
import { ClipboardPaste, Globe, Loader2, Lock, Paperclip, Upload, X } from 'lucide-react'
import type { Check } from './data'
import { CheckRow } from './check-row'
import { EmptyChecks, PrimaryButton } from './glass'
import { useT } from './i18n'

type Props = {
  recent: Check[]
  savesHistory: boolean
  blocked: boolean
  onRun: (input: string, fileName?: string) => Promise<void>
  onBlocked: () => void
  onSelect: (c: Check) => void
  onViewAll: () => void
}

export function VerifyView({ recent, savesHistory, blocked, onRun, onBlocked, onSelect, onViewAll }: Props) {
  const t = useT()
  const [value, setValue] = useState('')
  const [fileName, setFileName] = useState<string>()
  const [loading, setLoading] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const hasInput = value.trim().length > 0 || !!fileName
  const canRun = hasInput && !loading

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText()
      setValue(text || 'Apple to discontinue iPhone SE line in January 2027')
    } catch {
      setValue('Apple to discontinue iPhone SE line in January 2027')
    }
    textareaRef.current?.focus()
  }

  function handleScanUrl() {
    if (!/^https?:\/\//.test(value)) setValue('https://')
    requestAnimationFrame(() => {
      const el = textareaRef.current
      if (el) {
        el.focus()
        el.setSelectionRange(el.value.length, el.value.length)
      }
    })
  }

  async function handleRun() {
    if (blocked) return onBlocked()
    if (!canRun) return
    setLoading(true)
    await onRun(value.trim(), fileName)
    setLoading(false)
    setValue('')
    setFileName(undefined)
  }

  return (
    <div className="flex flex-col gap-8 px-4 pb-8 pt-6">
      <section aria-labelledby="verify-heading" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 id="verify-heading" className="text-2xl font-semibold text-balance">
            {t('verifyTitle')}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">{t('verifySub')}</p>
        </div>

        <div className="glass rounded-2xl">
          <label htmlFor="claim-input" className="sr-only">
            {t('placeholder')}
          </label>
          <textarea
            id="claim-input"
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                if (e.nativeEvent.isComposing || e.keyCode === 229) return
                e.preventDefault()
                handleRun()
              }
            }}
            disabled={loading}
            rows={4}
            placeholder={t('placeholder')}
            className="block w-full resize-none bg-transparent px-4 pt-4 text-[15px] leading-relaxed text-foreground placeholder:text-subtle focus:outline-none disabled:opacity-60"
          />

          {fileName && (
            <div className="mx-4 mb-2 flex items-center gap-2 rounded-lg border border-hairline px-2.5 py-1.5 text-xs text-muted-foreground">
              <Paperclip className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">{fileName}</span>
              <button
                type="button"
                onClick={() => setFileName(undefined)}
                aria-label="Remove file"
                className="text-subtle hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            </div>
          )}

          <div className="flex items-center gap-1 border-t border-hairline px-2 py-2">
            <GhostAction icon={ClipboardPaste} label={t('paste')} onClick={handlePaste} disabled={loading} />
            <GhostAction icon={Upload} label={t('upload')} onClick={() => fileRef.current?.click()} disabled={loading} />
            <GhostAction icon={Globe} label={t('scanUrl')} onClick={handleScanUrl} disabled={loading} />
            <input
              ref={fileRef}
              type="file"
              accept="image/*,video/*,audio/*"
              className="sr-only"
              tabIndex={-1}
              onChange={(e) => setFileName(e.target.files?.[0]?.name)}
            />
          </div>
        </div>

        <PrimaryButton onClick={handleRun} disabled={!blocked && !canRun}>
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span aria-live="polite">{t('verifying')}…</span>
            </>
          ) : blocked ? (
            <>
              <Lock className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {t('quotaTitle')}
            </>
          ) : (
            t('verify')
          )}
        </PrimaryButton>
      </section>

      <section aria-labelledby="recent-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 id="recent-heading" className="text-xs font-medium uppercase tracking-wider text-subtle">
            {t('recent')}
          </h2>
          {recent.length > 0 && (
            <button type="button" onClick={onViewAll} className="text-xs text-muted-foreground hover:text-foreground">
              {t('viewAll')}
            </button>
          )}
        </div>
        {recent.length > 0 ? (
          <ul className="glass divide-y divide-hairline overflow-hidden rounded-2xl">
            {recent.slice(0, 3).map((c) => (
              <CheckRow key={c.id} check={c} onSelect={onSelect} />
            ))}
          </ul>
        ) : (
          <EmptyChecks savesHistory={savesHistory} />
        )}
      </section>
    </div>
  )
}

function GhostAction({
  icon: Icon,
  label,
  onClick,
  disabled,
}: {
  icon: typeof Upload
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-glass hover:text-foreground disabled:opacity-40"
    >
      <Icon className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
      {label}
    </button>
  )
}
