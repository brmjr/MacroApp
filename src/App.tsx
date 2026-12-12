import React, { useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import { AsAdModule } from './modules/AsAdModule/AsAdModule'
import { IsLmModule } from './modules/IsLmModule/IsLmModule'
import { GdpLabModule } from './modules/GdpLabModule/GdpLabModule'
import { InflationLaborModule } from './modules/InflationLaborModule/InflationLaborModule'
import { BusinessCycleModule } from './modules/BusinessCycleModule/BusinessCycleModule'
import { ExchangeRateModule } from './modules/ExchangeRateModule/ExchangeRateModule'
import { LoanableFundsModule } from './modules/LoanableFundsModule/LoanableFundsModule'
import { BalanceOfPaymentsModule } from './modules/BalanceOfPaymentsModule/BalanceOfPaymentsModule'
import { MoneyTransmissionModule } from './modules/MoneyTransmissionModule/MoneyTransmissionModule'
import { KeynesianCrossModule } from './modules/KeynesianCrossModule/KeynesianCrossModule'
import { GrowthModelsModule } from './modules/GrowthModelsModule/GrowthModelsModule'
import { ExamTrainerModule } from './modules/ExamTrainerModule/ExamTrainerModule'
import { useLocalStorage } from './hooks/useLocalStorage'
import { DEFAULT_PROGRESS, ModuleId, TrainerProgress } from './types'

export const App: React.FC = () => {
  const [activeModule, setActiveModule] = useLocalStorage<ModuleId>('makrosim_v2_active_module', 'exam-trainer')
  const [progress, setProgress] = useLocalStorage<TrainerProgress>('makrosim_v2_progress', DEFAULT_PROGRESS)
  const [sidebarOpen, setSidebarOpen] = useState(false)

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

  const handleSaveVutVariantScore = (variantId: 'A' | 'B' | 'D' | 'F' | 'G', score: number) => {
    setProgress((prev) => ({
      ...prev,
      vutVariantBestScores: {
        ...(prev.vutVariantBestScores ?? {}),
        [variantId]: Math.max(prev.vutVariantBestScores?.[variantId] ?? 0, score),
      },
    }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onOpenSidebar={() => setSidebarOpen(true)}
        progress={progress}
        onJumpToTrainer={() => handleSelectModule('exam-trainer')}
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
          {activeModule === 'growth-models' && <GrowthModelsModule />}
          {activeModule === 'exam-trainer' && (
            <ExamTrainerModule
              completedChallenges={progress.completedChallenges}
              bestQuizScore={progress.bestQuizScore}
              bestMakro1Score={progress.bestMakro1TestScore ?? 0}
              bestMakro2Score={progress.bestMakro2ExamScore ?? 0}
              solvedCalcCount={progress.solvedCalcCount ?? 0}
              vutVariantBestScores={progress.vutVariantBestScores ?? {}}
              onCompleteChallenge={handleCompleteChallenge}
              onSaveQuizScore={handleSaveQuizScore}
              onSaveMakro1Score={handleSaveMakro1Score}
              onSaveMakro2Score={handleSaveMakro2Score}
              onSolvedCalc={handleSolvedCalc}
              onSaveVutVariantScore={handleSaveVutVariantScore}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
