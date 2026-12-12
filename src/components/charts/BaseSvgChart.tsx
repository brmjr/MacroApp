import React from 'react'
import { ChartBounds, createCoordMapper } from './chartUtils'

interface LegendItem {
  label: string
  color: string
  dashed?: boolean
}

interface BaseSvgChartProps {
  bounds: ChartBounds
  xLabel: string
  yLabel: string
  xTicks?: number[]
  yTicks?: number[]
  formatXTick?: (v: number) => string
  formatYTick?: (v: number) => string
  legend?: LegendItem[]
  title?: string
  subtitle?: string
  ariaLabel?: string
  children: React.ReactNode
}

export const BaseSvgChart: React.FC<BaseSvgChartProps> = ({
  bounds,
  xLabel,
  yLabel,
  xTicks = [],
  yTicks = [],
  formatXTick = (v) => String(v),
  formatYTick = (v) => String(v),
  legend = [],
  title,
  subtitle,
  ariaLabel = 'Makroekonomický graf',
  children,
}) => {
  const { toX, toY } = createCoordMapper(bounds)
  const plotLeft = bounds.padLeft
  const plotRight = bounds.width - bounds.padRight
  const plotTop = bounds.padTop
  const plotBottom = bounds.height - bounds.padBottom

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5">
      {(title || legend.length > 0) && (
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            {title && <h3 className="text-base font-bold text-slate-900">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          {legend.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600">
              {legend.map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1.5 font-medium">
                  <svg width="20" height="8" className="shrink-0">
                    <line
                      x1="0"
                      y1="4"
                      x2="20"
                      y2="4"
                      stroke={item.color}
                      strokeWidth="2.5"
                      strokeDasharray={item.dashed ? '4 3' : undefined}
                    />
                  </svg>
                  {item.label}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${bounds.width} ${bounds.height}`}
          className="w-full h-auto max-h-[430px] select-none"
          role="img"
          aria-label={ariaLabel}
        >
          <defs>
            <marker
              id="axis-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L7,3 z" fill="#475569" />
            </marker>
            <clipPath id={`plot-clip-${bounds.width}-${bounds.height}`}>
              <rect
                x={plotLeft}
                y={plotTop}
                width={plotRight - plotLeft}
                height={plotBottom - plotTop}
              />
            </clipPath>
          </defs>

          {/* Plot background */}
          <rect
            x={plotLeft}
            y={plotTop}
            width={plotRight - plotLeft}
            height={plotBottom - plotTop}
            fill="#f8fafc"
            rx="4"
          />

          {/* Grid lines */}
          {xTicks.map((tick) => {
            const x = toX(tick)
            return (
              <g key={`gx-${tick}`}>
                <line
                  x1={x}
                  y1={plotTop}
                  x2={x}
                  y2={plotBottom}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={plotBottom + 18}
                  textAnchor="middle"
                  className="fill-slate-500 text-[11px] font-mono"
                >
                  {formatXTick(tick)}
                </text>
              </g>
            )
          })}

          {yTicks.map((tick) => {
            const y = toY(tick)
            return (
              <g key={`gy-${tick}`}>
                <line
                  x1={plotLeft}
                  y1={y}
                  x2={plotRight}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                />
                <text
                  x={plotLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[11px] font-mono"
                >
                  {formatYTick(tick)}
                </text>
              </g>
            )
          })}

          {/* Chart content */}
          {children}

          {/* Axes */}
          <line
            x1={plotLeft}
            y1={plotBottom}
            x2={plotRight + 6}
            y2={plotBottom}
            stroke="#334155"
            strokeWidth="2"
            markerEnd="url(#axis-arrow)"
          />
          <line
            x1={plotLeft}
            y1={plotBottom}
            x2={plotLeft}
            y2={plotTop - 6}
            stroke="#334155"
            strokeWidth="2"
            markerEnd="url(#axis-arrow)"
          />

          {/* Axis Labels */}
          <text
            x={(plotLeft + plotRight) / 2}
            y={bounds.height - 12}
            textAnchor="middle"
            className="fill-slate-700 text-[12px] font-semibold"
          >
            {xLabel}
          </text>
          <text
            x={18}
            y={(plotTop + plotBottom) / 2}
            textAnchor="middle"
            transform={`rotate(-90 18 ${(plotTop + plotBottom) / 2})`}
            className="fill-slate-700 text-[12px] font-semibold"
          >
            {yLabel}
          </text>
        </svg>
      </div>
    </div>
  )
}
