import React, { useState } from 'react'
import {
  RotateCcw,
  ArrowUpRight,
  ArrowDownRight,
  Plane,
  Factory,
  Landmark,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react'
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

type Regime = 'floating' | 'fixed'

const BASE_RATE = 25.0

const FX_BOUNDS: ChartBounds = {
  width: 560,
  height: 400,
  padLeft: 66,
  padRight: 30,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 100,
  minY: 21,
  maxY: 29,
}

export const ExchangeRateModule: React.FC = () => {
  const [regime, setRegime] = useState<Regime>('floating')
  const [rate, setRate] = useState<number>(BASE_RATE)
  const [prevRate, setPrevRate] = useState<number>(BASE_RATE)
  const [lastAction, setLastAction] = useState<string>('')

  const diffFromBase = rate - BASE_RATE
  const pctChange = ((BASE_RATE - rate) / BASE_RATE) * 100 // positive = CZK strengthened

  // Strengthening = LOWER CZK/EUR number (fewer crowns needed for 1 EUR)
  const isStronger = rate < BASE_RATE - 0.01
  const isWeaker = rate > BASE_RATE + 0.01

  const termName = (() => {
    if (!isStronger && !isWeaker) return 'Bez zmeny (rovnováha)'
    if (regime === 'floating') {
      return isStronger ? 'Apreciace CZK' : 'Depreciace CZK'
    }
    return isStronger ? 'Revalvace CZK' : 'Devalvace CZK'
  })()

  const termVerb = (() => {
    if (!isStronger && !isWeaker) return 'zostala stabilná'
    if (regime === 'floating') {
      return isStronger ? 'apreciovala (posilnila)' : 'depreciovala (oslabila)'
    }
    return isStronger ? 'bola revalvovaná (úradne posilnená)' : 'bola devalvovaná (úradne oslabená)'
  })()

  const applyRate = (newRate: number, note: string, customPrev?: number) => {
    setPrevRate(customPrev ?? rate)
    setRate(Number(newRate.toFixed(2)))
    setLastAction(note)
  }

  // Economic agent calculations
  const exportEur = 10000
  const exportBaseCzk = exportEur * BASE_RATE
  const exportNowCzk = exportEur * rate
  const exportDiff = exportNowCzk - exportBaseCzk

  const importEur = 1000
  const importBaseCzk = importEur * BASE_RATE
  const importNowCzk = importEur * rate
  const importDiff = importNowCzk - importBaseCzk

  // FX Market SVG: Supply & Demand for EUR (priced in CZK/EUR)
  // Baseline D0: rate = 30 - 0.1 * Q  (at Q=50 -> rate=25)
  // Baseline S0: rate = 20 + 0.1 * Q  (at Q=50 -> rate=25)
  // When CZK appreciates (rate falls), it corresponds to higher supply of EUR (capital inflow -> S_EUR shifts right/down)
  const supplyShift = (rate - BASE_RATE) * 2 // shifts S_EUR intercept vertically by 2 * delta_rate so intersection matches rate!
  const dSlope = -0.1
  const sSlope = 0.1
  const dInt = 30
  const sInt0 = 20
  const sInt1 = 20 + supplyShift

  const qEq = (dInt - sInt1) / (sSlope - dSlope)
  const rEq = dInt + dSlope * qEq

  const { toX, toY, clampX, clampY } = createCoordMapper(FX_BOUNDS)
  const dSeg = clipLineToBox(dSlope, dInt, FX_BOUNDS.minX, FX_BOUNDS.maxX, FX_BOUNDS.minY, FX_BOUNDS.maxY)
  const s0Seg = clipLineToBox(sSlope, sInt0, FX_BOUNDS.minX, FX_BOUNDS.maxX, FX_BOUNDS.minY, FX_BOUNDS.maxY)
  const s1Seg = clipLineToBox(sSlope, sInt1, FX_BOUNDS.minX, FX_BOUNDS.maxX, FX_BOUNDS.minY, FX_BOUNDS.maxY)

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">
              Okruh 8 · Nové vo v2
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Výmenné kurzy (CZK / EUR simulátor)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Pochop rozdiel medzi apreciáciou, depreciáciou, revalváciou a devalváciou, a sleduj dopad na exportérov, importérov a úroky ČNB.
          </p>
        </div>

        <button
          type="button"
          onClick={() => applyRate(BASE_RATE, 'Reset na východiskový kurz 25,00 CZK/EUR.', BASE_RATE)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset na 25,00
        </button>
      </div>

      {/* Regime Switcher + Prominent Direction Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3 shadow-sm">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
              Kurzový režim
            </div>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setRegime('floating')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  regime === 'floating'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Plávajúci (Floating)
              </button>
              <button
                type="button"
                onClick={() => setRegime('fixed')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  regime === 'fixed'
                    ? 'bg-white text-violet-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Fixný (Fixed)
              </button>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {regime === 'floating' ? (
              <>
                V <strong>plávajúcom režime</strong> určuje kurz trh (dopyt a ponuka). Používame výhradne pojmy{' '}
                <span className="font-bold text-emerald-700">apreciace</span> (posilnenie) a{' '}
                <span className="font-bold text-rose-700">depreciace</span> (oslabenie).
              </>
            ) : (
              <>
                Vo <strong>fixnom režime</strong> stanovuje centrálna paritu štát / centrálna banka. Úradná zmena sa nazýva{' '}
                <span className="font-bold text-emerald-700">revalvace</span> (posilnenie) a{' '}
                <span className="font-bold text-rose-700">devalvace</span> (oslabenie).
              </>
            )}
          </p>
        </div>

        {/* Live Rate Change Banner */}
        <div
          className={`lg:col-span-7 rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-sm transition-colors ${
            isStronger
              ? 'bg-emerald-50/70 border-emerald-200'
              : isWeaker
              ? 'bg-rose-50/70 border-rose-200'
              : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Vývoj kurzu (priamy záznam CZK / 1 EUR)
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full ${
                isStronger
                  ? 'bg-emerald-600 text-white'
                  : isWeaker
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {isStronger && <ArrowUpRight className="w-3.5 h-3.5" />}
              {isWeaker && <ArrowDownRight className="w-3.5 h-3.5" />}
              {termName}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono">
            <span className="text-lg sm:text-xl font-bold text-slate-400">
              {formatSk(prevRate === rate ? BASE_RATE : prevRate, 2)}
            </span>
            <ArrowRight className="w-5 h-5 text-slate-400" />
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {formatSk(rate, 2)} <span className="text-base font-semibold text-slate-500">CZK/EUR</span>
            </span>
            {Math.abs(diffFromBase) > 0.01 && (
              <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-white/90 border border-slate-200 text-slate-700">
                {pctChange >= 0 ? '+' : ''}
                {formatSk(pctChange, 1)} % sily CZK oproti 25,00
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-700">
            Koruna <strong>{termVerb}</strong> — za 1 EUR dnes zaplatíš{' '}
            <strong>
              {isStronger
                ? `o ${formatSk(Math.abs(diffFromBase), 2)} Kč menej`
                : isWeaker
                ? `o ${formatSk(Math.abs(diffFromBase), 2)} Kč viac`
                : 'rovnako (25,00 Kč)'}
            </strong>{' '}
            než na začiatku.
          </p>
        </div>
      </div>

      {/* Main Grid: Controls + Agents & Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <BaseSvgChart
            bounds={FX_BOUNDS}
            xLabel="Množstvo eur na devízovom trhu (Q_EUR)"
            yLabel="Kurz (CZK / EUR)"
            xTicks={[0, 25, 50, 75, 100]}
            yTicks={[22, 23, 24, 25, 26, 27, 28]}
            formatYTick={(v) => `${v},0`}
            title="Devízový trh s eurom (cena 1 EUR v CZK)"
            subtitle="Prílev kapitálu zvyšuje ponuku eur (S_EUR doprava) → cena eura klesá → CZK posilňuje!"
            legend={[
              { label: 'D_EUR (dopyt po eurách)', color: '#2563eb' },
              { label: 'S_EUR (ponuka eur)', color: '#059669' },
              { label: 'Pôvodný kurz (25,00)', color: '#94a3b8', dashed: true },
            ]}
          >
            {/* Reference baseline rate line */}
            <line
              x1={FX_BOUNDS.padLeft}
              y1={toY(BASE_RATE)}
              x2={FX_BOUNDS.width - FX_BOUNDS.padRight}
              y2={toY(BASE_RATE)}
              stroke="#cbd5e1"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />

            {/* Ghost S0 */}
            {s0Seg && (
              <line
                x1={toX(s0Seg.x1)}
                y1={toY(s0Seg.y1)}
                x2={toX(s0Seg.x2)}
                y2={toY(s0Seg.y2)}
                stroke="#6ee7b7"
                strokeWidth="2"
                strokeDasharray="6 5"
              />
            )}

            {/* Demand D_EUR */}
            {dSeg && (
              <>
                <line
                  x1={toX(dSeg.x1)}
                  y1={toY(dSeg.y1)}
                  x2={toX(dSeg.x2)}
                  y2={toY(dSeg.y2)}
                  stroke="#2563eb"
                  strokeWidth="3"
                />
                <text
                  x={toX(dSeg.x2) - 42}
                  y={toY(dSeg.y2) - 8}
                  className="fill-blue-700 text-[12px] font-bold"
                >
                  D_EUR
                </text>
              </>
            )}

            {/* Current Supply S_EUR */}
            {s1Seg && (
              <>
                <line
                  x1={toX(s1Seg.x1)}
                  y1={toY(s1Seg.y1)}
                  x2={toX(s1Seg.x2)}
                  y2={toY(s1Seg.y2)}
                  stroke="#059669"
                  strokeWidth="3"
                />
                <text
                  x={toX(s1Seg.x2) - 46}
                  y={Math.max(toY(s1Seg.y2) + 16, FX_BOUNDS.padTop + 18)}
                  className="fill-emerald-700 text-[12px] font-bold"
                >
                  S_EUR{Math.abs(diffFromBase) > 0.05 ? '₁' : '₀'}
                </text>
              </>
            )}

            {/* E0 point */}
            <circle
              cx={toX(50)}
              cy={toY(BASE_RATE)}
              r="5"
              fill="#ffffff"
              stroke="#64748b"
              strokeWidth="2"
              strokeDasharray="2 2"
            />

            {/* E1 projection & point */}
            <line
              x1={FX_BOUNDS.padLeft}
              y1={toY(clampY(rEq))}
              x2={toX(clampX(qEq))}
              y2={toY(clampY(rEq))}
              stroke="#4f46e5"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx={toX(clampX(qEq))}
              cy={toY(clampY(rEq))}
              r="6.5"
              fill="#4f46e5"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text
              x={toX(clampX(qEq)) + 10}
              y={toY(clampY(rEq)) - 9}
              className="fill-indigo-900 text-[12px] font-extrabold"
            >
              {formatSk(rate, 2)} CZK/EUR
            </text>
          </BaseSvgChart>

          {/* Economic Agent Impact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-700">
                    <Factory className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Český exportér</h4>
                    <p className="text-[11px] text-slate-500">Predáva zákazku za 10 000 EUR</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isStronger
                      ? 'bg-rose-100 text-rose-700'
                      : isWeaker
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isStronger ? 'Stráca' : isWeaker ? 'Získava' : 'Neutrálne'}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-1 font-mono">
                <span className="text-lg font-extrabold text-slate-900">
                  {Math.round(exportNowCzk).toLocaleString('sk-SK')} Kč
                </span>
                <span
                  className={`text-xs font-bold ${
                    exportDiff < 0
                      ? 'text-rose-600'
                      : exportDiff > 0
                      ? 'text-emerald-600'
                      : 'text-slate-500'
                  }`}
                >
                  {exportDiff >= 0 ? '+' : ''}
                  {Math.round(exportDiff).toLocaleString('sk-SK')} Kč
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isStronger
                  ? 'Silnejšia koruna znižuje tržby v Kč po prepočte z EUR a predražuje české výrobky v zahraničí (pokles čistého exportu NX).'
                  : isWeaker
                  ? 'Slabšia koruna zvyšuje tržby exportéra v Kč a robí český tovar cenovo atraktívnejším v cudzine (podpora exportu).'
                  : 'Pri kurze 25,00 dostane exportér presne 250 000 Kč.'}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700">
                    <Plane className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Importér / Dovolenkár</h4>
                    <p className="text-[11px] text-slate-500">Platí faktúru / dovolenku 1 000 EUR</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isStronger
                      ? 'bg-emerald-100 text-emerald-700'
                      : isWeaker
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isStronger ? 'Ušetrí' : isWeaker ? 'Priplatí si' : 'Neutrálne'}
                </span>
              </div>
              <div className="flex items-baseline justify-between pt-1 font-mono">
                <span className="text-lg font-extrabold text-slate-900">
                  {Math.round(importNowCzk).toLocaleString('sk-SK')} Kč
                </span>
                <span
                  className={`text-xs font-bold ${
                    importDiff < 0
                      ? 'text-emerald-600'
                      : importDiff > 0
                      ? 'text-rose-600'
                      : 'text-slate-500'
                  }`}
                >
                  {importDiff >= 0 ? '+' : ''}
                  {Math.round(importDiff).toLocaleString('sk-SK')} Kč
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isStronger
                  ? 'Pri silnejšej korune nakúpiš dovolenku, elektroniku aj dovážané suroviny v EUR lacnejšie — tlmí to dovoznú infláciu.'
                  : isWeaker
                  ? 'Slabšia koruna zdražuje zahraničné dovolenky aj dovážané tovary a energie — vytvára tlak na rast cien (dovozná inflácia).'
                  : 'Pri kurze 25,00 zaplatí dovolenkár presne 25 000 Kč.'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="xl:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Ovládanie kurzu CZK / EUR
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Posúvaj kurz manuálne alebo simuluj zásah Českej národnej banky (ČNB)
              </p>
            </div>

            <SliderControl
              label="Kurz CZK za 1 EUR"
              symbol="e"
              value={rate}
              min={22}
              max={28}
              step={0.05}
              displayValue={`${formatSk(rate, 2)} CZK/EUR`}
              accentColor={isStronger ? 'emerald' : isWeaker ? 'rose' : 'blue'}
              hint="Doľava (nižšie číslo) = SILNEJŠIA CZK. Doprava (vyššie číslo) = SLABŠIA CZK."
              onChange={(v) => {
                setPrevRate(BASE_RATE)
                setRate(v)
                setLastAction('')
              }}
            />

            <hr className="border-slate-100" />

            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
                <Landmark className="w-3.5 h-3.5 text-indigo-600" />
                <span>Prepojenie na úrokovú mieru (ČNB)</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setRegime('floating')
                  applyRate(
                    Math.max(22, rate - 1.4),
                    'ČNB zvýšila úrokové sadzby → zahraniční investori nakupujú koruny kvôli vyššiemu výnosu (prílev kapitálu) → koruna APRECIOVALA.'
                  )
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              >
                <div className="text-xs font-bold text-emerald-900">
                  ČNB zvýši úrokové sadzby (+r)
                </div>
                <div className="text-[11px] text-emerald-700 mt-0.5">
                  Prílev zahraničného kapitálu → dopyt po CZK → apreciácia (kurz klesá)
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRegime('floating')
                  applyRate(
                    Math.min(28, rate + 1.4),
                    'ČNB znížila úrokové sadzby → investori presúvajú kapitál do zahraničia (odliv kapitálu) → koruna DEPRECIOVALA.'
                  )
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
              >
                <div className="text-xs font-bold text-rose-900">
                  ČNB zníži úrokové sadzby (−r)
                </div>
                <div className="text-[11px] text-rose-700 mt-0.5">
                  Odliv kapitálu → nižší záujem o CZK → depreciácia (kurz rastie)
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRegime('floating')
                  applyRate(
                    24.98,
                    'Skúškový chyták z prednášky: zmena z 25,05 na 24,98 CZK/EUR znamená, že za 1 EUR treba menej korún — CZK teda POSILNILA (apreciovala)!',
                    25.05
                  )
                }}
                className="w-full text-left px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors"
              >
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Skúškový príklad: 25,05 → 24,98 CZK/EUR
                </div>
                <div className="text-[11px] text-amber-800 mt-0.5">
                  Pozor na intuíciu: číslo kleslo, ale koruna posilnila!
                </div>
              </button>
            </div>

            {lastAction && (
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-xs text-indigo-950 leading-relaxed">
                {lastAction}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <KpiCard
              label="Čistý export (NX)"
              value={isStronger ? 'Klesá ↓' : isWeaker ? 'Rastie ↑' : 'Bez zmeny'}
              tone={isStronger ? 'negative' : isWeaker ? 'positive' : 'neutral'}
              subtext="Export − Import"
            />
            <KpiCard
              label="Dovozná inflácia"
              value={isStronger ? 'Tlmí sa ↓' : isWeaker ? 'Rastie ↑' : 'Neutrálna'}
              tone={isStronger ? 'positive' : isWeaker ? 'warning' : 'neutral'}
              subtext="Vplyv cien z dovozu"
            />
          </div>

          <ExplainerBox title="Zlaté pravidlo na skúšku" variant="tip" badge="Terminológia">
            <p>
              <strong>Plávajúci kurz:</strong> Apreciace (posilnenie) / Depreciace (oslabenie).
              <br />
              <strong>Fixný kurz:</strong> Revalvace (úradné posilnenie) / Devalvace (úradné oslabenie).
              <br />
              Pri zápise <code>CZK/EUR</code> vždy platí: <strong>menšie číslo = silnejšia koruna</strong>.
            </p>
          </ExplainerBox>
        </div>
      </div>
    </div>
  )
}
