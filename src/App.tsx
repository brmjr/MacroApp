import React, { useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import { AsAdModule } from './modules/AsAdModule/AsAdModule'
import { IsLmModule } from './modules/IsLmModule/IsLmModule'
import { GdpLabModule } from './modules/GdpLabModule/GdpLabModule'
import { InflationLaborModule } from './modules/InflationLaborModule/InflationLaborModule'
import { BusinessCycleModule } from './modules/BusinessCycleModule/BusinessCycleModule'
import { ExchangeRateModule } from './modules/ExchangeRateModule/ExchangeRateModule'
import { ExamTrainerModule } from './modules/ExamTrainerModule/ExamTrainerModule'
import { useLocalStorage } from './hooks/useLocalStorage'
import { DEFAULT_PROGRESS, ModuleId, TrainerProgress } from './types'

export const App: React.FC = () => {
  const [activeModule, setActiveModule] = useLocalStorage<ModuleId>('makrosim_v2_active_module', 'as-ad')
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
          {activeModule === 'exam-trainer' && (
            <ExamTrainerModule
              completedChallenges={progress.completedChallenges}
              bestQuizScore={progress.bestQuizScore}
              onCompleteChallenge={handleCompleteChallenge}
              onSaveQuizScore={handleSaveQuizScore}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
