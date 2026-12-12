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
  Globe,
  FileSpreadsheet,
  Coins,
  LineChart,
  Crosshair,
  LayoutGrid,
  GitBranch,
  FileText,
} from 'lucide-react'
import { ModuleId, TrainerProgress } from '../../types'

export interface NavItem {
  id: ModuleId
  label: string
  subtitle: string
  examTopics: string
  section: 'makro1' | 'makro2' | 'tests'
  icon: React.ReactNode
  badge?: string
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'as-ad',
    label: 'Model AS–AD',
    subtitle: 'Fiškálna & monetárna politika',
    examTopics: 'Makro 1 · Okruhy 1–3',
    section: 'makro1',
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    id: 'is-lm',
    label: 'Model IS–LM / BP',
    subtitle: 'Uzavretá aj otvorená ekonomika',
    examTopics: 'Makro 1 & 2 · Predn. 4',
    section: 'makro1',
    icon: <Sliders className="w-4 h-4" />,
    badge: 'BP',
  },
  {
    id: 'gdp-lab',
    label: 'HDP Laboratórium',
    subtitle: 'HDP, HNP, deflátor',
    examTopics: 'Makro 1 · Okruh 4',
    section: 'makro1',
    icon: <BarChart3 className="w-4 h-4" />,
  },
  {
    id: 'inflation-labor',
    label: 'Inflácia & Trh práce',
    subtitle: 'Mzdy, u* = s/(s+f), CPI, Phillips',
    examTopics: 'Makro 1 & 2 · Okruhy 5–6',
    section: 'makro1',
    icon: <Users className="w-4 h-4" />,
  },
  {
    id: 'business-cycle',
    label: 'Hospodársky cyklus',
    subtitle: 'Fázy cyklu & stabilizácia',
    examTopics: 'Makro 1 · Okruh 7',
    section: 'makro1',
    icon: <Activity className="w-4 h-4" />,
  },
  {
    id: 'exchange-rate',
    label: 'Výmenné kurzy',
    subtitle: 'CZK/EUR, režimy, ČNB',
    examTopics: 'Makro 1 · Okruh 8',
    section: 'makro1',
    icon: <ArrowLeftRight className="w-4 h-4" />,
  },
  // Makro 2 modules from Prednasky/
  {
    id: 'loanable-funds',
    label: 'Zapožičateľné fondy & PPP',
    subtitle: 'S & I, r_W + ψ, ER, Marshall-Lerner',
    examTopics: 'Makro 2 · Predn. 1 & 2',
    section: 'makro2',
    icon: <Globe className="w-4 h-4" />,
    badge: 'M2',
  },
  {
    id: 'balance-of-payments',
    label: 'Platební bilance',
    subtitle: 'BU, KU, FU, Chyby & Cvičenie 2.10',
    examTopics: 'Makro 2 · Predn. 2',
    section: 'makro2',
    icon: <FileSpreadsheet className="w-4 h-4" />,
    badge: 'M2',
  },
  {
    id: 'money-transmission',
    label: 'Peniaze & Transmisia',
    subtitle: '4 fázy, multiplikátor mm, IS–LM rovnice',
    examTopics: 'Makro 2 · Predn. 3',
    section: 'makro2',
    icon: <Coins className="w-4 h-4" />,
    badge: 'M2',
  },
  {
    id: 'keynesian-cross',
    label: 'Keynesiánsky kríž',
    subtitle: '2-, 3- a 4-sektorová ekonomika',
    examTopics: 'Makro 2 · Predn. 3 & 4',
    section: 'makro2',
    icon: <Crosshair className="w-4 h-4" />,
    badge: 'M2',
  },
  {
    id: 'four-graph-cascade',
    label: 'Kaskáda 4 grafov',
    subtitle: 'Úloha 7: Kříž + Peniaze + IS–LM + ZF/AD',
    examTopics: 'FP VUT · Úloha 7 (12 b.)',
    section: 'makro2',
    icon: <LayoutGrid className="w-4 h-4" />,
    badge: '12b',
  },
  {
    id: 'ad-as-derivation',
    label: 'Odvodenie AD & SRAS',
    subtitle: '3-grafové odvodenia (Cv. 5.9 & 5.10)',
    examTopics: 'Makro 2 · Cvičenie 5',
    section: 'makro2',
    icon: <GitBranch className="w-4 h-4" />,
    badge: 'M2',
  },
  {
    id: 'growth-models',
    label: 'Modely rastu (Solow)',
    subtitle: 'Stály stav vs. Endogénny rast (AK)',
    examTopics: 'Makro 2 · Predn. 5',
    section: 'makro2',
    icon: <LineChart className="w-4 h-4" />,
    badge: 'M2',
  },
  // Interactive Exams & Cheat-Sheet
  {
    id: 'exam-trainer',
    label: 'Testy & Skúškový trenažér',
    subtitle: 'Varianty A–G, Mix, Chyby, Výpočty',
    examTopics: 'Interaktívne testy',
    section: 'tests',
    icon: <Award className="w-4 h-4" />,
    badge: 'TESTY',
  },
  {
    id: 'cheat-sheet',
    label: 'Rýchly ťahák (PDF)',
    subtitle: 'Vzorce, M–F & Solow matice, chytáky',
    examTopics: 'Tlač na A4',
    section: 'tests',
    icon: <FileText className="w-4 h-4" />,
    badge: 'PDF',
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

  const renderGroup = (title: string, section: NavItem['section']) => (
    <div className="space-y-1">
      <div className="px-3 pt-3 pb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
        <BookOpen className="w-3 h-3" />
        <span>{title}</span>
      </div>
      {NAV_ITEMS.filter((i) => i.section === section).map((item) => {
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
            className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-start gap-2.5 group ${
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
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs sm:text-sm font-semibold truncate">{item.label}</span>
                <div className="flex items-center gap-1 shrink-0">
                  {item.badge && !isActive && (
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                        item.badge === 'TESTY'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-violet-100 text-violet-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isVisited && (
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-200' : 'text-emerald-500'}`}
                    />
                  )}
                </div>
              </div>
              <p className={`text-[11px] truncate mt-0.5 ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>
                {item.subtitle}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )

  const content = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between lg:hidden">
        <span className="font-bold text-slate-900">MakroSim — Makroekonómia 2</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          aria-label="Zavrieť navigáciu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 pb-4 space-y-2">
        {renderGroup('Testy & Skúškové simulátory', 'tests')}
        {renderGroup('Makroekonómia 2 (Prednášky 1–5)', 'makro2')}
        {renderGroup('Makroekonómia 1 (Základy)', 'makro1')}
      </nav>

      <div className="p-3.5 border-t border-slate-100 bg-slate-50/70 space-y-2">
        <div className="flex items-center justify-between text-xs">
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
    </div>
  )

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 h-[calc(100vh-4rem)] sticky top-16">
        {content}
      </aside>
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
