import React from 'react'
import { Lightbulb, AlertTriangle, CheckCircle2, Info } from 'lucide-react'

type Variant = 'info' | 'tip' | 'warning' | 'success'

interface ExplainerBoxProps {
  title: string
  children: React.ReactNode
  variant?: Variant
  badge?: string
}

const STYLES: Record<Variant, { container: string; iconBg: string; title: string }> = {
  info: {
    container: 'bg-indigo-50/70 border-indigo-200 text-slate-800',
    iconBg: 'bg-indigo-100 text-indigo-700',
    title: 'text-indigo-950',
  },
  tip: {
    container: 'bg-violet-50/70 border-violet-200 text-slate-800',
    iconBg: 'bg-violet-100 text-violet-700',
    title: 'text-violet-950',
  },
  warning: {
    container: 'bg-amber-50/80 border-amber-200 text-slate-800',
    iconBg: 'bg-amber-100 text-amber-700',
    title: 'text-amber-950',
  },
  success: {
    container: 'bg-emerald-50/80 border-emerald-200 text-slate-800',
    iconBg: 'bg-emerald-100 text-emerald-700',
    title: 'text-emerald-950',
  },
}

const ICONS: Record<Variant, React.ReactNode> = {
  info: <Info className="w-4 h-4" />,
  tip: <Lightbulb className="w-4 h-4" />,
  warning: <AlertTriangle className="w-4 h-4" />,
  success: <CheckCircle2 className="w-4 h-4" />,
}

export const ExplainerBox: React.FC<ExplainerBoxProps> = ({
  title,
  children,
  variant = 'info',
  badge,
}) => {
  const s = STYLES[variant]
  return (
    <div className={`rounded-2xl border p-4 ${s.container}`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-xl shrink-0 ${s.iconBg}`}>{ICONS[variant]}</div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center flex-wrap gap-2">
            <h4 className={`text-sm font-bold ${s.title}`}>{title}</h4>
            {badge && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/80 border border-current/15 text-slate-700">
                {badge}
              </span>
            )}
          </div>
          <div className="mt-1.5 text-sm leading-relaxed space-y-1.5 text-slate-700">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
