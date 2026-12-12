import React, { useState, useMemo } from 'react'
import { RotateCcw, FastForward, TrendingUp, Flame, Snowflake, Zap } from 'lucide-react'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import {
  DEFAULT_CHART_BOUNDS,
  clipLineToBox,
  createCoordMapper,
  formatSk,
} from '../../components/charts/chartUtils'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'

export interface AsAdState {
  g: number
  t: number
  r: number
  costs: number
  prod: number
  wageAdj: number
}

export const INITIAL_ASAD: AsAdState = {
  g: 0,
  t: 0,
  r: 0,
  costs: 0,
  prod: 0,
  wageAdj: 0,
}

export function computeAsAd(s: AsAdState) {
  const adSlope = -0.9
  const srasSlope = 0.8

  const adShift = 0.8 * s.g - 0.6 * s.t - 8.0 * s.r
  const adIntercept0 = 190
  const adIntercept1 = adIntercept0 + adShift

  const yStar0 = 100
  const yStar1 = 100 + s.prod

  const srasIntercept0 = 20
  const srasIntercept1 = srasIntercept0 + s.costs - srasSlope * s.prod + s.wageAdj

  const y1 = (adIntercept1 - srasIntercept1) / (srasSlope - adSlope)
  const p1 = adIntercept1 + adSlope * y1

  const outputGap = y1 - yStar1
  const deltaY = y1 - 100
  const deltaP = p1 - 100

  return {
    adSlope,
    srasSlope,
    adShift,
    adIntercept0,
    adIntercept1,
    srasIntercept0,
    srasIntercept1,
    yStar0,
    yStar1,
    y0: 100,
    p0: 100,
    y1,
    p1,
    outputGap,
    deltaY,
    deltaP,
  }
}

export const AsAdModule: React.FC = () => {
  const [state, setState] = useState<AsAdState>(INITIAL_ASAD)

  const model = useMemo(() => computeAsAd(state), [state])
  const bounds = DEFAULT_CHART_BOUNDS
  const { toX, toY, clampX, clampY } = createCoordMapper(bounds)

  const updateField = (key: keyof AsAdState, val: number) => {
    setState((prev) => ({ ...prev, [key]: val, wageAdj: key === 'wageAdj' ? val : 0 }))
  }

  const handleLongRunAdjust = () => {
    const targetP = model.adIntercept1 + model.adSlope * model.yStar1
    const neededWageAdj =
      targetP - (model.srasIntercept0 + state.costs - model.srasSlope * state.prod) - model.srasSlope * model.yStar1
    setState((prev) => ({ ...prev, wageAdj: neededWageAdj }))
  }

  const ad0Seg = clipLineToBox(model.adSlope, model.adIntercept0, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)
  const ad1Seg = clipLineToBox(model.adSlope, model.adIntercept1, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)
  const sras0Seg = clipLineToBox(model.srasSlope, model.srasIntercept0, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)
  const sras1Seg = clipLineToBox(model.srasSlope, model.srasIntercept1, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)

  const isStagflation = model.deltaY < -3 && model.deltaP > 3
  const statusInfo = (() => {
    if (isStagflation) {
      return {
        label: 'Stagflácia',
        tone: 'negative' as const,
        sub: 'Súčasný pokles produktu aj rast cien',
      }
    }
    if (model.outputGap > 3) {
      return {
        label: 'Inflačná medzera',
        tone: 'warning' as const,
        sub: 'Ekonomika sa prehrieva (Y > Y*)',
      }
    }
    if (model.outputGap < -3) {
      return {
        label: 'Recesná medzera',
        tone: 'negative' as const,
        sub: 'Nevyužité zdroje a vyššia nezamestnanosť (Y < Y*)',
      }
    }
    return {
      label: 'Dlhodobá rovnováha',
      tone: 'positive' as const,
      sub: 'Ekonomika pracuje na úrovni potenciálu (Y ≈ Y*)',
    }
  })()

  const adShifted = Math.abs(model.adShift) > 0.5
  const srasShifted = Math.abs(model.srasIntercept1 - model.srasIntercept0) > 0.5
  const lrasShifted = Math.abs(state.prod) > 0.5
  const isLongRunAdjusted = Math.abs(state.wageAdj) > 0.5

  const explanation = useMemo(() => {
    const parts: string[] = []
    if (!adShifted && !srasShifted && !lrasShifted) {
      return 'Ekonomika sa nachádza v počiatočnej dlhodobej rovnováhe E₀ (Y = 100, P = 100) presne na krivke potenciálneho produktu LRAS. Posuň niektorý z nástrojov fiškálnej či monetárnej politiky alebo vyber rýchly scenár.'
    }

    if (adShifted) {
      const dir = model.adShift > 0 ? 'doprava (rast agregátneho dopytu)' : 'doľava (pokles agregátneho dopytu)'
      parts.push(`Krivka AD sa posunula ${dir}.`)
    }
    if (lrasShifted) {
      const dir = state.prod > 0 ? 'doprava — rastie potenciálny produkt Y*' : 'doľava — klesá potenciálny produkt Y*'
      parts.push(`Zmena produktivity posunula dlhodobú ponuku LRAS (aj SRAS) ${dir}.`)
    }
    if (Math.abs(state.costs) > 0.5) {
      parts.push(
        state.costs > 0
          ? 'Rast výrobných nákladov (negatívny ponukový šok) posunul krivku SRAS nahor/doľava, čo tlačí cenovú hladinu nahor a tlmí reálny produkt.'
          : 'Pokles výrobných nákladov (pozitívny ponukový šok) posunul krivku SRAS nadol/doprava — ceny klesajú a produkt rastie.'
      )
    }
    if (isLongRunAdjusted) {
      parts.push(
        `Prebehlo dlhodobé prispôsobenie: nominálne mzdy a inflačné očakávania sa upravili, takže SRAS sa posunula na priesečník AD₁ a LRAS. Produkt sa vrátil na potenciál Y* = ${formatSk(model.yStar1)}, no cenová hladina sa ustálila na P = ${formatSk(model.p1)}.`
      )
    } else if (Math.abs(model.outputGap) > 3) {
      parts.push(
        model.outputGap > 0
          ? 'V krátkom období vznikla inflačná medzera (Y₁ > Y*). Klikni na „Simulovať dlhodobé prispôsobenie“, aby si videl, ako rast miezd posunie SRAS nahor späť k LRAS.'
          : 'V krátkom období vznikla recesná medzera (Y₁ < Y*). Vláda môže použiť expanzívnu fiškálnu politiku (+G, −T), centrálna banka znížiť úroky (−r), alebo možno vyčkať na pomalé dlhodobé prispôsobenie miezd.'
      )
    }
    return parts.join(' ')
  }, [adShifted, srasShifted, lrasShifted, model, state.costs, state.prod, isLongRunAdjusted])

  const y1Clamped = clampX(model.y1)
  const p1Clamped = clampY(model.p1)

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-100 text-blue-700">
              Okruhy 1, 2, 3
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Model AS–AD & Stabilizačná politika
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Preskúmaj vplyv fiškálnej politiky (G, T), monetárnej politiky (r) a ponukových šokov na produkt Y a cenovú hladinu P.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setState(INITIAL_ASAD)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset do E₀
        </button>
      </div>

      {/* Quick Scenarios */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setState({ ...INITIAL_ASAD, g: 30, t: -10 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
        >
          <TrendingUp className="w-3.5 h-3.5" />
          Fiškálna expanzia (+G, −T)
        </button>
        <button
          type="button"
          onClick={() => setState({ ...INITIAL_ASAD, r: 3 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors"
        >
          <Snowflake className="w-3.5 h-3.5" />
          Monetárna reštrikcia (+r)
        </button>
        <button
          type="button"
          onClick={() => setState({ ...INITIAL_ASAD, costs: 32 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 transition-colors"
        >
          <Flame className="w-3.5 h-3.5" />
          Ropný šok / Stagflácia
        </button>
        <button
          type="button"
          onClick={() => setState({ ...INITIAL_ASAD, prod: 20 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 transition-colors"
        >
          <Zap className="w-3.5 h-3.5" />
          Technologický pokrok (+Y*)
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <KpiCard
          label="Reálny produkt (Y)"
          value={formatSk(model.y1)}
          delta={`${model.deltaY >= 0 ? '+' : ''}${formatSk(model.deltaY)}`}
          tone={model.deltaY > 1 ? 'positive' : model.deltaY < -1 ? 'negative' : 'neutral'}
          subtext={`Potenciál Y* = ${formatSk(model.yStar1)}`}
        />
        <KpiCard
          label="Cenová hladina (P)"
          value={formatSk(model.p1)}
          delta={`${model.deltaP >= 0 ? '+' : ''}${formatSk(model.deltaP)}`}
          tone={model.deltaP > 3 ? 'warning' : model.deltaP < -3 ? 'indigo' : 'neutral'}
          subtext="Východisková úroveň P₀ = 100"
        />
        <KpiCard
          label="Produkčná medzera"
          value={`${model.outputGap >= 0 ? '+' : ''}${formatSk(model.outputGap)}`}
          tone={
            Math.abs(model.outputGap) <= 3
              ? 'positive'
              : model.outputGap > 3
              ? 'warning'
              : 'negative'
          }
          subtext={
            Math.abs(model.outputGap) <= 3
              ? 'Bez medzery (Y ≈ Y*)'
              : model.outputGap > 3
              ? 'Kladná (prehriatie)'
              : 'Záporná (recesia)'
          }
        />
        <KpiCard
          label="Stav ekonomiky"
          value={statusInfo.label}
          tone={statusInfo.tone}
          subtext={statusInfo.sub}
        />
      </div>

      {/* Main Grid: Chart + Controls */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <BaseSvgChart
            bounds={bounds}
            xLabel="Reálny produkt (Y)"
            yLabel="Cenová hladina (P)"
            xTicks={[0, 50, 100, 150, 200]}
            yTicks={[0, 50, 100, 150, 200]}
            title="Rovnováha v modeli AS–AD"
            subtitle="Prerušované krivky zobrazujú pôvodný stav E₀ pre priame porovnanie."
            legend={[
              { label: 'AD (dopyt)', color: '#2563eb' },
              { label: 'SRAS (krátkodobá ponuka)', color: '#059669' },
              { label: 'LRAS (potenciál Y*)', color: '#7c3aed', dashed: true },
              { label: 'Pôvodný stav (E₀)', color: '#94a3b8', dashed: true },
            ]}
          >
            {/* Output gap shaded region */}
            {Math.abs(model.outputGap) > 2 && (
              <rect
                x={Math.min(toX(y1Clamped), toX(model.yStar1))}
                y={bounds.padTop}
                width={Math.abs(toX(y1Clamped) - toX(model.yStar1))}
                height={bounds.height - bounds.padTop - bounds.padBottom}
                fill={model.outputGap > 0 ? 'rgba(245, 158, 11, 0.12)' : 'rgba(244, 63, 94, 0.10)'}
              />
            )}

            {/* Baseline Ghost Curves */}
            {ad0Seg && (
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
            {sras0Seg && (
              <line
                x1={toX(sras0Seg.x1)}
                y1={toY(sras0Seg.y1)}
                x2={toX(sras0Seg.x2)}
                y2={toY(sras0Seg.y2)}
                stroke="#6ee7b7"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            )}

            {/* LRAS0 Ghost if shifted */}
            {lrasShifted && (
              <line
                x1={toX(model.yStar0)}
                y1={bounds.padTop}
                x2={toX(model.yStar0)}
                y2={bounds.height - bounds.padBottom}
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            )}

            {/* Current LRAS */}
            <line
              x1={toX(model.yStar1)}
              y1={bounds.padTop}
              x2={toX(model.yStar1)}
              y2={bounds.height - bounds.padBottom}
              stroke="#7c3aed"
              strokeWidth="2.5"
              strokeDasharray="7 5"
            />
            <text
              x={toX(model.yStar1) + 6}
              y={bounds.padTop + 16}
              className="fill-violet-700 text-[12px] font-bold"
            >
              LRAS{lrasShifted ? '₁' : ''} (Y*)
            </text>

            {/* Current AD */}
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
                  x={Math.min(toX(ad1Seg.x2) - 24, bounds.width - bounds.padRight - 28)}
                  y={Math.max(toY(ad1Seg.y2) - 8, bounds.padTop + 18)}
                  className="fill-blue-700 text-[12px] font-bold"
                >
                  AD{adShifted ? '₁' : '₀'}
                </text>
              </>
            )}

            {/* Current SRAS */}
            {sras1Seg && (
              <>
                <line
                  x1={toX(sras1Seg.x1)}
                  y1={toY(sras1Seg.y1)}
                  x2={toX(sras1Seg.x2)}
                  y2={toY(sras1Seg.y2)}
                  stroke="#059669"
                  strokeWidth="3"
                />
                <text
                  x={Math.min(toX(sras1Seg.x2) - 42, bounds.width - bounds.padRight - 42)}
                  y={Math.max(toY(sras1Seg.y2) + 16, bounds.padTop + 20)}
                  className="fill-emerald-700 text-[12px] font-bold"
                >
                  SRAS{srasShifted ? '₁' : '₀'}
                </text>
              </>
            )}

            {/* Baseline Equilibrium E0 */}
            <circle
              cx={toX(model.y0)}
              cy={toY(model.p0)}
              r="5"
              fill="#ffffff"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="2 2"
            />
            <text
              x={toX(model.y0) - 18}
              y={toY(model.p0) - 9}
              className="fill-slate-500 text-[11px] font-bold"
            >
              E₀
            </text>

            {/* Projection lines for E1 */}
            <line
              x1={toX(y1Clamped)}
              y1={toY(p1Clamped)}
              x2={toX(y1Clamped)}
              y2={bounds.height - bounds.padBottom}
              stroke="#4f46e5"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1={bounds.padLeft}
              y1={toY(p1Clamped)}
              x2={toX(y1Clamped)}
              y2={toY(p1Clamped)}
              stroke="#4f46e5"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* Current Equilibrium E1 */}
            <circle
              cx={toX(y1Clamped)}
              cy={toY(p1Clamped)}
              r="6.5"
              fill="#4f46e5"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text
              x={toX(y1Clamped) + 10}
              y={toY(p1Clamped) - 10}
              className="fill-indigo-900 text-[12px] font-extrabold"
            >
              E₁ ({formatSk(model.y1, 0)}; {formatSk(model.p1, 0)})
            </text>
          </BaseSvgChart>

          <ExplainerBox
            title="Ekonomická interpretácia zmeny"
            variant={isStagflation ? 'warning' : isLongRunAdjusted ? 'success' : 'info'}
            badge={isLongRunAdjusted ? 'Dlhé obdobie' : 'Krátke obdobie'}
          >
            <p>{explanation}</p>
          </ExplainerBox>
        </div>

        {/* Control Panel */}
        <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Nástroje dopytovej politiky (posun AD)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Fiškálna politika (vláda) a monetárna politika (centrálna banka)
            </p>
          </div>

          <div className="space-y-4">
            <SliderControl
              label="Vládne výdavky"
              symbol="G"
              value={state.g}
              min={-40}
              max={40}
              step={2}
              accentColor="blue"
              hint="Rast G posúva AD doprava (fiškálna expanzia)."
              onChange={(v) => updateField('g', v)}
            />
            <SliderControl
              label="Dane"
              symbol="T"
              value={state.t}
              min={-40}
              max={40}
              step={2}
              accentColor="blue"
              hint="Vyššie dane znižujú disponibilný dôchodok → AD doľava."
              onChange={(v) => updateField('t', v)}
            />
            <SliderControl
              label="Úroková sadzba centrálnej banky"
              symbol="r"
              value={state.r}
              min={-4}
              max={4}
              step={0.5}
              unit=" p.b."
              accentColor="blue"
              hint="Vyššie úroky zdražujú úvery a investície → AD doľava."
              onChange={(v) => updateField('r', v)}
            />
          </div>

          <hr className="border-slate-100" />

          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Ponukové faktory (posun SRAS / LRAS)
            </h3>
          </div>

          <div className="space-y-4">
            <SliderControl
              label="Výrobné náklady (energie, mzdy)"
              symbol="SRAS"
              value={state.costs}
              min={-40}
              max={40}
              step={2}
              accentColor="emerald"
              hint="Rast nákladov posúva SRAS nahor/doľava (riziko stagflácie)."
              onChange={(v) => updateField('costs', v)}
            />
            <SliderControl
              label="Produktivita & Technológie"
              symbol="LRAS"
              value={state.prod}
              min={-25}
              max={25}
              step={5}
              accentColor="violet"
              hint="Dlhodobý rast produktivity posúva LRAS aj SRAS doprava."
              onChange={(v) => updateField('prod', v)}
            />
          </div>

          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              disabled={Math.abs(model.outputGap) < 1}
              onClick={handleLongRunAdjust}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-violet-600 hover:bg-violet-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <FastForward className="w-4 h-4" />
              Simulovať dlhodobé prispôsobenie (SRAS → LRAS)
            </button>
            <p className="text-[11px] text-slate-500 mt-1.5 text-center">
              Ukáže samoregulačný mechanizmus miezd v dlhom období, kým Y₁ nedosiahne Y*.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
