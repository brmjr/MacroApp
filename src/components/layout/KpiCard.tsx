import React from 'react'

type Tone = 'neutral' | 'positive' | 'negative' | 'warning' | 'indigo' | 'violet'

interface KpiCardProps {
  label: string
  value: string
  delta?: string
  subtext?: string
  tone?: Tone
  icon?: React.ReactNode
}

const TONE_STYLES: Record<Tone, string> = {
  neutral: 'bg-white border-slate-200 text-slate-900',
  positive: 'bg-emerald-50/70 border-emerald-200 text-emerald-950',
  negative: 'bg-rose-50/70 border-rose-200 text-rose-950',
  warning: 'bg-amber-50/70 border-amber-200 text-amber-950',
  indigo: 'bg-indigo-50/70 border-indigo-200 text-indigo-950',
  violet: 'bg-violet-50/70 border-violet-200 text-violet-950',
}

const DELTA_STYLES: Record<Tone, string> = {
  neutral: 'bg-slate-100 text-slate-700',
  positive: 'bg-emerald-100 text-emerald-800',
  negative: 'bg-rose-100 text-rose-800',
  warning: 'bg-amber-100 text-amber-800',
  indigo: 'bg-indigo-100 text-indigo-800',
  violet: 'bg-violet-100 text-violet-800',
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  delta,
  subtext,
  tone = 'neutral',
  icon,
}) => {
  return (
    <div className={`rounded-xl border p-3.5 transition-colors ${TONE_STYLES[tone]}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </span>
        {icon && <span className="text-slate-400">{icon}</span>}
      </div>
      <div className="mt-1.5 flex items-baseline justify-between gap-2 flex-wrap">
        <span className="text-xl font-bold font-mono tracking-tight">{value}</span>
        {delta && (
          <span
            className={`text-xs font-semibold font-mono px-2 py-0.5 rounded-full ${DELTA_STYLES[tone]}`}
          >
            {delta}
          </span>
        )}
      </div>
      {subtext && <p className="mt-1 text-xs text-slate-600 leading-snug">{subtext}</p>}
    </div>
  )
}
