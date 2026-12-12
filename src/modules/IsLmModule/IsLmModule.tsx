import React, { useState, useMemo } from 'react'
import { RotateCcw, Layers, Coins, Landmark, AlertCircle } from 'lucide-react'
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

export interface IsLmState {
  g: number
  t: number
  m: number
  p: number
}

export const INITIAL_ISLM: IsLmState = {
  g: 0,
  t: 0,
  m: 0,
  p: 0,
}

export const ISLM_BOUNDS: ChartBounds = {
  width: 560,
  height: 420,
  padLeft: 64,
  padRight: 32,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 200,
  minY: 0,
  maxY: 12,
}

export function computeIsLm(s: IsLmState) {
  const isSlope = -0.05
  const lmSlope = 0.05

  const isShiftY = 0.9 * s.g - 0.65 * s.t
  const lmShiftY = 0.9 * s.m - 0.8 * s.p

  const isIntercept0 = 10
  const isIntercept1 = isIntercept0 - isSlope * isShiftY // 10 + 0.05 * isShiftY

  const lmIntercept0 = 0
  const lmIntercept1 = lmIntercept0 - lmSlope * lmShiftY // -0.05 * lmShiftY

  const y1 = 100 + 0.5 * isShiftY + 0.5 * lmShiftY
  const r1 = 5 + 0.025 * isShiftY - 0.025 * lmShiftY

  const deltaY = y1 - 100
  const deltaR = r1 - 5

  // Pure multiplier output without interest rate increase (horizontal IS shift at r0=5)
  const yNoCrowdingOut = 100 + isShiftY
  // Crowding out occurs when fiscal expansion raises r above r0 and reduces private investment
  const hasCrowdingOut = isShiftY > 2 && deltaR > 0.1
  const crowdingOutAmount = hasCrowdingOut ? Math.max(0, yNoCrowdingOut - y1) : 0

  // Private investment index (baseline = 50, sensitive to interest rate)
  const investment = Math.max(0, 50 - 8 * deltaR)
  const deltaInvestment = investment - 50

  const fxPressure =
    deltaR > 0.15
      ? 'Apreciácia (posilnenie meny)'
      : deltaR < -0.15
      ? 'Depreciácia (oslabenie meny)'
      : 'Neutrálny tlak'

  return {
    isSlope,
    lmSlope,
    isShiftY,
    lmShiftY,
    isIntercept0,
    isIntercept1,
    lmIntercept0,
    lmIntercept1,
    y0: 100,
    r0: 5,
    y1,
    r1,
    deltaY,
    deltaR,
    yNoCrowdingOut,
    hasCrowdingOut,
    crowdingOutAmount,
    investment,
    deltaInvestment,
    fxPressure,
  }
}

export const IsLmModule: React.FC = () => {
  const [state, setState] = useState<IsLmState>(INITIAL_ISLM)
  const [economyMode, setEconomyMode] = useState<'closed' | 'open-float' | 'open-fixed'>('closed')
  const [showDiseq, setShowDiseq] = useState<boolean>(false)

  const baseModel = useMemo(() => computeIsLm(state), [state])
  const model = useMemo(() => {
    if (economyMode === 'closed') return baseModel

    // Small open economy with perfect capital mobility (r = r_W = 5.0%):
    // - Floating rate: fiscal policy (+IS) triggers r > r_W -> capital inflow -> appreciation -> NX falls -> IS shifts BACK to original Y (fiscal ineffective); monetary policy (+LM) triggers r < r_W -> capital outflow -> depreciation -> NX rises -> IS shifts RIGHT to intersect LM at r = r_W (monetary super effective!).
    // - Fixed rate: fiscal policy (+IS) triggers r > r_W -> CB must buy FX / expand M -> LM shifts RIGHT to intersect IS at r = r_W (fiscal super effective!); monetary policy (+LM) triggers r < r_W -> CB must sell FX / contract M -> LM returns to original (monetary ineffective!).
    const rW = 5.0
    if (economyMode === 'open-float') {
      const yFinal = 100 + baseModel.lmShiftY // At r = 5, LM1 gives Y = 100 + lmShiftY
      const effectiveIsShift = baseModel.lmShiftY
      return {
        ...baseModel,
        isIntercept1: 10 + 0.05 * effectiveIsShift,
        y1: yFinal,
        r1: rW,
        deltaY: yFinal - 100,
        deltaR: 0,
        hasCrowdingOut: false,
        crowdingOutAmount: 0,
        fxPressure:
          baseModel.deltaR > 0.1
            ? 'Apreciácia meny (vytlačila NX!)'
            : baseModel.deltaR < -0.1
            ? 'Depreciácia meny (podporila NX!)'
            : 'Kurz stabilný (r = r_W)',
      }
    }

    // open-fixed: CB accommodates LM so r stays at r_W = 5.0
    const yFinal = 100 + baseModel.isShiftY
    const effectiveLmShift = baseModel.isShiftY
    return {
      ...baseModel,
      lmIntercept1: -0.05 * effectiveLmShift,
      y1: yFinal,
      r1: rW,
      deltaY: yFinal - 100,
      deltaR: 0,
      hasCrowdingOut: false,
      crowdingOutAmount: 0,
      fxPressure:
        baseModel.isShiftY > 2
          ? 'Intervencia ČNB: nákup devíz (+M) na udržanie kurzu'
          : baseModel.isShiftY < -2
          ? 'Intervencia ČNB: predaj devíz (−M) na udržanie kurzu'
          : 'Fixný kurz bez zásahu (r = r_W)',
    }
  }, [baseModel, economyMode])

  const bounds = ISLM_BOUNDS
  const { toX, toY, clampX, clampY } = createCoordMapper(bounds)

  const is0Seg = clipLineToBox(model.isSlope, model.isIntercept0, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)
  const is1Seg = clipLineToBox(model.isSlope, model.isIntercept1, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)
  const lm0Seg = clipLineToBox(model.lmSlope, model.lmIntercept0, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)
  const lm1Seg = clipLineToBox(model.lmSlope, model.lmIntercept1, bounds.minX, bounds.maxX, bounds.minY, bounds.maxY)

  const isShifted = Math.abs(model.isShiftY) > 0.5
  const lmShifted = Math.abs(model.lmShiftY) > 0.5
  const isCoordinatedMix = model.isShiftY > 5 && model.lmShiftY > 5 && Math.abs(model.deltaR) <= 0.4

  const explanation = useMemo(() => {
    if (economyMode === 'open-float') {
      if (!isShifted && !lmShifted) {
        return 'Malá otvorená ekonomika s plávajúcim kurzom a dokonalou mobilitou kapitálu (BP: r = r_W = 5 %). Vyskúšaj reštriktívnu monetárnu politiku (−M, Skúška #16) alebo fiškálnu expanziu (+G)!'
      }
      if (lmShifted && !isShifted) {
        return model.lmShiftY < 0
          ? 'SKÚŠKA #16 (Reštriktívna monetárna politika v otvorenej ek.): Pokles M (napr. predaj dlhopisov, zvýšenie repo sadzby alebo PMR) posúva LM doľava → tlak na rast r > r_W → prílev zahraničného kapitálu → APRECIÁCIA domácej meny → pokles čistého vývozu NX → posun krivky IS doľava! Výsledkom je výrazný pokles produktu Y pri návrate r = r_W.'
          : 'Expanzívna monetárna politika (+M) v plávajúcom kurze je VYSOKO ÚČINNÁ: pokles r < r_W vyvolá odliv kapitálu → DEPRECIÁCIU meny → rast čistého exportu NX → krivka IS sa posunie doprava a produkt Y silne vzrastie!'
      }
      return 'V plávajúcom kurze je čistá fiškálna expanzia (+G) NEÚČINNÁ: posun IS doprava tlačí r > r_W → prílev kapitálu → apreciácia meny → pokles NX posunie IS späť na pôvodný produkt (úplné vytlačenie čistého exportu)!'
    }

    if (economyMode === 'open-fixed') {
      if (!isShifted && !lmShifted) {
        return 'Malá otvorená ekonomika s FIXNÝM kurzom (BP: r = r_W = 5 %). Centrálna banka musí prispôsobovať peňažnú zásobu M, aby udržala pevný kurz!'
      }
      if (isShifted) {
        return 'Vo FIXNOM kurze je fiškálna politika VYSOKO ÚČINNÁ: posun IS doprava vytvorí tlak na r > r_W a apreciáciu meny → centrálna banka musí nakupovať devízy a zvyšovať M → LM sa posunie doprava a zosilní rast produktu bez vytláčania!'
      }
      return 'Vo FIXNOM kurze je samostatná monetárna politika NEÚČINNÁ: ak CB zmení M, tlak na zmenu kurzu ju prinúti intervenovať opačne a vrátiť LM do pôvodnej polohy!'
    }

    if (!isShifted && !lmShifted) {
      return 'Trh statkov (IS) a trh peňazí (LM) sú v počiatočnej rovnováhe E₀ (Y = 100, r = 5,0 %). Vyskúšaj fiškálnu expanziu (+G) a sleduj vznik efektu vytláčania (crowding-out), alebo ho eliminuj koordinovanou monetárnou expanziou (+M).'
    }

    const lines: string[] = []
    if (isShifted) {
      lines.push(
        model.isShiftY > 0
          ? 'Fiškálna expanzia posunula krivku IS doprava, čím sa zvýšil dopyt po produkte aj transakčný dopyt po peniazoch.'
          : 'Fiškálna reštrikcia posunula krivku IS doľava — klesá agregátny dopyt aj tlak na úrokové miery.'
      )
    }
    if (lmShifted) {
      lines.push(
        model.lmShiftY > 0
          ? 'Rast reálnej peňažnej zásoby (M/P) posunul krivku LM doprava/nadol, čo znižuje úrokovú mieru a podporuje súkromné investície.'
          : 'Pokles reálnej peňažnej zásoby (nižší M alebo vyššia cenová hladina P) posunul krivku LM doľava/nahor, čo zdražuje úvery.'
      )
    }
    if (model.hasCrowdingOut) {
      lines.push(
        `DETEKOVANÝ EFEKT VYTLÁČANIA (Crowding-out): Bez rastu úrokov by produkt vzrástol až na ${formatSk(model.yNoCrowdingOut)}, no rast úrokovej miery na ${formatSk(model.r1)} % utlmil súkromné investície (o ${formatSk(Math.abs(model.deltaInvestment))} b.) a znížil čistý prínos o ${formatSk(model.crowdingOutAmount)} bodov.`
      )
    }
    if (isCoordinatedMix) {
      lines.push(
        'Koordinovaný policy mix: Centrálna banka akomodovala fiškálnu expanziu zvýšením peňažnej zásoby M, takže úroková miera zostala stabilná a efekt vytláčania bol eliminovaný!'
      )
    }
    return lines.join(' ')
  }, [economyMode, isShifted, lmShifted, model, isCoordinatedMix])

  const y1C = clampX(model.y1)
  const r1C = clampY(model.r1)
  const yNoCoC = clampX(model.yNoCrowdingOut)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700">
              Okruhy 2, 3
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Model IS–LM & Efekt vytláčania
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Súčasná rovnováha na trhu statkov (IS) a trhu peňazí (LM), vplyv na súkromné investície a menový kurz.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setState(INITIAL_ISLM)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset do E₀
        </button>
      </div>

      {/* Economy Mode & Quick Scenarios */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-3 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'closed', label: 'Uzavretá ekonomika (IS–LM)' },
              { id: 'open-float', label: 'Otvorená · Plávajúci kurz (IS–LM–BP)' },
              { id: 'open-fixed', label: 'Otvorená · Fixný kurz (IS–LM–BP)' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setEconomyMode(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                economyMode === m.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer px-2">
          <input
            type="checkbox"
            checked={showDiseq}
            onChange={(e) => setShowDiseq(e.target.checked)}
            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          Zobraziť 6 bodov nerovnováhy A–F (Cv. 5.3)
        </label>
      </div>

      {/* Quick Scenarios */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setEconomyMode('open-float')
            setState({ g: 0, t: 0, m: -30, p: 0 })
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-violet-50 text-violet-800 border border-violet-200 hover:bg-violet-100 transition-colors"
        >
          Var F / Skúška #16: Mon. reštrikcia (flex. kurz)
        </button>
        <button
          type="button"
          onClick={() => {
            setEconomyMode('open-fixed')
            setState({ g: 30, t: 0, m: 0, p: 0 })
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors"
        >
          Var A & G: Expanzia / Cla (fixný kurz → účinné!)
        </button>
        <button
          type="button"
          onClick={() => setState({ g: 34, t: 0, m: 0, p: 0 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors"
        >
          <Landmark className="w-3.5 h-3.5" />
          Fiškálna expanzia (+G)
        </button>
        <button
          type="button"
          onClick={() => setState({ g: 0, t: 0, m: 32, p: 0 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors"
        >
          <Coins className="w-3.5 h-3.5" />
          Monetárna expanzia (+M)
        </button>
        <button
          type="button"
          onClick={() => setState({ g: 30, t: 0, m: 30, p: 0 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100 transition-colors"
        >
          <Layers className="w-3.5 h-3.5" />
          Koordinovaný mix (+G, +M)
        </button>
        <button
          type="button"
          onClick={() => setState({ g: 0, t: 0, m: 0, p: 25 })}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100 transition-colors"
        >
          <AlertCircle className="w-3.5 h-3.5" />
          Rast cenovej hladiny (+P)
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <KpiCard
          label="Produkt (Y)"
          value={formatSk(model.y1)}
          delta={`${model.deltaY >= 0 ? '+' : ''}${formatSk(model.deltaY)}`}
          tone={model.deltaY > 1 ? 'positive' : model.deltaY < -1 ? 'negative' : 'neutral'}
          subtext="Východiskový bod Y₀ = 100"
        />
        <KpiCard
          label="Úroková miera (r)"
          value={`${formatSk(model.r1, 2)} %`}
          delta={`${model.deltaR >= 0 ? '+' : ''}${formatSk(model.deltaR, 2)} p.b.`}
          tone={model.deltaR > 0.2 ? 'warning' : model.deltaR < -0.2 ? 'positive' : 'neutral'}
          subtext="Rovnovážna úroková sadzba"
        />
        <KpiCard
          label="Súkromné investície (I)"
          value={formatSk(model.investment)}
          delta={`${model.deltaInvestment >= 0 ? '+' : ''}${formatSk(model.deltaInvestment)}`}
          tone={
            model.deltaInvestment < -1
              ? 'negative'
              : model.deltaInvestment > 1
              ? 'positive'
              : 'neutral'
          }
          subtext={model.hasCrowdingOut ? 'Vytláčané vyššími úrokmi!' : 'Citlivé na zmenu r'}
        />
        <KpiCard
          label="Tlak na menový kurz"
          value={model.deltaR > 0.15 ? 'Posilnenie' : model.deltaR < -0.15 ? 'Oslabenie' : 'Stabilný'}
          tone={model.deltaR > 0.15 ? 'indigo' : model.deltaR < -0.15 ? 'warning' : 'neutral'}
          subtext={model.fxPressure}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <BaseSvgChart
            bounds={bounds}
            xLabel="Reálny produkt (Y)"
            yLabel="Úroková miera (r v %)"
            xTicks={[0, 50, 100, 150, 200]}
            yTicks={[0, 2, 4, 6, 8, 10, 12]}
            formatYTick={(v) => `${v}%`}
            title="Rovnováha v modeli IS–LM"
            subtitle="Pri fiškálnej expanzii (+G) červená šípka znázorňuje efekt vytláčania."
            legend={[
              { label: 'IS (trh statkov)', color: '#4f46e5' },
              { label: 'LM (trh peňazí)', color: '#d97706' },
              { label: 'Pôvodný stav (E₀)', color: '#94a3b8', dashed: true },
            ]}
          >
            {/* Ghost IS0 and LM0 */}
            {is0Seg && (
              <line
                x1={toX(is0Seg.x1)}
                y1={toY(is0Seg.y1)}
                x2={toX(is0Seg.x2)}
                y2={toY(is0Seg.y2)}
                stroke="#a5b4fc"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            )}
            {lm0Seg && (
              <line
                x1={toX(lm0Seg.x1)}
                y1={toY(lm0Seg.y1)}
                x2={toX(lm0Seg.x2)}
                y2={toY(lm0Seg.y2)}
                stroke="#fcd34d"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            )}

            {/* Crowding-out visual bracket */}
            {model.hasCrowdingOut && yNoCoC > y1C + 2 && (
              <g>
                <line
                  x1={toX(yNoCoC)}
                  y1={toY(model.r0)}
                  x2={toX(yNoCoC)}
                  y2={bounds.height - bounds.padBottom}
                  stroke="#f43f5e"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <rect
                  x={toX(y1C)}
                  y={bounds.height - bounds.padBottom - 26}
                  width={Math.max(0, toX(yNoCoC) - toX(y1C))}
                  height="20"
                  fill="rgba(244, 63, 94, 0.14)"
                  stroke="#f43f5e"
                  strokeWidth="1"
                  rx="3"
                />
                <text
                  x={(toX(y1C) + toX(yNoCoC)) / 2}
                  y={bounds.height - bounds.padBottom - 12}
                  textAnchor="middle"
                  className="fill-rose-700 text-[10px] font-bold"
                >
                  Vytlačenie
                </text>
              </g>
            )}

            {/* Current IS */}
            {is1Seg && (
              <>
                <line
                  x1={toX(is1Seg.x1)}
                  y1={toY(is1Seg.y1)}
                  x2={toX(is1Seg.x2)}
                  y2={toY(is1Seg.y2)}
                  stroke="#4f46e5"
                  strokeWidth="3"
                />
                <text
                  x={Math.min(toX(is1Seg.x2) - 24, bounds.width - bounds.padRight - 26)}
                  y={Math.max(toY(is1Seg.y2) - 8, bounds.padTop + 18)}
                  className="fill-indigo-700 text-[12px] font-bold"
                >
                  IS{isShifted ? '₁' : '₀'}
                </text>
              </>
            )}

            {/* Current LM */}
            {lm1Seg && (
              <>
                <line
                  x1={toX(lm1Seg.x1)}
                  y1={toY(lm1Seg.y1)}
                  x2={toX(lm1Seg.x2)}
                  y2={toY(lm1Seg.y2)}
                  stroke="#d97706"
                  strokeWidth="3"
                />
                <text
                  x={Math.min(toX(lm1Seg.x2) - 28, bounds.width - bounds.padRight - 30)}
                  y={Math.max(toY(lm1Seg.y2) + 16, bounds.padTop + 18)}
                  className="fill-amber-700 text-[12px] font-bold"
                >
                  LM{lmShifted ? '₁' : '₀'}
                </text>
              </>
            )}

            {/* BP = r_W horizontal line in open economy */}
            {economyMode !== 'closed' && (
              <>
                <line
                  x1={bounds.padLeft}
                  y1={toY(5)}
                  x2={bounds.width - bounds.padRight}
                  y2={toY(5)}
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                />
                <text
                  x={bounds.width - bounds.padRight - 6}
                  y={toY(5) - 7}
                  textAnchor="end"
                  className="fill-violet-700 text-[11px] font-bold"
                >
                  BP (r = r_W = 5%)
                </text>
              </>
            )}

            {/* 6 Disequilibrium Points A-F (Exercise 5, Task 3) */}
            {showDiseq && (
              <g>
                {[
                  { id: 'A', x: 145, y: 7.25, label: 'A (LM ok, S_Y>D_Y)' },
                  { id: 'B', x: 65, y: 3.25, label: 'B (LM ok, D_Y>S_Y)' },
                  { id: 'C', x: 115, y: 8.5, label: 'C (S_Y>D_Y, S_M>D_M)' },
                  { id: 'D', x: 60, y: 7.0, label: 'D (IS ok, S_M>D_M)' },
                  { id: 'E', x: 115, y: 2.2, label: 'E (D_Y>S_Y, D_M>S_M)' },
                  { id: 'F', x: 55, y: 5.5, label: 'F (S_M>D_M, D_Y>S_Y)' },
                ].map((pt) => (
                  <g key={pt.id}>
                    <circle cx={toX(pt.x)} cy={toY(pt.y)} r="4.5" fill="#e11d48" stroke="#fff" strokeWidth="1.5" />
                    <text x={toX(pt.x) + 6} y={toY(pt.y) + 3} className="fill-rose-800 text-[9.5px] font-bold">
                      {pt.id}
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* E0 Ghost Point */}
            <circle
              cx={toX(model.y0)}
              cy={toY(model.r0)}
              r="5"
              fill="#ffffff"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="2 2"
            />
            <text
              x={toX(model.y0) - 20}
              y={toY(model.r0) - 8}
              className="fill-slate-500 text-[11px] font-bold"
            >
              E₀
            </text>

            {/* E1 projections */}
            <line
              x1={toX(y1C)}
              y1={toY(r1C)}
              x2={toX(y1C)}
              y2={bounds.height - bounds.padBottom}
              stroke="#2563eb"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <line
              x1={bounds.padLeft}
              y1={toY(r1C)}
              x2={toX(y1C)}
              y2={toY(r1C)}
              stroke="#2563eb"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* E1 Point */}
            <circle
              cx={toX(y1C)}
              cy={toY(r1C)}
              r="6.5"
              fill="#2563eb"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text
              x={toX(y1C) + 10}
              y={toY(r1C) - 10}
              className="fill-blue-900 text-[12px] font-extrabold"
            >
              E₁ ({formatSk(model.y1, 0)}; {formatSk(model.r1, 1)}%)
            </text>
          </BaseSvgChart>

          <ExplainerBox
            title={
              model.hasCrowdingOut
                ? 'Detekovaný efekt vytláčania (Crowding-out)'
                : isCoordinatedMix
                ? 'Úspešný koordinovaný Policy Mix'
                : 'Analýza rovnováhy IS–LM'
            }
            variant={model.hasCrowdingOut ? 'warning' : isCoordinatedMix ? 'success' : 'info'}
            badge={model.hasCrowdingOut ? 'Skúškový chyták' : undefined}
          >
            <p>{explanation}</p>
          </ExplainerBox>
        </div>

        {/* Controls */}
        <div className="xl:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Fiškálna politika (posun IS)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Rozhodnutia vlády a parlamentu</p>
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
              hint="Rast G posúva IS doprava → rast Y aj rast úrokovej miery r."
              onChange={(v) => setState((prev) => ({ ...prev, g: v }))}
            />
            <SliderControl
              label="Dane"
              symbol="T"
              value={state.t}
              min={-40}
              max={40}
              step={2}
              accentColor="blue"
              hint="Zníženie daní (−T) zvyšuje spotrebu a posúva IS doprava."
              onChange={(v) => setState((prev) => ({ ...prev, t: v }))}
            />
          </div>

          <hr className="border-slate-100" />

          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
              Monetárna sféra (posun LM)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Reálna peňažná zásoba je daná pomerom M / P
            </p>
          </div>

          <div className="space-y-4">
            <SliderControl
              label="Peňažná zásoba"
              symbol="M"
              value={state.m}
              min={-40}
              max={40}
              step={2}
              accentColor="amber"
              hint="Nákup dlhopisov centrálnou bankou zvyšuje M → LM doprava."
              onChange={(v) => setState((prev) => ({ ...prev, m: v }))}
            />
            <SliderControl
              label="Cenová hladina"
              symbol="P"
              value={state.p}
              min={-30}
              max={30}
              step={2}
              accentColor="rose"
              hint="Vyššie ceny P znižujú reálnu zásobu peňazí M/P → LM doľava."
              onChange={(v) => setState((prev) => ({ ...prev, p: v }))}
            />
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600 space-y-1.5">
            <div className="font-bold text-slate-800">Prepojenie na kurz (otvorená ekonomika):</div>
            <p>
              Vyššia úroková miera <span className="font-mono font-semibold">r</span> láka zahraničný kapitál → rastie dopyt po domácej mene → tlak na{' '}
              <span className="font-semibold text-indigo-700">apreciáciu</span>, čo mierne brzdí čistý export.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
