import React, { useState } from 'react'
import { RotateCcw, Layers, TrendingUp, Landmark, Coins } from 'lucide-react'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import {
  ChartBounds,
  clipLineToBox,
  createCoordMapper,
  formatSk,
} from '../../components/charts/chartUtils'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'
import { KpiCard } from '../../components/layout/KpiCard'

type ShockType = 'fiscal-exp' | 'invest-exp' | 'monetary-exp' | 'fiscal-rest'

const MINI_KC: ChartBounds = {
  width: 440,
  height: 320,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 200,
  minY: 0,
  maxY: 200,
}

const MINI_MM: ChartBounds = {
  width: 440,
  height: 320,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 100,
  minY: 0,
  maxY: 12,
}

const MINI_ISLM: ChartBounds = {
  width: 440,
  height: 320,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 200,
  minY: 0,
  maxY: 12,
}

const MINI_LF: ChartBounds = {
  width: 440,
  height: 320,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 100,
  minY: 0,
  maxY: 12,
}

const MINI_ASAD: ChartBounds = {
  width: 440,
  height: 320,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 200,
  minY: 0,
  maxY: 200,
}

export const FourGraphCascadeModule: React.FC = () => {
  const [shock, setShock] = useState<ShockType>('fiscal-exp')
  const [intensity, setIntensity] = useState<number>(30) // 0 to 40
  const [fourthChart, setFourthChart] = useState<'loanable' | 'asad'>('loanable')

  const isFiscalExp = shock === 'fiscal-exp'
  const isInvestExp = shock === 'invest-exp'
  const isMonetaryExp = shock === 'monetary-exp'
  const isFiscalRest = shock === 'fiscal-rest'

  // Signed demand shift in IS-LM Y-units
  const isShiftY = isFiscalExp || isInvestExp ? intensity * 1.2 : isFiscalRest ? -intensity * 1.2 : 0
  const lmShiftY = isMonetaryExp ? intensity * 1.2 : 0

  // Baseline E0: Y0 = 100, r0 = 5.0%
  // Pure multiplier output (at fixed r0 = 5%): Y_mult = 100 + isShiftY
  const yMult = 100 + isShiftY
  // Actual IS-LM equilibrium:
  const y1 = 100 + 0.5 * isShiftY + 0.5 * lmShiftY
  const r1 = 5.0 + 0.025 * isShiftY - 0.025 * lmShiftY

  const multEffect = isShiftY
  const crowdingOut = isShiftY !== 0 ? yMult - y1 : 0 // positive on expansion, negative on restriction
  const totalEffect = y1 - 100

  // 1. Keynesian Cross: AD0 = 40 + 0.6*Y (eq at Y=100)
  // Shift in autonomous spending ΔA = 0.4 * isShiftY (so pure multiplier ΔY = ΔA / 0.4 = isShiftY!)
  // For monetary expansion, lower r stimulates I -> shifts AD up by 0.4 * totalEffect
  const deltaA = isMonetaryExp ? 0.4 * totalEffect : 0.4 * isShiftY
  const deltaAFinal = 0.4 * totalEffect // after crowding out of I(r)
  const kcMap = createCoordMapper(MINI_KC)
  const kc45 = clipLineToBox(1, 0, 0, 200, 0, 200)
  const kcAd0 = clipLineToBox(0.6, 40, 0, 200, 0, 200)
  const kcAdPure = clipLineToBox(0.6, 40 + deltaA, 0, 200, 0, 200)
  const kcAdFinal = clipLineToBox(0.6, 40 + deltaAFinal, 0, 200, 0, 200)

  // 2. Money Market: Ms0 = 50, Md0: r = 10 - 0.1*M (eq at M=50, r=5)
  const ms1 = 50 + (isMonetaryExp ? intensity * 0.7 : 0)
  const mdShiftR = (y1 - 100) * 0.05 // higher Y shifts Md right/up
  const mmMap = createCoordMapper(MINI_MM)
  const md0 = clipLineToBox(-0.1, 10, 0, 100, 0, 12)
  const md1 = clipLineToBox(-0.1, 10 + mdShiftR, 0, 100, 0, 12)
  const rMm = 10 + mdShiftR - 0.1 * ms1

  // 3. IS-LM: IS0: r = 10 - 0.05*Y, LM0: r = 0.05*Y
  const islmMap = createCoordMapper(MINI_ISLM)
  const is0 = clipLineToBox(-0.05, 10, 0, 200, 0, 12)
  const is1 = clipLineToBox(-0.05, 10 + 0.05 * isShiftY, 0, 200, 0, 12)
  const lm0 = clipLineToBox(0.05, 0, 0, 200, 0, 12)
  const lm1 = clipLineToBox(0.05, -0.05 * lmShiftY, 0, 200, 0, 12)

  // 4A. Loanable Funds (closed): S0: r = 0.1*Q (eq at Q=50, r=5), I0: r = 10 - 0.1*Q
  const lfSshift = isFiscalExp ? -intensity * 0.55 : isFiscalRest ? intensity * 0.55 : 0
  const lfIshift = isInvestExp ? intensity * 0.55 : 0
  const lfMap = createCoordMapper(MINI_LF)
  const lfS0 = clipLineToBox(0.1, 0, 0, 100, 0, 12)
  const lfS1 = clipLineToBox(0.1, -0.1 * lfSshift, 0, 100, 0, 12)
  const lfI0 = clipLineToBox(-0.1, 10, 0, 100, 0, 12)
  const lfI1 = clipLineToBox(-0.1, 10 + 0.1 * lfIshift, 0, 100, 0, 12)
  const lfQ1 = 50 + 0.5 * lfSshift + 0.5 * lfIshift
  const lfR1 = 5 - 0.05 * lfSshift + 0.05 * lfIshift

  // 4B. AS-AD (short run): AD0: P = 190 - 0.9*Y, SRAS0: P = 20 + 0.8*Y
  const asadShift = totalEffect * 1.4
  const asadMap = createCoordMapper(MINI_ASAD)
  const asadAd0 = clipLineToBox(-0.9, 190, 0, 200, 0, 200)
  const asadAd1 = clipLineToBox(-0.9, 190 + asadShift, 0, 200, 0, 200)
  const asadSras0 = clipLineToBox(0.8, 20, 0, 200, 0, 200)
  const asadY1 = (170 + asadShift) / 1.7
  const asadP1 = 190 + asadShift - 0.9 * asadY1

  const shockSummary: Record<ShockType, { title: string; steps: string[] }> = {
    'fiscal-exp': {
      title: 'Fiškálna expanzia (+G) — Presne Úloha 7 vo Variantoch A, B, D, G!',
      steps: [
        '1. Keynesiánsky kríž: AD sa posunie nahor o ΔG → čistý multiplikačný efekt by posunul produkt až na Y_mult.',
        '2. Trh peňazí: rast dôchodu Y zvyšuje transakčný dopyt po peniazoch (Md doprava) → pri fixnej M/P rastie úroková miera r.',
        '3. IS–LM: IS doprava → rast r čiastočne vytlačí súkromné investície I(r) → výsledný celkový efekt ΔY je menší než čistý multiplikačný efekt.',
        '4. Zapožičateľné fondy / AS–AD: deficit znižuje verejné úspory (S doľava → r↑, I↓) a v AS–AD posúva AD doprava (Y↑, P↑).',
      ],
    },
    'invest-exp': {
      title: 'Zvýšenie súkromných investícií (+I) — Presne Úloha 7 vo Variante F!',
      steps: [
        '1. Keynesiánsky kríž: AD sa posunie nahor o ΔI → rovnovážny produkt Y rastie.',
        '2. Trh peňazí: vyšší Y posúva Md doprava → úroková miera r rastie.',
        '3. IS–LM: krivka IS sa posúva doprava → Y rastie aj r rastie.',
        '4. Zapožičateľné fondy / AS–AD: na trhu fondov sa posúva dopyt I doprava (r↑, S=I↑) a v AS–AD sa posúva AD (NIE SRAS!) doprava → Y↑ aj P↑!',
      ],
    },
    'monetary-exp': {
      title: 'Monetárna expanzia (+M) v uzavretej ekonomike',
      steps: [
        '1. Trh peňazí: centrálna banka zvýši Ms/P doprava → úroková miera r klesá.',
        '2. IS–LM: krivka LM sa posúva doprava → r klesá, čo stimuluje súkromné investície I(r) a posúva produkt Y nahor.',
        '3. Keynesiánsky kríž: rast investícií I vyvolaný nižším r posúva AD nahor k novému Y₁.',
        '4. AS–AD / Fondy: v krátkom období AD doprava (Y↑, P↑); v dlhodobom reálnom trhu fondov peniaze nemenia S ani I (neutralita peňazí!).',
      ],
    },
    'fiscal-rest': {
      title: 'Fiškálna reštrikcia (−G alebo +T) v uzavretej ekonomike',
      steps: [
        '1. Keynesiánsky kríž: AD klesá nadol → multiplikovaný pokles Y.',
        '2. Trh peňazí: nižší Y znižuje dopyt Md doľava → úroková miera r klesá.',
        '3. IS–LM: IS doľava → Y klesá aj r klesá (nižší úrok čiastočne povzbudí investície — „crowding-in“).',
        '4. Zapožičateľné fondy / AS–AD: vyššie verejné úspory posúvajú S doprava (r↓, I↑), v AS–AD klesá AD (Y↓, P↓).',
      ],
    },
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
              FP VUT · Úloha 7 (12 bodov)
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Kaskáda 4 prepojených grafov (Krátke obdobie)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Sleduj jeden makroekonomický šok synchronizovane naprieč Keynesiánskym krížom, trhom peňazí, modelom IS–LM (s efektom vytláčania) a trhom fondov / AS–AD.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShock('fiscal-exp')
            setIntensity(30)
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Shock Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'fiscal-exp', label: 'Fiškálna expanzia (+G) · Var A, B, D, G', icon: <Landmark className="w-3.5 h-3.5" /> },
                { id: 'invest-exp', label: 'Rast investícií (+I) · Var F', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                { id: 'monetary-exp', label: 'Monetárna expanzia (+M)', icon: <Coins className="w-3.5 h-3.5" /> },
                { id: 'fiscal-rest', label: 'Fiškálna reštrikcia (−G)', icon: <Layers className="w-3.5 h-3.5" /> },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setShock(btn.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                  shock === btn.id
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {btn.icon}
                {btn.label}
              </button>
            ))}
          </div>

          <div className="inline-flex p-1 bg-slate-100 rounded-xl text-xs font-bold">
            <button
              type="button"
              onClick={() => setFourthChart('loanable')}
              className={`px-3 py-1 rounded-lg ${fourthChart === 'loanable' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'}`}
            >
              4. graf: Zapožičateľné fondy
            </button>
            <button
              type="button"
              onClick={() => setFourthChart('asad')}
              className={`px-3 py-1 rounded-lg ${fourthChart === 'asad' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'}`}
            >
              4. graf: Model AS–AD (Var F)
            </button>
          </div>
        </div>

        <SliderControl
          label="Intenzita šoku (hýbe všetkými 4 grafmi naraz)"
          symbol="Δ"
          value={intensity}
          min={0}
          max={40}
          step={2}
          accentColor="blue"
          onChange={setIntensity}
        />
      </div>

      {/* Multiplier vs Crowding-Out KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <KpiCard
          label="Multiplikačný efekt (pri fix. r₀)"
          value={`${multEffect >= 0 ? '+' : ''}${formatSk(multEffect, 1)}`}
          tone="indigo"
          subtext={isMonetaryExp ? 'Spúšťa sa cez pokles r' : 'Čistý posun IS doprava (α·ΔA)'}
        />
        <KpiCard
          label="Vytláčací efekt (Crowding-out)"
          value={Math.abs(crowdingOut) > 0.5 ? `${crowdingOut > 0 ? '−' : '+'}${formatSk(Math.abs(crowdingOut), 1)}` : '0,0'}
          tone={crowdingOut > 0.5 ? 'warning' : 'neutral'}
          subtext={crowdingOut > 0.5 ? 'Rast r utlmil súkromné investície I' : 'Žiadne vytláčanie'}
        />
        <KpiCard
          label="Celkový efekt na produkt (ΔY)"
          value={`${totalEffect >= 0 ? '+' : ''}${formatSk(totalEffect, 1)}`}
          tone={totalEffect > 1 ? 'positive' : totalEffect < -1 ? 'negative' : 'neutral'}
          subtext={`Nový produkt Y₁ = ${formatSk(y1, 1)}`}
        />
        <KpiCard
          label="Nová úroková sadzba (r₁)"
          value={`${formatSk(r1, 2)} %`}
          delta={`${r1 - 5 >= 0 ? '+' : ''}${formatSk(r1 - 5, 2)} p.b.`}
          tone={r1 > 5.05 ? 'warning' : r1 < 4.95 ? 'positive' : 'neutral'}
          subtext="Východisková r₀ = 5,00 %"
        />
      </div>

      {/* 2x2 Synchronized SVG Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 1. Keynesian Cross */}
        <BaseSvgChart
          bounds={MINI_KC}
          xLabel="Produkt (Y)"
          yLabel="Plánované výdavky (AD)"
          xTicks={[0, 50, 100, 150, 200]}
          yTicks={[0, 50, 100, 150, 200]}
          title="1. Keynesiánsky kríž (Determinácia dôchodu)"
          subtitle="Svetlomodrá = posun bez zmeny r (Y_mult), tmavomodrá = konečná AD₁ po zmene r."
        >
          {kc45 && <line x1={kcMap.toX(kc45.x1)} y1={kcMap.toY(kc45.y1)} x2={kcMap.toX(kc45.x2)} y2={kcMap.toY(kc45.y2)} stroke="#7c3aed" strokeWidth="1.8" strokeDasharray="5 4" />}
          {kcAd0 && <line x1={kcMap.toX(kcAd0.x1)} y1={kcMap.toY(kcAd0.y1)} x2={kcMap.toX(kcAd0.x2)} y2={kcMap.toY(kcAd0.y2)} stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 5" />}
          {!isMonetaryExp && intensity > 0 && kcAdPure && (
            <line x1={kcMap.toX(kcAdPure.x1)} y1={kcMap.toY(kcAdPure.y1)} x2={kcMap.toX(kcAdPure.x2)} y2={kcMap.toY(kcAdPure.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="3 3" />
          )}
          {kcAdFinal && <line x1={kcMap.toX(kcAdFinal.x1)} y1={kcMap.toY(kcAdFinal.y1)} x2={kcMap.toX(kcAdFinal.x2)} y2={kcMap.toY(kcAdFinal.y2)} stroke="#2563eb" strokeWidth="3" />}
          <circle cx={kcMap.toX(100)} cy={kcMap.toY(100)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
          <circle cx={kcMap.toX(kcMap.clampX(y1))} cy={kcMap.toY(kcMap.clampY(y1))} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
          <text x={kcMap.toX(kcMap.clampX(y1)) + 8} y={kcMap.toY(kcMap.clampY(y1)) - 8} className="fill-indigo-900 text-[11px] font-bold">
            Y₁ = {formatSk(y1, 0)}
          </text>
        </BaseSvgChart>

        {/* 2. Money Market */}
        <BaseSvgChart
          bounds={MINI_MM}
          xLabel="Reálna peňažná zásoba (M / P)"
          yLabel="Úroková miera (r %)"
          xTicks={[0, 25, 50, 75, 100]}
          yTicks={[0, 3, 6, 9, 12]}
          formatYTick={(v) => `${v}%`}
          title="2. Trh peňazí (Md vs. Ms/P)"
          subtitle={isMonetaryExp ? 'Posun ponuky Ms/P doprava znižuje úrokovú mieru r.' : 'Vyšší produkt Y posúva dopyt Md doprava → r rastie.'}
        >
          <line x1={mmMap.toX(50)} y1={MINI_MM.padTop} x2={mmMap.toX(50)} y2={MINI_MM.height - MINI_MM.padBottom} stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 5" />
          <line x1={mmMap.toX(ms1)} y1={MINI_MM.padTop} x2={mmMap.toX(ms1)} y2={MINI_MM.height - MINI_MM.padBottom} stroke="#d97706" strokeWidth="3" />
          {md0 && <line x1={mmMap.toX(md0.x1)} y1={mmMap.toY(md0.y1)} x2={mmMap.toX(md0.x2)} y2={mmMap.toY(md0.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
          {md1 && <line x1={mmMap.toX(md1.x1)} y1={mmMap.toY(md1.y1)} x2={mmMap.toX(md1.x2)} y2={mmMap.toY(md1.y2)} stroke="#2563eb" strokeWidth="3" />}
          <circle cx={mmMap.toX(50)} cy={mmMap.toY(5)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
          <circle cx={mmMap.toX(ms1)} cy={mmMap.toY(mmMap.clampY(rMm))} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
          <text x={mmMap.toX(ms1) + 8} y={mmMap.toY(mmMap.clampY(rMm)) - 8} className="fill-indigo-900 text-[11px] font-bold">
            r₁ = {formatSk(r1, 1)}%
          </text>
        </BaseSvgChart>

        {/* 3. IS-LM with Explicit 3 Brackets */}
        <BaseSvgChart
          bounds={MINI_ISLM}
          xLabel="Produkt (Y)"
          yLabel="Úroková miera (r %)"
          xTicks={[0, 50, 100, 150, 200]}
          yTicks={[0, 3, 6, 9, 12]}
          formatYTick={(v) => `${v}%`}
          title="3. Model IS–LM (Multiplikačný, Vytláčací & Celkový efekt)"
          subtitle="Červený pás = vytláčací efekt, zelený pás = čistý celkový prírastok produktu."
        >
          {is0 && <line x1={islmMap.toX(is0.x1)} y1={islmMap.toY(is0.y1)} x2={islmMap.toX(is0.x2)} y2={islmMap.toY(is0.y2)} stroke="#a5b4fc" strokeWidth="2" strokeDasharray="5 5" />}
          {lm0 && <line x1={islmMap.toX(lm0.x1)} y1={islmMap.toY(lm0.y1)} x2={islmMap.toX(lm0.x2)} y2={islmMap.toY(lm0.y2)} stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 5" />}
          {is1 && <line x1={islmMap.toX(is1.x1)} y1={islmMap.toY(is1.y1)} x2={islmMap.toX(is1.x2)} y2={islmMap.toY(is1.y2)} stroke="#4f46e5" strokeWidth="3" />}
          {lm1 && <line x1={islmMap.toX(lm1.x1)} y1={islmMap.toY(lm1.y1)} x2={islmMap.toX(lm1.x2)} y2={islmMap.toY(lm1.y2)} stroke="#d97706" strokeWidth="3" />}

          {/* Visual Brackets for Total & Crowding-out effects on expansion */}
          {!isMonetaryExp && intensity > 6 && (
            <g>
              <line x1={islmMap.toX(100)} y1={islmMap.toY(5)} x2={islmMap.toX(100)} y2={MINI_ISLM.height - MINI_ISLM.padBottom} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1={islmMap.toX(islmMap.clampX(y1))} y1={islmMap.toY(islmMap.clampY(r1))} x2={islmMap.toX(islmMap.clampX(y1))} y2={MINI_ISLM.height - MINI_ISLM.padBottom} stroke="#059669" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1={islmMap.toX(islmMap.clampX(yMult))} y1={islmMap.toY(5)} x2={islmMap.toX(islmMap.clampX(yMult))} y2={MINI_ISLM.height - MINI_ISLM.padBottom} stroke="#e11d48" strokeWidth="1.5" strokeDasharray="3 3" />

              {/* Total effect bar */}
              <rect
                x={Math.min(islmMap.toX(100), islmMap.toX(islmMap.clampX(y1)))}
                y={MINI_ISLM.height - MINI_ISLM.padBottom - 20}
                width={Math.abs(islmMap.toX(islmMap.clampX(y1)) - islmMap.toX(100))}
                height="14"
                fill="rgba(16, 185, 129, 0.25)"
                stroke="#059669"
                rx="2"
              />
              {/* Crowding out bar */}
              <rect
                x={Math.min(islmMap.toX(islmMap.clampX(y1)), islmMap.toX(islmMap.clampX(yMult)))}
                y={MINI_ISLM.height - MINI_ISLM.padBottom - 20}
                width={Math.abs(islmMap.toX(islmMap.clampX(yMult)) - islmMap.toX(islmMap.clampX(y1)))}
                height="14"
                fill="rgba(244, 63, 94, 0.22)"
                stroke="#e11d48"
                rx="2"
              />
            </g>
          )}

          <circle cx={islmMap.toX(100)} cy={islmMap.toY(5)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
          <circle cx={islmMap.toX(islmMap.clampX(y1))} cy={islmMap.toY(islmMap.clampY(r1))} r="6" fill="#2563eb" stroke="#fff" strokeWidth="2" />
          <text x={islmMap.toX(islmMap.clampX(y1)) + 8} y={islmMap.toY(islmMap.clampY(r1)) - 8} className="fill-blue-900 text-[11px] font-bold">
            E₁ ({formatSk(y1, 0)}; {formatSk(r1, 1)}%)
          </text>
        </BaseSvgChart>

        {/* 4. Either Loanable Funds OR AS-AD */}
        {fourthChart === 'loanable' ? (
          <BaseSvgChart
            bounds={MINI_LF}
            xLabel="Úspory a Investície (S, I)"
            yLabel="Reálna úroková miera (r %)"
            xTicks={[0, 25, 50, 75, 100]}
            yTicks={[0, 3, 6, 9, 12]}
            formatYTick={(v) => `${v}%`}
            title="4. Trh zapožičateľných fondov (Uzavretá ek.)"
            subtitle={
              isMonetaryExp
                ? 'Monetárna politika nemení dlhodobé reálne S ani I (neutralita peňazí).'
                : isInvestExp
                ? 'Rast investícií posúva I doprava → r rastie.'
                : 'Zmena rozpočtu posúva národné úspory S → r sa mení.'
            }
          >
            {lfS0 && <line x1={lfMap.toX(lfS0.x1)} y1={lfMap.toY(lfS0.y1)} x2={lfMap.toX(lfS0.x2)} y2={lfMap.toY(lfS0.y2)} stroke="#6ee7b7" strokeWidth="2" strokeDasharray="5 5" />}
            {lfI0 && <line x1={lfMap.toX(lfI0.x1)} y1={lfMap.toY(lfI0.y1)} x2={lfMap.toX(lfI0.x2)} y2={lfMap.toY(lfI0.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
            {lfS1 && <line x1={lfMap.toX(lfS1.x1)} y1={lfMap.toY(lfS1.y1)} x2={lfMap.toX(lfS1.x2)} y2={lfMap.toY(lfS1.y2)} stroke="#059669" strokeWidth="3" />}
            {lfI1 && <line x1={lfMap.toX(lfI1.x1)} y1={lfMap.toY(lfI1.y1)} x2={lfMap.toX(lfI1.x2)} y2={lfMap.toY(lfI1.y2)} stroke="#2563eb" strokeWidth="3" />}
            <circle cx={lfMap.toX(50)} cy={lfMap.toY(5)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
            <circle cx={lfMap.toX(lfMap.clampX(lfQ1))} cy={lfMap.toY(lfMap.clampY(lfR1))} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
            <text x={lfMap.toX(lfMap.clampX(lfQ1)) + 8} y={lfMap.toY(lfMap.clampY(lfR1)) - 8} className="fill-indigo-900 text-[11px] font-bold">
              r₁ = {formatSk(lfR1, 1)}%
            </text>
          </BaseSvgChart>
        ) : (
          <BaseSvgChart
            bounds={MINI_ASAD}
            xLabel="Reálny produkt (Y)"
            yLabel="Cenová hladina (P)"
            xTicks={[0, 50, 100, 150, 200]}
            yTicks={[0, 50, 100, 150, 200]}
            title="4. Model AS–AD (Varianta F — Krátke obdobie)"
            subtitle="Pozor: rast investícií (+I) aj vládnych výdavkov (+G) posúva AD (NIE SRAS!) doprava!"
          >
            <line x1={asadMap.toX(100)} y1={MINI_ASAD.padTop} x2={asadMap.toX(100)} y2={MINI_ASAD.height - MINI_ASAD.padBottom} stroke="#7c3aed" strokeWidth="2" strokeDasharray="6 4" />
            {asadAd0 && <line x1={asadMap.toX(asadAd0.x1)} y1={asadMap.toY(asadAd0.y1)} x2={asadMap.toX(asadAd0.x2)} y2={asadMap.toY(asadAd0.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
            {asadSras0 && <line x1={asadMap.toX(asadSras0.x1)} y1={asadMap.toY(asadSras0.y1)} x2={asadMap.toX(asadSras0.x2)} y2={asadMap.toY(asadSras0.y2)} stroke="#059669" strokeWidth="3" />}
            {asadAd1 && <line x1={asadMap.toX(asadAd1.x1)} y1={asadMap.toY(asadAd1.y1)} x2={asadMap.toX(asadAd1.x2)} y2={asadMap.toY(asadAd1.y2)} stroke="#2563eb" strokeWidth="3" />}
            <circle cx={asadMap.toX(100)} cy={asadMap.toY(100)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
            <circle cx={asadMap.toX(asadMap.clampX(asadY1))} cy={asadMap.toY(asadMap.clampY(asadP1))} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
            <text x={asadMap.toX(asadMap.clampX(asadY1)) + 8} y={asadMap.toY(asadMap.clampY(asadP1)) - 8} className="fill-indigo-900 text-[11px] font-bold">
              Y={formatSk(asadY1, 0)}, P={formatSk(asadP1, 0)}
            </text>
          </BaseSvgChart>
        )}
      </div>

      {/* Step-by-step explanation */}
      <ExplainerBox title={shockSummary[shock].title} variant="info" badge="Skúšková kaskáda">
        <ul className="space-y-1.5 text-sm">
          {shockSummary[shock].steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </ExplainerBox>
    </div>
  )
}
