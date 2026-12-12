import React, { useState, useEffect, Suspense, lazy } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { DEFAULT_PROGRESS, ModuleId, TrainerProgress } from './types'

// Code-split every module for fast mobile loading
const AsAdModule = lazy(() => import('./modules/AsAdModule/AsAdModule').then((m) => ({ default: m.AsAdModule })))
const IsLmModule = lazy(() => import('./modules/IsLmModule/IsLmModule').then((m) => ({ default: m.IsLmModule })))
const GdpLabModule = lazy(() => import('./modules/GdpLabModule/GdpLabModule').then((m) => ({ default: m.GdpLabModule })))
const InflationLaborModule = lazy(() =>
  import('./modules/InflationLaborModule/InflationLaborModule').then((m) => ({ default: m.InflationLaborModule }))
)
const BusinessCycleModule = lazy(() =>
  import('./modules/BusinessCycleModule/BusinessCycleModule').then((m) => ({ default: m.BusinessCycleModule }))
)
const ExchangeRateModule = lazy(() =>
  import('./modules/ExchangeRateModule/ExchangeRateModule').then((m) => ({ default: m.ExchangeRateModule }))
)
const LoanableFundsModule = lazy(() =>
  import('./modules/LoanableFundsModule/LoanableFundsModule').then((m) => ({ default: m.LoanableFundsModule }))
)
const BalanceOfPaymentsModule = lazy(() =>
  import('./modules/BalanceOfPaymentsModule/BalanceOfPaymentsModule').then((m) => ({
    default: m.BalanceOfPaymentsModule,
  }))
)
const MoneyTransmissionModule = lazy(() =>
  import('./modules/MoneyTransmissionModule/MoneyTransmissionModule').then((m) => ({
    default: m.MoneyTransmissionModule,
  }))
)
const KeynesianCrossModule = lazy(() =>
  import('./modules/KeynesianCrossModule/KeynesianCrossModule').then((m) => ({
    default: m.KeynesianCrossModule,
  }))
)
const FourGraphCascadeModule = lazy(() =>
  import('./modules/FourGraphCascadeModule/FourGraphCascadeModule').then((m) => ({
    default: m.FourGraphCascadeModule,
  }))
)
const AdAsDerivationModule = lazy(() =>
  import('./modules/AdAsDerivationModule/AdAsDerivationModule').then((m) => ({
    default: m.AdAsDerivationModule,
  }))
)
const GrowthModelsModule = lazy(() =>
  import('./modules/GrowthModelsModule/GrowthModelsModule').then((m) => ({ default: m.GrowthModelsModule }))
)
const CheatSheetModule = lazy(() =>
  import('./modules/CheatSheetModule/CheatSheetModule').then((m) => ({ default: m.CheatSheetModule }))
)
const ExamTrainerModule = lazy(() =>
  import('./modules/ExamTrainerModule/ExamTrainerModule').then((m) => ({ default: m.ExamTrainerModule }))
)

export const App: React.FC = () => {
  const [activeModule, setActiveModule] = useLocalStorage<ModuleId>('makrosim_v2_active_module', 'exam-trainer')
  const [progress, setProgress] = useLocalStorage<TrainerProgress>('makrosim_v2_progress', DEFAULT_PROGRESS)
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('makrosim_v2_dark_mode', false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id)
    setProgress((prev) =>
      prev.visitedModules.includes(id)
        ? prev
        : { ...prev, visitedModules: [...prev.visitedModules, id] }
    )
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCompleteChallenge = (challengeId: string) => {
    setProgress((prev) =>
      prev.completedChallenges.includes(challengeId)
        ? prev
        : { ...prev, completedChallenges: [...prev.completedChallenges, challengeId] }
    )
  }

  const handleSaveQuizScore = (score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      bestQuizScore: Math.max(prev.bestQuizScore, score),
      bestQuizTotal: total,
    }))
  }

  const handleSaveGdpGameScore = (score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      gdpGameBestScore: Math.max(prev.gdpGameBestScore, score),
      gdpGameTotal: total,
    }))
  }

  const handleSaveMakro1Score = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      bestMakro1TestScore: Math.max(prev.bestMakro1TestScore ?? 0, score),
    }))
  }

  const handleSaveMakro2Score = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      bestMakro2ExamScore: Math.max(prev.bestMakro2ExamScore ?? 0, score),
    }))
  }

  const handleSolvedCalc = () => {
    setProgress((prev) => ({
      ...prev,
      solvedCalcCount: (prev.solvedCalcCount ?? 0) + 1,
    }))
  }

  const handleSaveVutVariantScore = (
    variantId: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H',
    score: number
  ) => {
    setProgress((prev) => ({
      ...prev,
      vutVariantBestScores: {
        ...(prev.vutVariantBestScores ?? {}),
        [variantId]: Math.max(prev.vutVariantBestScores?.[variantId] ?? 0, score),
      },
    }))
  }

  const handleRecordMistake = (uid: string) => {
    setProgress((prev) => {
      const curr = prev.missedQuestionIds ?? []
      return curr.includes(uid) ? prev : { ...prev, missedQuestionIds: [...curr, uid] }
    })
  }

  const handleResolveMistake = (uid: string) => {
    setProgress((prev) => ({
      ...prev,
      missedQuestionIds: (prev.missedQuestionIds ?? []).filter((id) => id !== uid),
    }))
  }

  const handleClearAllMistakes = () => {
    setProgress((prev) => ({ ...prev, missedQuestionIds: [] }))
  }

  const handleResetProgress = () => {
    if (window.confirm('Naozaj chceš vymazať celý svoj uložený progres a skóre v prehliadači?')) {
      setProgress(DEFAULT_PROGRESS)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onOpenSidebar={() => setSidebarOpen(true)}
        progress={progress}
        onJumpToTrainer={() => handleSelectModule('exam-trainer')}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onResetProgress={handleResetProgress}
      />

      <div className="flex flex-1 max-w-[1600px] w-full mx-auto">
        <Sidebar
          activeModule={activeModule}
          onSelectModule={handleSelectModule}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          progress={progress}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          <Suspense
            fallback={
              <div className="flex items-center justify-center py-20 text-sm font-semibold text-slate-500">
                Načítavam modul…
              </div>
            }
          >
            {activeModule === 'as-ad' && <AsAdModule />}
            {activeModule === 'is-lm' && <IsLmModule />}
            {activeModule === 'gdp-lab' && (
              <GdpLabModule
                bestGameScore={progress.gdpGameBestScore}
                onSaveGameScore={handleSaveGdpGameScore}
              />
            )}
            {activeModule === 'inflation-labor' && <InflationLaborModule />}
            {activeModule === 'business-cycle' && <BusinessCycleModule />}
            {activeModule === 'exchange-rate' && <ExchangeRateModule />}
            {activeModule === 'loanable-funds' && <LoanableFundsModule />}
            {activeModule === 'balance-of-payments' && <BalanceOfPaymentsModule />}
            {activeModule === 'money-transmission' && <MoneyTransmissionModule />}
            {activeModule === 'keynesian-cross' && <KeynesianCrossModule />}
            {activeModule === 'four-graph-cascade' && <FourGraphCascadeModule />}
            {activeModule === 'ad-as-derivation' && <AdAsDerivationModule />}
            {activeModule === 'growth-models' && <GrowthModelsModule />}
            {activeModule === 'cheat-sheet' && <CheatSheetModule />}
            {activeModule === 'exam-trainer' && (
              <ExamTrainerModule
                completedChallenges={progress.completedChallenges}
                bestQuizScore={progress.bestQuizScore}
                bestMakro1Score={progress.bestMakro1TestScore ?? 0}
                bestMakro2Score={progress.bestMakro2ExamScore ?? 0}
                solvedCalcCount={progress.solvedCalcCount ?? 0}
                vutVariantBestScores={progress.vutVariantBestScores ?? {}}
                missedQuestionIds={progress.missedQuestionIds ?? []}
                onCompleteChallenge={handleCompleteChallenge}
                onSaveQuizScore={handleSaveQuizScore}
                onSaveMakro1Score={handleSaveMakro1Score}
                onSaveMakro2Score={handleSaveMakro2Score}
                onSolvedCalc={handleSolvedCalc}
                onSaveVutVariantScore={handleSaveVutVariantScore}
                onRecordMistake={handleRecordMistake}
                onResolveMistake={handleResolveMistake}
                onClearAllMistakes={handleClearAllMistakes}
              />
            )}
          </Suspense>
        </main>
      </div>
    </div>
  )
}

export default App
