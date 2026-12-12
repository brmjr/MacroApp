import React, { useState, useMemo } from 'react'
import { RotateCcw, Briefcase, ShoppingCart, TrendingDown } from 'lucide-react'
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

type SubTab = 'labor' | 'cpi' | 'phillips'

const LABOR_BOUNDS: ChartBounds = {
  width: 560,
  height: 400,
  padLeft: 64,
  padRight: 30,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 120,
  minY: 0,
  maxY: 100,
}

const PHILLIPS_BOUNDS: ChartBounds = {
  width: 560,
  height: 400,
  padLeft: 64,
  padRight: 30,
  padTop: 28,
  padBottom: 56,
  minX: 1,
  maxX: 11,
  minY: -2,
  maxY: 12,
}

export function computeLaborMarket(minWage: number, demandShift = 0) {
  // D_L: W = 100 + demandShift - 0.8 * L
  // S_L: W = 10 + 0.7 * L
  // Equilibrium at demandShift=0: 90 = 1.5 L => L_E = 60, W_E = 52
  const dSlope = -0.8
  const dInt = 100 + demandShift
  const sSlope = 0.7
  const sInt = 10

  const lEq = (dInt - sInt) / (sSlope - dSlope)
  const wEq = sInt + sSlope * lEq

  const isBinding = minWage > wEq + 0.5
  const lDemanded = Math.max(0, Math.min(120, (minWage - dInt) / dSlope))
  const lSupplied = Math.max(0, Math.min(120, (minWage - sInt) / sSlope))
  const involuntaryUnemployment = isBinding ? Math.max(0, lSupplied - lDemanded) : 0

  return {
    dSlope,
    dInt,
    sSlope,
    sInt,
    lEq,
    wEq,
    isBinding,
    lDemanded,
    lSupplied,
    involuntaryUnemployment,
  }
}

export const InflationLaborModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SubTab>('labor')

  // Part 1: Labor Market
  const [minWage, setMinWage] = useState<number>(64)
  const [demandShift, setDemandShift] = useState<number>(0)
  // Natural unemployment rate formula u* = s / (s + f) (Exam question #1!)
  const [jobLossS, setJobLossS] = useState<number>(2.0) // míra ztráty práce s (%)
  const [jobFindF, setJobFindF] = useState<number>(30.0) // míra nalezení práce f (%)
  const naturalRateCalc = jobLossS + jobFindF > 0 ? (jobLossS / (jobLossS + jobFindF)) * 100 : 0

  const labor = useMemo(() => computeLaborMarket(minWage, demandShift), [minWage, demandShift])
  const laborMap = createCoordMapper(LABOR_BOUNDS)
  const dlSeg = clipLineToBox(labor.dSlope, labor.dInt, LABOR_BOUNDS.minX, LABOR_BOUNDS.maxX, LABOR_BOUNDS.minY, LABOR_BOUNDS.maxY)
  const slSeg = clipLineToBox(labor.sSlope, labor.sInt, LABOR_BOUNDS.minX, LABOR_BOUNDS.maxX, LABOR_BOUNDS.minY, LABOR_BOUNDS.maxY)

  // Part 2: CPI Basket (weights sum to 100%)
  const [foodPct, setFoodPct] = useState<number>(6)
  const [housingPct, setHousingPct] = useState<number>(8)
  const [transportPct, setTransportPct] = useState<number>(2)
  const [servicesPct, setServicesPct] = useState<number>(4)

  const weights = { food: 0.25, housing: 0.35, transport: 0.15, services: 0.25 }
  const inflationRate =
    foodPct * weights.food +
    housingPct * weights.housing +
    transportPct * weights.transport +
    servicesPct * weights.services
  const cpiIndex = 100 + inflationRate

  const inflationCategory = (() => {
    if (inflationRate < -0.1) return { label: 'Deflácia', tone: 'indigo' as const, desc: 'Cenová hladina klesá (π < 0 %)' }
    if (inflationRate <= 0.1) return { label: 'Cenová stagnácia', tone: 'neutral' as const, desc: 'Ceny sa prakticky nemenia' }
    if (inflationRate <= 3) return { label: 'Mierna inflácia (cieľ CB)', tone: 'positive' as const, desc: 'Zdravá cenová stabilita (okolo 2 %)' }
    if (inflationRate < 10) return { label: 'Zvýšená / mierna inflácia', tone: 'warning' as const, desc: 'Jednociferný, no citeľný rast cien' }
    return { label: 'Cválajúca inflácia', tone: 'negative' as const, desc: 'Dvojciferný rast cien (≥ 10 %)' }
  })()

  // Part 3: Short-run Phillips Curve (SRPC)
  const [demandShock, setDemandShock] = useState<number>(0) // moves point along SRPC (-3 to +3)
  const [expectedPi, setExpectedPi] = useState<number>(2) // shifts SRPC vertically (0 to 7%)
  const uNatural = 5.0 // Natural rate u* = 5%

  // u moves inversely to demandShock: positive shock -> lower unemployment
  const uCurrent = Math.max(2.2, Math.min(9.5, uNatural - demandShock * 0.9))
  const phillipsFn = (u: number, piE: number) => piE + 11 / (u - 1.2) - 11 / (uNatural - 1.2)
  const piCurrent = phillipsFn(uCurrent, expectedPi)

  const phillipsMap = createCoordMapper(PHILLIPS_BOUNDS)

  const { srpcPath, srpcGhostPath } = useMemo(() => {
    const buildPath = (piE: number) => {
      const pts: string[] = []
      let started = false
      for (let u = 2.0; u <= 10.5; u += 0.15) {
        const pi = phillipsFn(u, piE)
        if (pi >= PHILLIPS_BOUNDS.minY && pi <= PHILLIPS_BOUNDS.maxY) {
          pts.push(`${!started ? 'M' : 'L'} ${phillipsMap.toX(u).toFixed(1)} ${phillipsMap.toY(pi).toFixed(1)}`)
          started = true
        }
      }
      return pts.join(' ')
    }
    return {
      srpcPath: buildPath(expectedPi),
      srpcGhostPath: buildPath(2),
    }
  }, [expectedPi, phillipsMap])

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">
              Okruhy 5, 6 · Nové vo v2
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Inflácia & Nezamestnanosť (Trh práce, CPI, Phillips)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Preskúmaj vplyv minimálnej mzdy na trhu práce, vypočítaj infláciu zo spotrebného koša CPI a vyskúšaj Phillipsovu krivku.
          </p>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('labor')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'labor'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          1. Trh práce & Minimálna mzda
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('cpi')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'cpi'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          2. Spotrebný kôš (CPI) & Druhy inflácie
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('phillips')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'phillips'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <TrendingDown className="w-4 h-4" />
          3. Phillipsova krivka
        </button>
      </div>

      {/* TAB 1: LABOR MARKET */}
      {activeTab === 'labor' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard
              label="Rovnovážna mzda (W_E)"
              value={`${formatSk(labor.wEq, 0)} Kč/h`}
              subtext={`Rovnovážna zamestnanosť L_E = ${formatSk(labor.lEq, 0)} tis.`}
            />
            <KpiCard
              label="Minimálna mzda (W_min)"
              value={`${formatSk(minWage, 0)} Kč/h`}
              delta={labor.isBinding ? 'Záväzná (> W_E)' : 'Nezáväzná (≤ W_E)'}
              tone={labor.isBinding ? 'warning' : 'positive'}
              subtext={labor.isBinding ? 'Bráni vyčisteniu trhu' : 'Trh funguje v E₀'}
            />
            <KpiCard
              label="Skutočná zamestnanosť"
              value={`${formatSk(labor.isBinding ? labor.lDemanded : labor.lEq, 0)} tis.`}
              tone={labor.isBinding ? 'negative' : 'positive'}
              subtext="Určená dopytom firiem D_L"
            />
            <KpiCard
              label="Nedobrovoľná nezamestnanosť"
              value={`${formatSk(labor.involuntaryUnemployment, 1)} tis.`}
              tone={labor.involuntaryUnemployment > 0 ? 'negative' : 'positive'}
              subtext={
                labor.involuntaryUnemployment > 0
                  ? 'Prebytok ponuky práce (L_S − L_D)'
                  : 'Nulová nedobrovoľná nezamestnanosť'
              }
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 space-y-4">
              <BaseSvgChart
                bounds={LABOR_BOUNDS}
                xLabel="Množstvo práce (L v tis. osôb)"
                yLabel="Reálna mzda (W / P)"
                xTicks={[0, 20, 40, 60, 80, 100, 120]}
                yTicks={[0, 20, 40, 60, 80, 100]}
                title="Model trhu práce a minimálna mzda"
                subtitle="Ak je minimálna mzda W_min nad rovnováhou W_E, vzniká nedobrovoľná nezamestnanosť."
                legend={[
                  { label: 'D_L (dopyt firiem)', color: '#4f46e5' },
                  { label: 'S_L (ponuka práce)', color: '#059669' },
                  { label: 'Minimálna mzda (W_min)', color: '#e11d48', dashed: true },
                ]}
              >
                {/* Involuntary unemployment shaded region */}
                {labor.isBinding && (
                  <>
                    <rect
                      x={laborMap.toX(labor.lDemanded)}
                      y={laborMap.toY(minWage)}
                      width={Math.max(0, laborMap.toX(labor.lSupplied) - laborMap.toX(labor.lDemanded))}
                      height={LABOR_BOUNDS.height - LABOR_BOUNDS.padBottom - laborMap.toY(minWage)}
                      fill="rgba(244, 63, 94, 0.12)"
                    />
                    <line
                      x1={laborMap.toX(labor.lDemanded)}
                      y1={laborMap.toY(minWage)}
                      x2={laborMap.toX(labor.lDemanded)}
                      y2={LABOR_BOUNDS.height - LABOR_BOUNDS.padBottom}
                      stroke="#e11d48"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <line
                      x1={laborMap.toX(labor.lSupplied)}
                      y1={laborMap.toY(minWage)}
                      x2={laborMap.toX(labor.lSupplied)}
                      y2={LABOR_BOUNDS.height - LABOR_BOUNDS.padBottom}
                      stroke="#e11d48"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    {/* Bracket label */}
                    <line
                      x1={laborMap.toX(labor.lDemanded)}
                      y1={laborMap.toY(minWage) - 10}
                      x2={laborMap.toX(labor.lSupplied)}
                      y2={laborMap.toY(minWage) - 10}
                      stroke="#be123c"
                      strokeWidth="2.5"
                    />
                    <text
                      x={(laborMap.toX(labor.lDemanded) + laborMap.toX(labor.lSupplied)) / 2}
                      y={laborMap.toY(minWage) - 17}
                      textAnchor="middle"
                      className="fill-rose-700 text-[11px] font-extrabold"
                    >
                      Nedobrovoľná nezamestnanosť ({formatSk(labor.involuntaryUnemployment, 0)} tis.)
                    </text>
                  </>
                )}

                {/* D_L curve */}
                {dlSeg && (
                  <>
                    <line
                      x1={laborMap.toX(dlSeg.x1)}
                      y1={laborMap.toY(dlSeg.y1)}
                      x2={laborMap.toX(dlSeg.x2)}
                      y2={laborMap.toY(dlSeg.y2)}
                      stroke="#4f46e5"
                      strokeWidth="3"
                    />
                    <text
                      x={laborMap.toX(dlSeg.x2) - 24}
                      y={laborMap.toY(dlSeg.y2) - 8}
                      className="fill-indigo-700 text-[12px] font-bold"
                    >
                      D_L
                    </text>
                  </>
                )}

                {/* S_L curve */}
                {slSeg && (
                  <>
                    <line
                      x1={laborMap.toX(slSeg.x1)}
                      y1={laborMap.toY(slSeg.y1)}
                      x2={laborMap.toX(slSeg.x2)}
                      y2={laborMap.toY(slSeg.y2)}
                      stroke="#059669"
                      strokeWidth="3"
                    />
                    <text
                      x={laborMap.toX(slSeg.x2) - 26}
                      y={Math.max(laborMap.toY(slSeg.y2) + 16, LABOR_BOUNDS.padTop + 18)}
                      className="fill-emerald-700 text-[12px] font-bold"
                    >
                      S_L
                    </text>
                  </>
                )}

                {/* Minimum wage horizontal line */}
                <line
                  x1={LABOR_BOUNDS.padLeft}
                  y1={laborMap.toY(minWage)}
                  x2={LABOR_BOUNDS.width - LABOR_BOUNDS.padRight}
                  y2={laborMap.toY(minWage)}
                  stroke={labor.isBinding ? '#e11d48' : '#94a3b8'}
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <text
                  x={LABOR_BOUNDS.padLeft + 8}
                  y={laborMap.toY(minWage) - 6}
                  className={`${labor.isBinding ? 'fill-rose-700' : 'fill-slate-500'} text-[11px] font-bold`}
                >
                  W_min = {minWage}
                </text>

                {/* Equilibrium E0 */}
                <circle
                  cx={laborMap.toX(labor.lEq)}
                  cy={laborMap.toY(labor.wEq)}
                  r="6"
                  fill="#0f172a"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <text
                  x={laborMap.toX(labor.lEq) + 9}
                  y={laborMap.toY(labor.wEq) + 4}
                  className="fill-slate-800 text-[11px] font-bold"
                >
                  E₀ ({formatSk(labor.lEq, 0)}; {formatSk(labor.wEq, 0)})
                </text>

                {/* L_D and L_S points when binding */}
                {labor.isBinding && (
                  <>
                    <circle cx={laborMap.toX(labor.lDemanded)} cy={laborMap.toY(minWage)} r="5" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
                    <circle cx={laborMap.toX(labor.lSupplied)} cy={laborMap.toY(minWage)} r="5" fill="#059669" stroke="#fff" strokeWidth="2" />
                  </>
                )}
              </BaseSvgChart>
            </div>

            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Parametre trhu práce
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setMinWage(52)
                      setDemandShift(0)
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Rovnováha
                  </button>
                </div>

                <SliderControl
                  label="Minimálna mzda"
                  symbol="W_min"
                  value={minWage}
                  min={25}
                  max={85}
                  step={1}
                  unit=" Kč/h"
                  accentColor={labor.isBinding ? 'rose' : 'emerald'}
                  hint="Ak W_min > W_E (52), zamestnávatelia najímajú menej ľudí než chce pracovať."
                  onChange={setMinWage}
                />

                <SliderControl
                  label="Dopyt firiem po práci (konjunktúra / recesia)"
                  symbol="D_L"
                  value={demandShift}
                  min={-20}
                  max={20}
                  step={2}
                  accentColor="blue"
                  hint="V recesii klesá dopyt firiem po práci → D_L sa posúva doľava."
                  onChange={setDemandShift}
                />
              </div>

              {/* Natural Rate u* = s / (s + f) Calculator (Exam #1!) */}
              <div className="bg-white rounded-2xl border border-indigo-200 shadow-sm p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-extrabold text-indigo-950">
                      Výpočet prirodzenej miery nezamestnanosti (Skúška #1)
                    </h4>
                    <p className="text-xs text-slate-500 font-mono">u* = s / (s + f)</p>
                  </div>
                  <span className="text-lg font-extrabold font-mono px-2.5 py-1 rounded-xl bg-indigo-600 text-white">
                    {formatSk(naturalRateCalc, 2)} %
                  </span>
                </div>
                <SliderControl
                  label="Miera straty práce"
                  symbol="s"
                  value={jobLossS}
                  min={0.5}
                  max={10}
                  step={0.5}
                  unit=" %"
                  accentColor="rose"
                  onChange={setJobLossS}
                />
                <SliderControl
                  label="Miera nájdenia práce"
                  symbol="f"
                  value={jobFindF}
                  min={5}
                  max={60}
                  step={1}
                  unit=" %"
                  accentColor="emerald"
                  onChange={setJobFindF}
                />
                <p className="text-xs text-slate-600 font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  u* = {formatSk(jobLossS, 1)} / ({formatSk(jobLossS, 1)} + {formatSk(jobFindF, 1)}) ={' '}
                  <strong>{formatSk(naturalRateCalc, 2)} %</strong>
                </p>
              </div>

              <ExplainerBox title="Prirodzená miera nezamestnanosti (u*)" variant="tip" badge="Skúška">
                <p>
                  Ani v rovnováhe E₀ nie je nezamestnanosť nulová! Existuje <strong>prirodzená miera nezamestnanosti</strong> tvorená dvoma zložkami:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Frikčná nezamestnanosť:</strong> krátkodobá zmena zamestnania, hľadanie lepšej pozície (dobrovoľná).
                  </li>
                  <li>
                    <strong>Štrukturálna nezamestnanosť:</strong> nesúlad kvalifikácie alebo regiónov s dopytom firiem.
                  </li>
                </ul>
                <p className="text-xs text-slate-600 pt-1">
                  <em>Pozor:</em> <strong>Cyklická nezamestnanosť</strong> vzniká až v recesii (keď Y &lt; Y*) a NIE JE súčasťou u*!
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CPI BASKET & TYPES OF INFLATION */}
      {activeTab === 'cpi' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setFoodPct(14)
                setHousingPct(22)
                setTransportPct(12)
                setServicesPct(7)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-50 text-rose-800 border border-rose-200 hover:bg-rose-100"
            >
              Energetická kríza (cválajúca inflácia)
            </button>
            <button
              type="button"
              onClick={() => {
                setFoodPct(2)
                setHousingPct(2)
                setTransportPct(1)
                setServicesPct(3)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Cieľ centrálnej banky (~2 %)
            </button>
            <button
              type="button"
              onClick={() => {
                setFoodPct(-3)
                setHousingPct(-4)
                setTransportPct(-5)
                setServicesPct(-1)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"
            >
              Deflácia (pokles cien)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <KpiCard
              label="Index spotrebiteľských cien (CPI)"
              value={formatSk(cpiIndex, 2)}
              tone="indigo"
              subtext="Základný rok = 100,00"
            />
            <KpiCard
              label="Miera inflácie (π)"
              value={`${inflationRate >= 0 ? '+' : ''}${formatSk(inflationRate, 2)} %`}
              tone={inflationCategory.tone}
              subtext="Vážený priemer 4 zložiek koša"
            />
            <KpiCard
              label="Klasifikácia javu"
              value={inflationCategory.label}
              tone={inflationCategory.tone}
              subtext={inflationCategory.desc}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Spotrebný kôš domácnosti (váhy CPI)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Bývanie a energie majú najväčšiu váhu (35 %), preto ich zdraženie najviac dvíha CPI.
                </p>
              </div>

              <SliderControl
                label="Potraviny a nealko (váha 25 %)"
                symbol="25%"
                value={foodPct}
                min={-15}
                max={25}
                step={0.5}
                unit=" %"
                accentColor="amber"
                hint={`Príspevok do inflácie: ${formatSk(foodPct * weights.food, 2)} p.b.`}
                onChange={setFoodPct}
              />
              <SliderControl
                label="Bývanie, voda a energie (váha 35 %)"
                symbol="35%"
                value={housingPct}
                min={-15}
                max={25}
                step={0.5}
                unit=" %"
                accentColor="rose"
                hint={`Príspevok do inflácie: ${formatSk(housingPct * weights.housing, 2)} p.b.`}
                onChange={setHousingPct}
              />
              <SliderControl
                label="Doprava a pohonné hmoty (váha 15 %)"
                symbol="15%"
                value={transportPct}
                min={-15}
                max={25}
                step={0.5}
                unit=" %"
                accentColor="blue"
                hint={`Príspevok do inflácie: ${formatSk(transportPct * weights.transport, 2)} p.b.`}
                onChange={setTransportPct}
              />
              <SliderControl
                label="Služby, vzdelávanie a rekreácia (váha 25 %)"
                symbol="25%"
                value={servicesPct}
                min={-15}
                max={25}
                step={0.5}
                unit=" %"
                accentColor="violet"
                hint={`Príspevok do inflácie: ${formatSk(servicesPct * weights.services, 2)} p.b.`}
                onChange={setServicesPct}
              />
            </div>

            {/* Visual comparison: Inflation vs Disinflation vs Deflation */}
            <div className="xl:col-span-6 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Inflácia vs. Dezinflácia vs. Deflácia (častý skúškový chyták!)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Sleduj rozdiel medzi vývojom <strong>cenovej hladiny P</strong> a <strong>tempa rastu cien π</strong>.
                  </p>
                </div>

                {/* Mini SVG comparing trajectories */}
                <svg viewBox="0 0 480 180" className="w-full h-auto bg-slate-50 rounded-xl border border-slate-200">
                  {/* Phase dividers */}
                  <line x1="165" y1="15" x2="165" y2="150" stroke="#cbd5e1" strokeDasharray="4 4" />
                  <line x1="325" y1="15" x2="325" y2="150" stroke="#cbd5e1" strokeDasharray="4 4" />

                  {/* Zone headers */}
                  <text x="85" y="24" textAnchor="middle" className="fill-rose-700 text-[11px] font-bold">
                    1. Inflácia (π rastie)
                  </text>
                  <text x="245" y="24" textAnchor="middle" className="fill-amber-700 text-[11px] font-bold">
                    2. Dezinflácia (π klesá, &gt;0)
                  </text>
                  <text x="400" y="24" textAnchor="middle" className="fill-indigo-700 text-[11px] font-bold">
                    3. Deflácia (π &lt; 0)
                  </text>

                  {/* Price level curve P(t): rises steeply, rises more slowly, then falls */}
                  <path
                    d="M 20 140 Q 95 125 165 70 Q 245 45 325 42 Q 395 62 460 110"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text x="462" y="106" textAnchor="end" className="fill-blue-700 text-[10px] font-bold">
                    Cenová hladina P
                  </text>

                  {/* Explanatory sublabels */}
                  <text x="85" y="165" textAnchor="middle" className="fill-slate-600 text-[10px]">
                    Ceny rastú rýchlejšie
                  </text>
                  <text x="245" y="165" textAnchor="middle" className="fill-slate-600 text-[10px]">
                    Ceny STÁLE rastú, ale pomalšie!
                  </text>
                  <text x="400" y="165" textAnchor="middle" className="fill-slate-600 text-[10px]">
                    Ceny skutočne klesajú
                  </text>
                </svg>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                    <div className="font-bold text-rose-900">Inflácia</div>
                    <p className="text-rose-800 mt-1">
                      Napr. ceny rastú tempom <strong>+8 %</strong>. Kúpna sila peňazí klesá.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="font-bold text-amber-900">Dezinflácia</div>
                    <p className="text-amber-800 mt-1">
                      Tempo spomalí z <strong>8 % na 3 %</strong>. Ceny <strong>neklesajú</strong>, len zdražujú pomalšie!
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                    <div className="font-bold text-indigo-900">Deflácia</div>
                    <p className="text-indigo-800 mt-1">
                      Inflácia je záporná (<strong>−2 %</strong>). Ceny klesajú, ľudia odkladajú nákupy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PHILLIPS CURVE */}
      {activeTab === 'phillips' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <KpiCard
              label="Miera nezamestnanosti (u)"
              value={`${formatSk(uCurrent, 1)} %`}
              delta={`${uCurrent - uNatural >= 0 ? '+' : ''}${formatSk(uCurrent - uNatural, 1)} p.b. vs u*`}
              tone={uCurrent > uNatural + 0.3 ? 'negative' : uCurrent < uNatural - 0.3 ? 'warning' : 'positive'}
              subtext={`Prirodzená miera u* = ${formatSk(uNatural, 1)} %`}
            />
            <KpiCard
              label="Miera inflácie (π)"
              value={`${formatSk(piCurrent, 1)} %`}
              tone={piCurrent > 4 ? 'warning' : piCurrent < 0 ? 'indigo' : 'positive'}
              subtext={`Očakávaná inflácia πₑ = ${formatSk(expectedPi, 1)} %`}
            />
            <KpiCard
              label="Krátkodobý vzťah (trade-off)"
              value={
                demandShock > 0.3
                  ? 'Expanzia: ↓u, ↑π'
                  : demandShock < -0.3
                  ? 'Recesia: ↑u, ↓π'
                  : 'Rovnováha na LRPC'
              }
              tone={demandShock > 0.3 ? 'warning' : demandShock < -0.3 ? 'negative' : 'positive'}
              subtext="Pohyb po krivke vs. posun SRPC"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7">
              <BaseSvgChart
                bounds={PHILLIPS_BOUNDS}
                xLabel="Miera nezamestnanosti (u v %)"
                yLabel="Miera inflácie (π v %)"
                xTicks={[2, 4, 5, 6, 8, 10]}
                yTicks={[-2, 0, 2, 4, 6, 8, 10, 12]}
                formatXTick={(v) => `${v}%`}
                formatYTick={(v) => `${v}%`}
                title="Krátkodobá a dlhodobá Phillipsova krivka"
                subtitle="Dopytový šok pohybuje bodom PO krivke SRPC; zmena inflačných očakávaní POSÚVA celú SRPC."
                legend={[
                  { label: 'SRPC (krátkodobá)', color: '#2563eb' },
                  { label: 'LRPC (prirodzená u*)', color: '#7c3aed', dashed: true },
                  { label: 'Pôvodná SRPC₀', color: '#94a3b8', dashed: true },
                ]}
              >
                {/* Zero inflation horizontal reference */}
                <line
                  x1={PHILLIPS_BOUNDS.padLeft}
                  y1={phillipsMap.toY(0)}
                  x2={PHILLIPS_BOUNDS.width - PHILLIPS_BOUNDS.padRight}
                  y2={phillipsMap.toY(0)}
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                />

                {/* LRPC vertical line at u* = 5% */}
                <line
                  x1={phillipsMap.toX(uNatural)}
                  y1={PHILLIPS_BOUNDS.padTop}
                  x2={phillipsMap.toX(uNatural)}
                  y2={PHILLIPS_BOUNDS.height - PHILLIPS_BOUNDS.padBottom}
                  stroke="#7c3aed"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                />
                <text
                  x={phillipsMap.toX(uNatural) + 7}
                  y={PHILLIPS_BOUNDS.padTop + 16}
                  className="fill-violet-700 text-[12px] font-bold"
                >
                  LRPC (u* = 5%)
                </text>

                {/* Ghost SRPC0 */}
                {Math.abs(expectedPi - 2) > 0.1 && (
                  <path
                    d={srpcGhostPath}
                    fill="none"
                    stroke="#93c5fd"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                  />
                )}

                {/* Current SRPC */}
                <path
                  d={srpcPath}
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Baseline point E0 */}
                <circle
                  cx={phillipsMap.toX(uNatural)}
                  cy={phillipsMap.toY(2)}
                  r="4.5"
                  fill="#ffffff"
                  stroke="#64748b"
                  strokeWidth="2"
                />

                {/* Current point projections */}
                <line
                  x1={phillipsMap.toX(uCurrent)}
                  y1={phillipsMap.toY(phillipsMap.clampY(piCurrent))}
                  x2={phillipsMap.toX(uCurrent)}
                  y2={PHILLIPS_BOUNDS.height - PHILLIPS_BOUNDS.padBottom}
                  stroke="#4f46e5"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1={PHILLIPS_BOUNDS.padLeft}
                  y1={phillipsMap.toY(phillipsMap.clampY(piCurrent))}
                  x2={phillipsMap.toX(uCurrent)}
                  y2={phillipsMap.toY(phillipsMap.clampY(piCurrent))}
                  stroke="#4f46e5"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Active point */}
                <circle
                  cx={phillipsMap.toX(uCurrent)}
                  cy={phillipsMap.toY(phillipsMap.clampY(piCurrent))}
                  r="6.5"
                  fill="#4f46e5"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                />
                <text
                  x={phillipsMap.toX(uCurrent) + 10}
                  y={phillipsMap.toY(phillipsMap.clampY(piCurrent)) - 8}
                  className="fill-indigo-900 text-[12px] font-extrabold"
                >
                  A ({formatSk(uCurrent, 1)} %; {formatSk(piCurrent, 1)} %)
                </text>
              </BaseSvgChart>
            </div>

            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Šoky na Phillipsovej krivke
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setDemandShock(0)
                      setExpectedPi(2)
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-indigo-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>

                <SliderControl
                  label="Dopytový šok (pohyb PO krivke SRPC)"
                  symbol="ΔAD"
                  value={demandShock}
                  min={-3}
                  max={2.4}
                  step={0.2}
                  displayValue={
                    demandShock > 0.1
                      ? `Expanzia (+${formatSk(demandShock, 1)})`
                      : demandShock < -0.1
                      ? `Recesia (${formatSk(demandShock, 1)})`
                      : 'Neutrálny (0)'
                  }
                  accentColor="blue"
                  hint="Pozitívny dopytový šok znižuje nezamestnanosť, ale zvyšuje infláciu."
                  onChange={setDemandShock}
                />

                <SliderControl
                  label="Inflačné očakávania / Ponukový šok (POSUN SRPC)"
                  symbol="πₑ"
                  value={expectedPi}
                  min={0}
                  max={7}
                  step={0.5}
                  unit=" %"
                  accentColor="amber"
                  hint="Vyššie očakávania posúvajú celú SRPC nahor (stagflácia: vyššia π pri rovnakej u)."
                  onChange={setExpectedPi}
                />
              </div>

              <ExplainerBox title="Krátke vs. Dlhé obdobie & Racionálne očakávania" variant="info">
                <p>
                  V <strong>krátkom období</strong> existuje nepriamy vzťah (trade-off) medzi infláciou a nezamestnanosťou (SRPC klesá).
                  V <strong>dlhom období</strong> sa inflačné očakávania prispôsobia a nezamestnanosť sa vracia na prirodzenú mieru{' '}
                  <strong>u*</strong> (vertikálna LRPC).
                </p>
                <p className="text-xs pt-1">
                  <strong>Škola racionálnych očakávaní (5. prednáška):</strong> rozlišuje <em>jevovú</em> (klesajúcu) a <em>pravdivú / stavovú</em> (vertikálnu) Phillipsovu krivku — ak subjekty nepodliehajú peňažnej ilúzii, dopytová stimulácia je neúčinná už v krátkom období!
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
