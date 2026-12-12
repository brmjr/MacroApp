import React from 'react'

interface SliderControlProps {
  label: string
  symbol?: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  displayValue?: string
  hint?: string
  accentColor?: 'blue' | 'emerald' | 'amber' | 'violet' | 'rose'
  onChange: (value: number) => void
}

const BADGE_COLOR = {
  blue: 'bg-blue-50 text-blue-700 border-blue-200',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  violet: 'bg-violet-50 text-violet-700 border-violet-200',
  rose: 'bg-rose-50 text-rose-700 border-rose-200',
}

export const SliderControl: React.FC<SliderControlProps> = ({
  label,
  symbol,
  value,
  min,
  max,
  step = 1,
  unit = '',
  displayValue,
  hint,
  accentColor = 'blue',
  onChange,
}) => {
  const formatted =
    displayValue ?? `${value > 0 && min < 0 ? '+' : ''}${value.toString().replace('.', ',')}${unit}`

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
          <span>{label}</span>
          {symbol && (
            <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
              {symbol}
            </span>
          )}
        </label>
        <span
          className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md border ${BADGE_COLOR[accentColor]}`}
        >
          {formatted}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full macro-slider"
      />
      {hint && <p className="text-[11px] text-slate-500 leading-tight">{hint}</p>}
    </div>
  )
}
