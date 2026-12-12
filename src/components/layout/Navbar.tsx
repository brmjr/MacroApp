import React from 'react'
import { Menu, GraduationCap, Trophy, Sparkles, Moon, Sun, RotateCcw } from 'lucide-react'
import { TrainerProgress } from '../../types'

interface NavbarProps {
  onOpenSidebar: () => void
  progress: TrainerProgress
  onJumpToTrainer: () => void
  darkMode: boolean
  onToggleDarkMode: () => void
  onResetProgress: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSidebar,
  progress,
  onJumpToTrainer,
  darkMode,
  onToggleDarkMode,
  onResetProgress,
}) => {
  const challengesDone = progress.completedChallenges.length
  const totalChallenges = 8
  const quizPct =
    progress.bestQuizTotal > 0
      ? Math.round((progress.bestQuizScore / progress.bestQuizTotal) * 100)
      : 0

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="lg:hidden p-2 -ml-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          aria-label="Otvoriť navigáciu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-sm shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 tracking-tight text-base truncate">
                MakroSim
              </span>
              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-violet-100 text-violet-700">
                Makroekonómia 2
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block truncate">
              Interaktívny trenažér pre Makroekonómiu 2 (prednášky, cvičenia, testy a základy z Makro 1)
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onJumpToTrainer}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 transition-colors text-xs font-semibold border border-slate-200/80"
          title="Otvoriť skúškový trenažér"
        >
          <Trophy className="w-4 h-4 text-amber-500" />
          <span className="hidden md:inline">Výzvy:</span>
          <span className="font-mono font-bold">
            {challengesDone}/{totalChallenges}
          </span>
          <span className="text-slate-300">|</span>
          <Sparkles className="w-3.5 h-3.5 text-indigo-500 hidden md:inline" />
          <span className="hidden md:inline">Kvíz:</span>
          <span className="font-mono font-bold">{quizPct}%</span>
        </button>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80 transition-colors"
          title={darkMode ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'}
          aria-label="Prepnúť tmavý režim"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>

        <button
          type="button"
          onClick={onResetProgress}
          className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-600 border border-slate-200/80 transition-colors"
          title="Vymazať uložený progres"
          aria-label="Resetovať progres"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
