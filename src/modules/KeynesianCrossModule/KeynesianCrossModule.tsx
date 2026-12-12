import React, { useState, useMemo } from 'react'
import { RotateCcw, Layers, TrendingUp, Globe, ShieldCheck } from 'lucide-react'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import {
  ChartBounds,
  clipLineToBox,
  createCoordMapper,
  formatSk,
} from '../../components/charts/chartUtils'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'

type SectorMode = 2 | 3 | 4

interface KcParams {
  ca: number // Autonómna spotreba C_A
  c: number // Medzný sklon k spotrebe c (MPC)
  i: number // Autonómne investície I
  g: number // Vládne výdavky G (3 & 4 sektory)
  ta: number // Autonómne dane T_A (3 & 4 sektory)
  tr: number // Transferové platby TR (3 & 4 sektory)
  tPct: number // Sadzba dôchodkovej daně t v % (3 & 4 sektory)
  x: number // Autonómny export X (4 sektory)
  ma: number // Autonómny import M_A (4 sektory)
  m: number // Medzný sklon k dovozu m (4 sektory)
}

const DEFAULTS: Record<SectorMode, KcParams> = {
  2: { ca: 200, c: 0.7, i: 400, g: 0, ta: 0, tr: 0, tPct: 0, x: 0, ma: 0, m: 0 },
  3: { ca: 200, c: 0.7, i: 400, g: 300, ta: 100, tr: 100, tPct: 20, x: 0, ma: 0, m: 0 },
  4: { ca: 200, c: 0.7, i: 400, g: 300, ta: 100, tr: 100, tPct: 20, x: 260, ma: 120, m: 0.15 },
}

function solveKeynesianCross(p: KcParams, sectors: SectorMode) {
  const t = sectors >= 3 ? p.tPct / 100 : 0
  const m = sectors === 4 ? p.m : 0

  let autonomousA = p.ca + p.i
  if (sectors >= 3) {
    autonomousA += p.g - p.c * p.ta + p.c * p.tr
  }
  if (sectors === 4) {
    autonomousA += p.x - p.ma
  }

  const slope = Math.max(0.05, Math.min(0.95, p.c * (1 - t) - m))
  const multiplier = 1 / (1 - slope)
  const yStar = multiplier * autonomousA

  return {
    autonomousA,
    slope,
    multiplier,
    yStar,
    t,
    m,
  }
}

export const KeynesianCrossModule: React.FC = () => {
  const [sectors, setSectors] = useState<SectorMode>(3)
  const [params, setParams] = useState<KcParams>(DEFAULTS[3])
  const [baseline, setBaseline] = useState<KcParams>(DEFAULTS[3])
  const [inspectY, setInspectY] = useState<number | null>(null)

  const current = useMemo(() => solveKeynesianCross(params, sectors), [params, sectors])
  const base = useMemo(() => solveKeynesianCross(baseline, sectors), [baseline, sectors])

  // Dynamically scale axes cleanly so even Exercise 4.1 (Y* ≈ 5273) fits nicely inside the chart!
  const axisMax = useMemo(() => {
    const peak = Math.max(current.yStar, base.yStar, current.autonomousA * 1.6, 2000)
    if (peak <= 2600) return 3000
    if (peak <= 5200) return 6000
    return 8000
  }, [current.yStar, base.yStar, current.autonomousA])

  const bounds: ChartBounds = useMemo(
    () => ({
      width: 560,
      height: 420,
      padLeft: 66,
      padRight: 28,
      padTop: 28,
      padBottom: 56,
      minX: 0,
      maxX: axisMax,
      minY: 0,
      maxY: axisMax,
    }),
    [axisMax]
  )

  const { toX, toY, clampX, clampY } = createCoordMapper(bounds)

  const line45 = clipLineToBox(1, 0, 0, axisMax, 0, axisMax)
  const ad0Seg = clipLineToBox(base.slope, base.autonomousA, 0, axisMax, 0, axisMax)
  const ad1Seg = clipLineToBox(current.slope, current.autonomousA, 0, axisMax, 0, axisMax)

  const ticks = useMemo(() => {
    const step = axisMax / 5
    return [0, step, step * 2, step * 3, step * 4, axisMax]
  }, [axisMax])

  const switchSectors = (next: SectorMode) => {
    setSectors(next)
    setParams(DEFAULTS[next])
    setBaseline(DEFAULTS[next])
    setInspectY(null)
  }

  const update = (key: keyof KcParams, val: number) => {
    setParams((prev) => ({ ...prev, [key]: val }))
  }

  const deltaA = current.autonomousA - base.autonomousA
  const deltaY = current.yStar - base.yStar
  const hasChanged = Math.abs(deltaY) > 1 || Math.abs(current.slope - base.slope) > 0.005

  // Disequilibrium inventory inspection
  const activeInspectY = inspectY !== null ? Math.min(axisMax * 0.92, inspectY) : null
  const adAtInspect = activeInspectY !== null ? current.autonomousA + current.slope * activeInspectY : 0
  const inventoryGap = activeInspectY !== null ? activeInspectY - adAtInspect : 0 // >0: unplanned inventory accumulation (Y > AD)

  const formulaText = useMemo(() => {
    if (sectors === 2) {
      return `AD = (C_A + I) + c·Y = ${formatSk(current.autonomousA, 0)} + ${formatSk(current.slope, 2)}·Y`
    }
    if (sectors === 3) {
      return `AD = (C_A − c·T_A + c·TR + I + G) + c(1−t)·Y = ${formatSk(current.autonomousA, 0)} + ${formatSk(current.slope, 3)}·Y`
    }
    return `AD = (C_A − c·T_A + c·TR + I + G + X − M_A) + [c(1−t)−m]·Y = ${formatSk(current.autonomousA, 0)} + ${formatSk(current.slope, 3)}·Y`
  }, [sectors, current])

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
              Makro 2 · Prednáška 3 & 4 (základ pre IS)
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Keynesiánsky kríž (2-, 3- a 4-sektorová ekonomika)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Porovnaj rovnováhu trhu statkov (Y = AD), sklon krivky agregátnych výdavkov a veľkosť výdajového multiplikátora v 2-, 3- a 4-sektorovej ekonomike.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setParams(DEFAULTS[sectors])
            setBaseline(DEFAULTS[sectors])
            setInspectY(null)
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset do E₀
        </button>
      </div>

      {/* Sector Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-3 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 2, label: '2-sektorová (C + I)', sub: 'Domácnosti + Firmy' },
              { id: 3, label: '3-sektorová (C + I + G)', sub: '+ Štát (G, T_A, t, TR)' },
              { id: 4, label: '4-sektorová (C + I + G + NX)', sub: '+ Zahraničie (X, M_A, m)' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => switchSectors(s.id)}
              className={`px-3.5 py-2 rounded-xl text-left transition-all border ${
                sectors === s.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs font-extrabold">{s.label}</div>
              <div className={`text-[10px] ${sectors === s.id ? 'text-indigo-100' : 'text-slate-500'}`}>
                {s.sub}
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setInspectY((prev) => (prev === null ? Math.round(current.yStar * 1.25) : null))}
          className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
            inspectY !== null
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {inspectY !== null ? 'Skryť bod nerovnováhy (zásoby)' : 'Ukázať neplánované zásoby (Y ≠ AD)'}
        </button>
      </div>

      {/* Quick Scenarios */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            const p3: KcParams = { ca: 280, c: 0.7, i: 1320, g: 500, ta: 100, tr: 150, tPct: 15, x: 0, ma: 0, m: 0 }
            setSectors(3)
            setBaseline(p3)
            setParams(p3)
            setInspectY(null)
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"
        >
          <Layers className="w-3.5 h-3.5" />
          Cvičenie 4.1 (3-sektor., r=2%: Y* = 5273)
        </button>
        <button
          type="button"
          onClick={() => {
            setSectors(3)
            setBaseline(DEFAULTS[3])
            setParams({ ...DEFAULTS[3], g: DEFAULTS[3].g + 150 })
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Fiškálna expanzia (+150 G → multiplikačný efekt)
        </button>
        <button
          type="button"
          onClick={() => {
            setSectors(3)
            setBaseline(DEFAULTS[3])
            setParams({ ...DEFAULTS[3], tPct: 35 })
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Vyššia daňová sadzba t (+15 p.b. → nižší sklon)
        </button>
        <button
          type="button"
          onClick={() => {
            setSectors(4)
            setBaseline(DEFAULTS[4])
            setParams({ ...DEFAULTS[4], x: DEFAULTS[4].x + 180 })
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-violet-50 text-violet-800 border border-violet-200 hover:bg-violet-100"
        >
          <Globe className="w-3.5 h-3.5" />
          4-sektorová: Depreciácia meny (+180 X, Predn. 4)
        </button>
      </div>

      {/* Live Formula Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3 font-mono text-xs sm:text-sm text-slate-800 shadow-xs overflow-x-auto">
        <span className="font-sans text-xs font-bold uppercase text-indigo-600 mr-2">
          Rovnica AD ({sectors}-sektorová):
        </span>
        <strong>{formulaText}</strong>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <KpiCard
          label="Autonómne výdavky (A)"
          value={`${formatSk(current.autonomousA, 0)} mld.`}
          delta={Math.abs(deltaA) > 0.5 ? `${deltaA >= 0 ? '+' : ''}${formatSk(deltaA, 0)}` : undefined}
          tone={deltaA > 0 ? 'positive' : deltaA < 0 ? 'negative' : 'neutral'}
          subtext="Priesečník AD so zvislou osou"
        />
        <KpiCard
          label="Sklon krivky AD"
          value={formatSk(current.slope, 3)}
          tone="indigo"
          subtext={
            sectors === 2
              ? 'c'
              : sectors === 3
              ? 'c · (1 − t)'
              : 'c · (1 − t) − m'
          }
        />
        <KpiCard
          label="Výdajový multiplikátor (α)"
          value={formatSk(current.multiplier, 2)}
          tone="violet"
          subtext="α = 1 / (1 − sklon AD)"
        />
        <KpiCard
          label="Rovnovážny produkt (Y*)"
          value={`${formatSk(current.yStar, 1)} mld.`}
          delta={Math.abs(deltaY) > 1 ? `${deltaY >= 0 ? '+' : ''}${formatSk(deltaY, 1)}` : undefined}
          tone={deltaY > 1 ? 'positive' : deltaY < -1 ? 'negative' : 'indigo'}
          subtext="Y* = α · A (bod Y = AD)"
        />
      </div>

      {/* Main Grid: Chart + Controls */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <BaseSvgChart
            bounds={bounds}
            xLabel="Domáci produkt / Dôchodok (Y v mld.)"
            yLabel="Plánované agregátne výdavky (AD v mld.)"
            xTicks={ticks}
            yTicks={ticks}
            formatXTick={(v) => String(Math.round(v))}
            formatYTick={(v) => String(Math.round(v))}
            title={`Keynesiánsky kríž — ${sectors}-sektorová ekonomika`}
            subtitle="Rovnováha nastáva na 45° osi (Y = AD). Zmena autonómnych výdavkov ΔA sa násobí multiplikátorom α."
            legend={[
              { label: 'Os 45° (Y = AD)', color: '#7c3aed', dashed: true },
              { label: 'Aktuálna AD₁', color: '#2563eb' },
              { label: 'Pôvodná AD₀ (E₀)', color: '#94a3b8', dashed: true },
            ]}
          >
            {/* 45-degree line */}
            {line45 && (
              <>
                <line
                  x1={toX(line45.x1)}
                  y1={toY(line45.y1)}
                  x2={toX(line45.x2)}
                  y2={toY(line45.y2)}
                  stroke="#7c3aed"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
                <text
                  x={toX(axisMax * 0.94)}
                  y={toY(axisMax * 0.94) - 8}
                  textAnchor="end"
                  className="fill-violet-700 text-[11px] font-bold"
                >
                  45° (Y = AD)
                </text>
              </>
            )}

            {/* Baseline Ghost AD0 */}
            {ad0Seg && hasChanged && (
              <line
                x1={toX(ad0Seg.x1)}
                y1={toY(ad0Seg.y1)}
                x2={toX(ad0Seg.x2)}
                y2={toY(ad0Seg.y2)}
                stroke="#93c5fd"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            )}

            {/* Current AD1 */}
            {ad1Seg && (
              <>
                <line
                  x1={toX(ad1Seg.x1)}
                  y1={toY(ad1Seg.y1)}
                  x2={toX(ad1Seg.x2)}
                  y2={toY(ad1Seg.y2)}
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                <text
                  x={toX(ad1Seg.x2) - 8}
                  y={toY(ad1Seg.y2) - 8}
                  textAnchor="end"
                  className="fill-blue-700 text-[12px] font-extrabold"
                >
                  AD{hasChanged ? '₁' : '₀'}
                </text>
              </>
            )}

            {/* Autonomous A intercept dot */}
            <circle cx={toX(0)} cy={toY(clampY(current.autonomousA))} r="4.5" fill="#059669" stroke="#fff" strokeWidth="1.5" />
            <text x={toX(0) + 8} y={toY(clampY(current.autonomousA)) - 5} className="fill-emerald-700 text-[10.5px] font-bold">
              A = {formatSk(current.autonomousA, 0)}
            </text>

            {/* Disequilibrium inventory inspection bar */}
            {activeInspectY !== null && (
              <g>
                <line
                  x1={toX(activeInspectY)}
                  y1={toY(clampY(activeInspectY))}
                  x2={toX(activeInspectY)}
                  y2={toY(clampY(adAtInspect))}
                  stroke={inventoryGap > 0 ? '#e11d48' : '#059669'}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx={toX(activeInspectY)} cy={toY(clampY(activeInspectY))} r="4.5" fill="#7c3aed" />
                <circle cx={toX(activeInspectY)} cy={toY(clampY(adAtInspect))} r="4.5" fill="#2563eb" />
                <text
                  x={toX(activeInspectY) + (activeInspectY > axisMax * 0.7 ? -8 : 8)}
                  y={(toY(clampY(activeInspectY)) + toY(clampY(adAtInspect))) / 2}
                  textAnchor={activeInspectY > axisMax * 0.7 ? 'end' : 'start'}
                  className={`${inventoryGap > 0 ? 'fill-rose-700' : 'fill-emerald-700'} text-[10.5px] font-extrabold`}
                >
                  {inventoryGap > 0
                    ? `Y > AD (+${formatSk(inventoryGap, 0)} neplán. zásob)`
                    : `AD > Y (${formatSk(Math.abs(inventoryGap), 0)} pokles zásob)`}
                </text>
              </g>
            )}

            {/* Baseline Equilibrium E0 */}
            {hasChanged && (
              <>
                <circle
                  cx={toX(clampX(base.yStar))}
                  cy={toY(clampY(base.yStar))}
                  r="5"
                  fill="#ffffff"
                  stroke="#64748b"
                  strokeWidth="2"
                  strokeDasharray="2 2"
                />
                <text
                  x={toX(clampX(base.yStar)) - 18}
                  y={toY(clampY(base.yStar)) - 8}
                  className="fill-slate-500 text-[11px] font-bold"
                >
                  E₀
                </text>
              </>
            )}

            {/* Current Equilibrium E1 projections & dot */}
            <line
              x1={toX(clampX(current.yStar))}
              y1={toY(clampY(current.yStar))}
              x2={toX(clampX(current.yStar))}
              y2={bounds.height - bounds.padBottom}
              stroke="#4f46e5"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1={bounds.padLeft}
              y1={toY(clampY(current.yStar))}
              x2={toX(clampX(current.yStar))}
              y2={toY(clampY(current.yStar))}
              stroke="#4f46e5"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx={toX(clampX(current.yStar))}
              cy={toY(clampY(current.yStar))}
              r="6.5"
              fill="#4f46e5"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text
              x={toX(clampX(current.yStar)) + (current.yStar > axisMax * 0.72 ? -10 : 10)}
              y={toY(clampY(current.yStar)) - 10}
              textAnchor={current.yStar > axisMax * 0.72 ? 'end' : 'start'}
              className="fill-indigo-900 text-[12px] font-extrabold"
            >
              E₁ (Y* = {formatSk(current.yStar, 0)})
            </text>
          </BaseSvgChart>

          {activeInspectY !== null && (
            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-2">
              <SliderControl
                label="Skúšobná úroveň produktu Y (nerovnováha zásob)"
                symbol="Y"
                value={activeInspectY}
                min={200}
                max={Math.round(axisMax * 0.9)}
                step={50}
                unit=" mld."
                accentColor="amber"
                onChange={setInspectY}
              />
              <p className="text-xs text-amber-950 leading-relaxed">
                {inventoryGap > 10 ? (
                  <>
                    Pri <strong>Y = {formatSk(activeInspectY, 0)}</strong> firmy vyrábajú <strong>viac</strong>, než sú plánované výdavky (AD = {formatSk(adAtInspect, 0)}). Neplánovane sa hromadia zásoby (+{formatSk(inventoryGap, 0)}) → firmy znižujú produkciu smerom k <strong>Y* = {formatSk(current.yStar, 0)}</strong>.
                  </>
                ) : inventoryGap < -10 ? (
                  <>
                    Pri <strong>Y = {formatSk(activeInspectY, 0)}</strong> je dopyt (AD = {formatSk(adAtInspect, 0)}) <strong>vyšší</strong> než výroba. Zásoby neplánovane klesajú (−{formatSk(Math.abs(inventoryGap), 0)}) → firmy zvyšujú produkciu smerom k <strong>Y* = {formatSk(current.yStar, 0)}</strong>.
                  </>
                ) : (
                  <>
                    Presne v rovnováhe <strong>Y = AD = {formatSk(current.yStar, 0)}</strong> — neplánovaná zmena zásob je nulová!
                  </>
                )}
              </p>
            </div>
          )}

          {/* Comparison Cheat-Sheet Table: 2 vs 3 vs 4 sectors */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 overflow-x-auto">
            <h4 className="text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-2.5">
              Porovnanie 2-, 3- a 4-sektorovej ekonomiky (ťahák na skúšku)
            </h4>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-2 font-semibold">Ekonomika</th>
                  <th className="py-2 px-2 font-semibold">Autonómne výdavky A</th>
                  <th className="py-2 px-2 font-semibold">Sklon AD</th>
                  <th className="py-2 pl-2 font-semibold">Multiplikátor α</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                <tr className={sectors === 2 ? 'bg-indigo-50/70 font-bold text-indigo-950' : 'text-slate-700'}>
                  <td className="py-2 pr-2 font-sans font-bold">2-sektorová</td>
                  <td className="py-2 px-2">C_A + I</td>
                  <td className="py-2 px-2">c</td>
                  <td className="py-2 pl-2">1 / (1 − c)</td>
                </tr>
                <tr className={sectors === 3 ? 'bg-indigo-50/70 font-bold text-indigo-950' : 'text-slate-700'}>
                  <td className="py-2 pr-2 font-sans font-bold">3-sektorová</td>
                  <td className="py-2 px-2">C_A − c·T_A + c·TR + I + G</td>
                  <td className="py-2 px-2">c·(1 − t)</td>
                  <td className="py-2 pl-2">1 / [1 − c·(1 − t)]</td>
                </tr>
                <tr className={sectors === 4 ? 'bg-indigo-50/70 font-bold text-indigo-950' : 'text-slate-700'}>
                  <td className="py-2 pr-2 font-sans font-bold">4-sektorová</td>
                  <td className="py-2 px-2">… + X − M_A</td>
                  <td className="py-2 px-2">c·(1 − t) − m</td>
                  <td className="py-2 pl-2">1 / [1 − c·(1 − t) + m]</td>
                </tr>
              </tbody>
            </table>
            <p className="text-[11px] text-slate-500 mt-2">
              Všimni si trend: <strong>α₂ &gt; α₃ &gt; α₄</strong> — dôchodková daň <code>t</code> a sklon k dovozu <code>m</code> pôsobia ako „úniky“ z kolobehu dôchodkov, znižujú sklon AD a tlmia multiplikátor!
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="xl:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              1. Súkromný sektor (Domácnosti & Firmy)
            </h3>
            <SliderControl label="Autonómna spotreba" symbol="C_A" value={params.ca} min={50} max={500} step={10} unit=" mld." accentColor="blue" onChange={(v) => update('ca', v)} />
            <SliderControl label="Medzný sklon k spotrebe" symbol="c" value={params.c} min={0.3} max={0.9} step={0.05} displayValue={formatSk(params.c, 2)} accentColor="blue" hint="Zvyšuje sklon AD aj veľkosť multiplikátora." onChange={(v) => update('c', v)} />
            <SliderControl label="Plánované investície" symbol="I" value={params.i} min={100} max={1500} step={20} unit=" mld." accentColor="emerald" onChange={(v) => update('i', v)} />

            {sectors >= 3 && (
              <>
                <hr className="border-slate-100" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  2. Verejný sektor (Štát)
                </h3>
                <SliderControl label="Vládne výdavky" symbol="G" value={params.g} min={0} max={800} step={20} unit=" mld." accentColor="violet" onChange={(v) => update('g', v)} />
                <SliderControl label="Autonómne dane" symbol="T_A" value={params.ta} min={0} max={300} step={10} unit=" mld." accentColor="rose" hint="Znižujú A len v pomere −c·T_A!" onChange={(v) => update('ta', v)} />
                <SliderControl label="Transferové platby" symbol="TR" value={params.tr} min={0} max={300} step={10} unit=" mld." accentColor="emerald" hint="Zvyšujú A v pomere +c·TR." onChange={(v) => update('tr', v)} />
                <SliderControl label="Sadzba dôchodkovej dane" symbol="t" value={params.tPct} min={0} max={45} step={1} unit=" %" accentColor="amber" hint="Zmenšuje sklon AD na c·(1 − t) → funguje ako automatický stabilizátor." onChange={(v) => update('tPct', v)} />
              </>
            )}

            {sectors === 4 && (
              <>
                <hr className="border-slate-100" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  3. Zahraničný sektor (Otvorená ekonomika)
                </h3>
                <SliderControl label="Export (vývoz)" symbol="X" value={params.x} min={0} max={700} step={20} unit=" mld." accentColor="emerald" hint="Depreciácia meny zvyšuje X → AD nahor → vyšší produkt Y*." onChange={(v) => update('x', v)} />
                <SliderControl label="Autonómny import" symbol="M_A" value={params.ma} min={0} max={400} step={20} unit=" mld." accentColor="rose" onChange={(v) => update('ma', v)} />
                <SliderControl label="Medzný sklon k dovozu" symbol="m" value={params.m} min={0} max={0.4} step={0.05} displayValue={formatSk(params.m, 2)} accentColor="amber" hint="Časť rastu dôchodku odteká na dovoz (m·Y) → znižuje sklon AD aj multiplikátor α₄." onChange={(v) => update('m', v)} />
              </>
            )}
          </div>

          <ExplainerBox
            title="Ako z Keynesiánskeho kríža vzniká krivka IS?"
            variant="tip"
            badge="Prednáška 3 & 4"
          >
            <p>
              Keď klesne úroková sadzba <strong>r</strong>, vzrastú investície <strong>I</strong> (a v otvorenej ekonomike aj export <strong>X</strong> cez depreciáciu) → krivka <strong>AD</strong> sa posunie nahor → rovnovážny produkt <strong>Y*</strong> vzrastie. Dvojice <code>(Y*, r)</code> potom tvoria klesajúcu krivku <strong>IS</strong>!
            </p>
          </ExplainerBox>
        </div>
      </div>
    </div>
  )
}
