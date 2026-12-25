'use client'

import { useCallback, useRef, useState } from 'react'
import { BottomNav, TopBar, type Tab } from './chrome'
import { buildResultFromInput, type Check } from './data'
import { VerifyView } from './verify-view'
import { ResultView } from './result-view'
import { HistoryView } from './history-view'
import { AccountView } from './account-view'
import { AccountScreen, LanguageScreen, PlanScreen, SplashScreen, type Session } from './onboarding'
import { UpgradeSheet } from './upgrade-sheet'
import { GlassSheet } from './glass'
import { LanguageList } from './language-list'
import { I18nProvider, languages, type LangCode } from './i18n'
import { advanceDay, canVerify, consume, startQuota, type PlanId, type Quota } from './quota'

type Stage = 'splash' | 'language' | 'account' | 'plan' | 'app'
const order: Stage[] = ['splash', 'language', 'account', 'plan', 'app']

export function AppShell() {
  const [stage, setStage] = useState<Stage>('splash')
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd')
  const [lang, setLang] = useState<LangCode>('en')
  const [session, setSession] = useState<Session | null>(null)
  const [quota, setQuota] = useState<Quota>(() => startQuota('free'))

  const [tab, setTab] = useState<Tab>('verify')
  const [result, setResult] = useState<Check | null>(null)
  const [history, setHistory] = useState<Check[]>([])
  const savesHistory = session?.mode === 'account'
  const [sheet, setSheet] = useState<'none' | 'upgrade' | 'plan' | 'language'>('none')
  const scrollRef = useRef<HTMLElement>(null)

  const rtl = languages.find((l) => l.code === lang)?.rtl

  function goStage(next: Stage) {
    setDir(order.indexOf(next) >= order.indexOf(stage) ? 'fwd' : 'back')
    setStage(next)
  }

  function finishOnboarding(plan: PlanId) {
    setQuota(startQuota(plan))
    if (!savesHistory) setHistory([])
    setTab('verify')
    setResult(null)
    goStage('app')
  }

  function go(next: Tab) {
    setResult(null)
    setTab(next)
    scrollRef.current?.scrollTo({ top: 0 })
  }

  function openResult(c: Check) {
    setResult(c)
    scrollRef.current?.scrollTo({ top: 0 })
  }

  async function runCheck(input: string, fileName?: string) {
    if (!canVerify(quota)) {
      setSheet('upgrade')
      return
    }
    setQuota(consume)
    await new Promise((r) => setTimeout(r, 2300))
    const c = buildResultFromInput(input, fileName)
    if (savesHistory) setHistory((h) => [c, ...h])
    openResult(c)
  }

  function switchPlan(plan: PlanId) {
    setQuota(startQuota(plan))
    setSheet('none')
  }

  const closeSheet = useCallback(() => setSheet('none'), [])
  const blocked = !canVerify(quota)

  return (
    <I18nProvider value={lang}>
      <div className="flex min-h-dvh justify-center bg-background md:items-center">
        <div
          lang={lang}
          dir={rtl ? 'rtl' : 'ltr'}
          className="depth relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden md:my-6 md:h-[min(932px,calc(100dvh-3rem))] md:rounded-[36px] md:border md:border-hairline"
        >
          {stage === 'app' ? (
            <div className={dir === 'fwd' ? 'flex h-full animate-screen-in flex-col' : 'flex h-full animate-screen-back flex-col'}>
              <TopBar
                quota={quota}
                userName={session?.mode === 'account' ? session.name : null}
                onPlan={() => setSheet(blocked ? 'upgrade' : 'plan')}
                onProfile={() => go('account')}
              />
              <main ref={scrollRef} className="flex-1 overflow-y-auto">
                <div key={result ? result.id : tab} className="animate-rise">
                  {result ? (
                    <ResultView check={result} onBack={() => setResult(null)} onNew={() => go('verify')} />
                  ) : tab === 'verify' ? (
                    <VerifyView
                      recent={history}
                      savesHistory={savesHistory}
                      blocked={blocked}
                      onRun={runCheck}
                      onBlocked={() => setSheet('upgrade')}
                      onSelect={openResult}
                      onViewAll={() => go('history')}
                    />
                  ) : tab === 'history' ? (
                    <HistoryView checks={history} savesHistory={savesHistory} onSelect={openResult} />
                  ) : (
                    <AccountView
                      quota={quota}
                      lang={lang}
                      session={session ?? { mode: 'guest' }}
                      onPlan={() => setSheet('plan')}
                      onLanguage={() => setSheet('language')}
                      onNextDay={() => setQuota(advanceDay)}
                      onRestart={() => {
                        setSession(null)
                        setHistory([])
                        setResult(null)
                        goStage('account')
                      }}
                    />
                  )}
                </div>
              </main>
              <BottomNav active={tab} onChange={go} />
            </div>
          ) : (
            <div key={stage} className={dir === 'fwd' ? 'h-full animate-screen-in' : 'h-full animate-screen-back'}>
              {stage === 'splash' && <SplashScreen onStart={() => goStage('language')} />}
              {stage === 'language' && (
                <LanguageScreen
                  lang={lang}
                  onChange={setLang}
                  onBack={() => goStage('splash')}
                  onNext={() => goStage('account')}
                />
              )}
              {stage === 'account' && (
                <AccountScreen
                  session={session}
                  onChange={setSession}
                  onBack={() => goStage('language')}
                  onNext={() => goStage('plan')}
                />
              )}
              {stage === 'plan' && (
                <PlanScreen initial={quota.plan} onBack={() => goStage('account')} onNext={finishOnboarding} />
              )}
            </div>
          )}

          <UpgradeSheet
            open={sheet === 'upgrade' || sheet === 'plan'}
            exhausted={sheet === 'upgrade'}
            current={quota.plan}
            onClose={closeSheet}
            onSelect={switchPlan}
          />
          <GlassSheet open={sheet === 'language'} onClose={closeSheet} labelledBy="lang-sheet-title">
            <div className="flex flex-col gap-4">
              <h2 id="lang-sheet-title" className="text-xl font-semibold">
                {languages.find((l) => l.code === lang)?.native}
              </h2>
              <LanguageList
                value={lang}
                onChange={(l) => {
                  setLang(l)
                  setTimeout(closeSheet, 260)
                }}
              />
            </div>
          </GlassSheet>
        </div>
      </div>
    </I18nProvider>
  )
}
