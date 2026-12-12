import React from 'react'
import {
  TrendingUp,
  Sliders,
  BarChart3,
  Users,
  Activity,
  ArrowLeftRight,
  Award,
  X,
  CheckCircle2,
  BookOpen,
} from 'lucide-react'
import { ModuleId, TrainerProgress } from '../../types'

export interface NavItem {
  id: ModuleId
  label: string
  subtitle: string
  examTopics: string
  icon: React.ReactNode
  isNew?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'as-ad',
    label: 'Model AS–AD',
    subtitle: 'Fiškálna & monetárna politika',
    examTopics: 'Okruhy 1, 2, 3',
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    id: 'is-lm',
    label: 'Model IS–LM',
    subtitle: 'Efekt vytláčania & policy mix',
    examTopics: 'Okruhy 2, 3',
    icon: <Sliders className="w-4 h-4" />,
  },
  {
    id: 'gdp-lab',
    label: 'HDP Laboratórium',
    subtitle: 'HDP, HNP, deflátor',
    examTopics: 'Okruh 4',
    icon: <BarChart3 className="w-4 h-4" />,
    isNew: true,
  },
  {
    id: 'inflation-labor',
    label: 'Inflácia & Trh práce',
    subtitle: 'Mzdy, CPI, Phillipsova krivka',
    examTopics: 'Okruhy 5, 6',
    icon: <Users className="w-4 h-4" />,
    isNew: true,
  },
  {
    id: 'business-cycle',
    label: 'Hospodársky cyklus',
    subtitle: 'Fázy cyklu & stabilizácia',
    examTopics: 'Okruh 7',
    icon: <Activity className="w-4 h-4" />,
    isNew: true,
  },
  {
    id: 'exchange-rate',
    label: 'Výmenné kurzy',
    subtitle: 'CZK/EUR, režimy, ČNB',
    examTopics: 'Okruh 8',
    icon: <ArrowLeftRight className="w-4 h-4" />,
    isNew: true,
  },
  {
    id: 'exam-trainer',
    label: 'Skúškový trenažér',
    subtitle: '8 výziev + 20 rýchloviek',
    examTopics: 'Všetkých 8 okruhov',
    icon: <Award className="w-4 h-4" />,
    isNew: true,
  },
]

interface SidebarProps {
  activeModule: ModuleId
  onSelectModule: (id: ModuleId) => void
  isOpen: boolean
  onClose: () => void
  progress: TrainerProgress
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  isOpen,
  onClose,
  progress,
}) => {
  const visitedCount = progress.visitedModules.length

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between lg:hidden">
        <span className="font-bold text-slate-900">Moduly MakroSim v2</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          aria-label="Zavrieť navigáciu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Skúškové moduly</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeModule === item.id
          const isVisited = progress.visitedModules.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectModule(item.id)
                onClose()
              }}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start gap-3 group ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <div
                className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-600 group-hover:bg-white'
                }`}
              >
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-sm font-semibold truncate">{item.label}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    {item.isNew && !isActive && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700">
                        v2
                      </span>
                    )}
                    {isVisited && (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          isActive ? 'text-indigo-200' : 'text-emerald-500'
                        }`}
                      />
                    )}
                  </div>
                </div>
                <p
                  className={`text-xs truncate mt-0.5 ${
                    isActive ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {item.subtitle}
                </p>
                <span
                  className={`inline-block text-[10px] font-medium mt-1 ${
                    isActive ? 'text-indigo-200' : 'text-slate-400'
                  }`}
                >
                  {item.examTopics}
                </span>
              </div>
            </button>
          )
        })}
      </nav>

      {/* Color legend & progress footer */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/70 space-y-3">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="font-semibold text-slate-600">Prejdené moduly</span>
            <span className="font-mono font-bold text-indigo-700">
              {visitedCount}/{NAV_ITEMS.length}
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${Math.round((visitedCount / NAV_ITEMS.length) * 100)}%` }}
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-500 space-y-1">
          <div className="font-semibold text-slate-600">Farebné kódovanie kriviek:</div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-blue-600 inline-block" />
            <span>Dopyt (AD, IS, D_L)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 bg-emerald-600 inline-block" />
            <span>Ponuka (SRAS, LM, S_L)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-0.5 border-t-2 border-dashed border-violet-600 inline-block" />
            <span>Potenciál / Dlhé obdobie (LRAS, Y*)</span>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 h-[calc(100vh-4rem)] sticky top-16">
        {content}
      </aside>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-xl">{content}</div>
        </div>
      )}
    </>
  )
}
