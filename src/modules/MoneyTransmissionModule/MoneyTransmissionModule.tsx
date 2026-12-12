import React, { useState } from 'react'
import { Coins, Layers, Calculator, ChevronRight, ChevronLeft } from 'lucide-react'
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

type TabId = 'transmission' | 'multipliers' | 'islm-builder'

const MM_BOUNDS: ChartBounds = {
  width: 440,
  height: 310,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 100,
  minY: 0,
  maxY: 10,
}

const BOND_BOUNDS: ChartBounds = {
  width: 440,
  height: 310,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 100,
  minY: 50,
  maxY: 150,
}

const ASAD_MINI: ChartBounds = {
  width: 440,
  height: 310,
  padLeft: 54,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 200,
  minY: 0,
  maxY: 200,
}

export const MoneyTransmissionModule: React.FC = () => {
  const [tab, setTab] = useState<TabId>('transmission')

  // TAB 1: 4 Phases of Monetary Transmission Mechanism
  const [direction, setDirection] = useState<'expansion' | 'restriction'>('expansion')
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1)

  const sign = direction === 'expansion' ? 1 : -1
  // Money market: M/P starts at 50, Md0: r = 10 - 0.1 * M (eq at M=50, r=5)
  const msCurrent = phase === 4 ? 50 : 50 + sign * 22
  const mdShift = phase >= 3 ? sign * 22 : 0 // Phase 3: Y rises -> Md shifts right (intercept +2.2); Phase 4: P rises -> M/P returns to 50 and Y returns to Y*, Md returns to Md0!
  const mdInt = phase === 3 ? 10 + sign * 2.2 : 10
  const rMoneyEq =
    phase === 1
      ? 5 // disequilibrium at old r before bond market adjusts
      : phase === 2
      ? 5 - sign * 2.2
      : phase === 3
      ? 5 // higher Y raises Md back to r0 (or intermediate)
      : 5 // Phase 4: neutralita peněz! M/P returns to original real level, r returns to r0!

  const mmMap = createCoordMapper(MM_BOUNDS)
  const bondMap = createCoordMapper(BOND_BOUNDS)
  const asadMap = createCoordMapper(ASAD_MINI)

  const md0Seg = clipLineToBox(-0.1, 10, MM_BOUNDS.minX, MM_BOUNDS.maxX, MM_BOUNDS.minY, MM_BOUNDS.maxY)
  const md1Seg = clipLineToBox(-0.1, mdInt, MM_BOUNDS.minX, MM_BOUNDS.maxX, MM_BOUNDS.minY, MM_BOUNDS.maxY)

  // Bond market (relevant in Phases 1 & 2): D_B shifts right on expansion -> P_B rises -> yield r_E = R_E / P_B falls
  const bondDShift = phase >= 2 ? sign * 24 : 0
  const bondD0 = clipLineToBox(-0.8, 140, BOND_BOUNDS.minX, BOND_BOUNDS.maxX, BOND_BOUNDS.minY, BOND_BOUNDS.maxY)
  const bondD1 = clipLineToBox(-0.8, 140 + bondDShift, BOND_BOUNDS.minX, BOND_BOUNDS.maxX, BOND_BOUNDS.minY, BOND_BOUNDS.maxY)
  const bondS0 = clipLineToBox(0.8, 60, BOND_BOUNDS.minX, BOND_BOUNDS.maxX, BOND_BOUNDS.minY, BOND_BOUNDS.maxY)
  const bondQ = 50 + bondDShift / 1.6
  const bondP = 100 + bondDShift / 2

  // AS-AD (relevant in Phases 3 & 4)
  const adShift = phase >= 3 ? sign * 35 : 0
  const srasShift = phase === 4 ? sign * 35 : 0 // Phase 4 returns Y to Y*=100 at higher/lower P
  const ad0 = clipLineToBox(-0.9, 190, ASAD_MINI.minX, ASAD_MINI.maxX, ASAD_MINI.minY, ASAD_MINI.maxY)
  const ad1 = clipLineToBox(-0.9, 190 + adShift, ASAD_MINI.minX, ASAD_MINI.maxX, ASAD_MINI.minY, ASAD_MINI.maxY)
  const sras0 = clipLineToBox(0.8, 20, ASAD_MINI.minX, ASAD_MINI.maxX, ASAD_MINI.minY, ASAD_MINI.maxY)
  const sras1 = clipLineToBox(0.8, 20 + srasShift, ASAD_MINI.minX, ASAD_MINI.maxX, ASAD_MINI.minY, ASAD_MINI.maxY)
  const asadY = (190 + adShift - (20 + srasShift)) / 1.7
  const asadP = 190 + adShift - 0.9 * asadY

  const phaseDescriptions: Record<1 | 2 | 3 | 4, { title: string; body: string }> =
    direction === 'expansion'
      ? {
          1: {
            title: '1. fáza: Nerovnováha na trhu peňazí (+M)',
            body: 'Centrálna banka zvýši peňažnú zásobu (napr. nákupom dlhopisov — QE). Skutočné reálne peňažné zostatky M₁/P sú vyššie než dopytované Md. Ľudia majú prebytočnú hotovosť a chcú za ňu nakupovať nepeňažné aktíva (dlhopisy).',
          },
          2: {
            title: '2. fáza: Trh dlhopisov a pokles úrokovej miery (r↓)',
            body: 'Prebytočný dopyt po dlhopisoch zvýši ich trhovú cenu P_B. Keďže očakávaný výnos je r_E = R_E / P_B, rast ceny dlhopisov ZNÍŽI nominálnu úrokovú mieru r_N (vyčistenie trhu peňazí v bode B).',
          },
          3: {
            title: '3. fáza: Krátkodobý rast investícií a produktu (AD doprava)',
            body: 'Lacnejšie úvery stimulujú investície I a spotrebu C → krivka AD sa posúva doprava, reálny produkt Y krátkodobo rastie nad potenciál Y* (v krátkom období peniaze NIE SÚ neutrálne!). Rast Y zvyšuje transakčný dopyt Md.',
          },
          4: {
            title: '4. fáza: Rast cenovej hladiny P → NEUTRALITA PEŇAZÍ',
            body: 'Prehriata ekonomika tlačí mzdy a ceny P nahor (SRAS sa posúva nahor k LRAS). Rast P znižuje reálnu peňažnú zásobu M₁/P₂ späť na pôvodnú úroveň M₀/P₀! Produkt Y sa vráti na Y* — v dlhom období ovplyvnili peniaze IBA cenovú hladinu P.',
          },
        }
      : {
          1: {
            title: '1. fáza: Nerovnováha na trhu peňazí (−M)',
            body: 'Centrálna banka zníži peňažnú zásobu (predaj dlhopisov, zvýšenie PMR alebo repo sadzby). Skutočné peňažné zostatky sú menšie než dopytované Md → ľudia predávajú dlhopisy, aby získali hotovosť.',
          },
          2: {
            title: '2. fáza: Pokles cien dlhopisov a rast úrokovej miery (r↑)',
            body: 'Nadbytočný predaj dlhopisov tlačí ich cenu P_B nadol, čím rastie ich výnosnosť r_E = R_E / P_B → úroková miera r_N rastie.',
          },
          3: {
            title: '3. fáza: Krátkodobý pokles investícií a produktu (AD doľava)',
            body: 'Drahšie úvery tlmia investície I aj spotrebu → AD sa posúva doľava, reálny produkt Y v krátkom období klesá pod potenciál Y* (recesná medzera).',
          },
          4: {
            title: '4. fáza: Pokles cenovej hladiny P → NEUTRALITA PEŇAZÍ',
            body: 'V dlhom období pokles cien P a miezd posunie SRAS nadol k LRAS, reálna peňažná zásoba M₁/P₂ sa vráti na pôvodnú úroveň a produkt Y sa vráti na Y* pri trvalo nižšej cenovej hladine P.',
          },
        }

  // TAB 2: Money Multiplier & Expenditure Multipliers
  const [crInput, setCrInput] = useState(100) // Obeživo Cr (mld.)
  const [dInput, setDInput] = useState(400) // Depozita D (mld.)
  const [pmrPct, setPmrPct] = useState(12.5) // PMR = rr * 100
  const [deltaMb, setDeltaMb] = useState(20) // Zásah CB ΔMB (mld.)

  const rr = pmrPct / 100
  const crRatio = dInput > 0 ? crInput / dInput : 0
  const reservesR = dInput * rr
  const moneyStockM = crInput + dInput
  const moneyBaseMB = crInput + reservesR
  const mm = (crRatio + 1) / (crRatio + rr)
  const deltaM = deltaMb * mm

  // Expenditure multipliers (Exercise 5.5)
  const [mpc, setMpc] = useState(0.7)
  const [taxRate, setTaxRate] = useState(20) // t in %
  const [deltaPolicy, setDeltaPolicy] = useState(20) // mld.
  const alphaG = 1 / (1 - mpc * (1 - taxRate / 100))
  const alphaT = (mpc) / (1 - mpc * (1 - taxRate / 100))

  // TAB 3: Exact IS-LM algebraic constructor (Exercise 4.1 & 5.2!)
  const [caa, setCaa] = useState(300)
  const [bCa, setBCa] = useState(10)
  const [cParam, setCParam] = useState(0.7)
  const [tParam, setTParam] = useState(15)
  const [ia, setIa] = useState(1500)
  const [bI, setBI] = useState(90)
  const [gParam, setGParam] = useState(500)
  const [taParam, setTaParam] = useState(100)
  const [trParam, setTrParam] = useState(150)
  const [mpParam, setMpParam] = useState(3000)
  const [kParam, setKParam] = useState(0.8)
  const [hParam, setHParam] = useState(100)
  const [r1Test, setR1Test] = useState(2)
  const [r2Test, setR2Test] = useState(3)

  const alphaCalc = 1 / (1 - cParam * (1 - tParam / 100))
  const aBase = caa + ia + gParam - cParam * taParam + cParam * trParam
  const bTotal = bCa + bI
  const aAtR = (r: number) => aBase - bTotal * r
  const yIsAtR = (r: number) => alphaCalc * aAtR(r)
  const yLmAtR = (r: number) => (mpParam + hParam * r) / kParam

  // Intersection: alpha * (aBase - bTotal * r) = (mpParam + hParam * r) / kParam
  const rEqCalc =
    (alphaCalc * aBase - mpParam / kParam) / (alphaCalc * bTotal + hParam / kParam)
  const yEqCalc = yLmAtR(rEqCalc)

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
            Makro 2 · Prednáška 3 & Cvičenia 4, 5
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Trh peňazí, Transmisný mechanizmus & Multiplikátory
          </h1>
        </div>
        <p className="text-sm text-slate-600 mt-1">
          4 fázy transmisného mechanizmu a neutralita peňazí (skúška #18), peňažný a výdajový multiplikátor (skúška #5) a algebraická konštrukcia IS–LM.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setTab('transmission')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'transmission' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          1. Transmisný mechanizmus (4 fázy)
        </button>
        <button
          type="button"
          onClick={() => setTab('multipliers')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'multipliers' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Coins className="w-4 h-4" />
          2. Peňažný & Výdajový multiplikátor
        </button>
        <button
          type="button"
          onClick={() => setTab('islm-builder')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'islm-builder' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4" />
          3. Konštrukcia IS–LM z rovníc
        </button>
      </div>

      {/* TAB 1: TRANSMISSION MECHANISM */}
      {tab === 'transmission' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase mr-1">Zásah CB:</span>
              <button
                type="button"
                onClick={() => {
                  setDirection('expansion')
                  setPhase(1)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  direction === 'expansion'
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Expanzia (+M / Kvantitatívne uvoľňovanie)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDirection('restriction')
                  setPhase(1)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  direction === 'restriction'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                Reštrikcia (−M / predaj dlhopisov)
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={phase === 1}
                onClick={() => setPhase((p) => (p > 1 ? ((p - 1) as 1 | 2 | 3 | 4) : 1))}
                className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {([1, 2, 3, 4] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPhase(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors ${
                    phase === p
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Fáza {p}
                </button>
              ))}
              <button
                type="button"
                disabled={phase === 4}
                onClick={() => setPhase((p) => (p < 4 ? ((p + 1) as 1 | 2 | 3 | 4) : 4))}
                className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <ExplainerBox
            title={phaseDescriptions[phase].title}
            variant={phase === 4 ? 'success' : phase === 2 ? 'warning' : 'info'}
            badge={phase === 4 ? 'Dlhé obdobie · Neutralita peňazí' : `Krok ${phase} zo 4`}
          >
            <p>{phaseDescriptions[phase].body}</p>
          </ExplainerBox>

          {/* 3 Synchronized Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* 1. Money Market */}
            <BaseSvgChart
              bounds={MM_BOUNDS}
              xLabel="Reálna peňažná zásoba (M / P)"
              yLabel="Úroková miera (r_N)"
              xTicks={[25, 50, 75]}
              yTicks={[2, 5, 8]}
              formatYTick={(v) => `${v}%`}
              title="1. Trh peňazí (Fázy 1–4)"
              subtitle={phase === 4 ? 'M₁/P₂ sa vrátilo na pôvodné M₀/P₀!' : 'Rovnováha Md = Ms/P'}
            >
              {/* Ghost M0/P0 */}
              <line x1={mmMap.toX(50)} y1={MM_BOUNDS.padTop} x2={mmMap.toX(50)} y2={MM_BOUNDS.height - MM_BOUNDS.padBottom} stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 5" />
              {/* Current M/P */}
              <line x1={mmMap.toX(msCurrent)} y1={MM_BOUNDS.padTop} x2={mmMap.toX(msCurrent)} y2={MM_BOUNDS.height - MM_BOUNDS.padBottom} stroke="#d97706" strokeWidth="3" />
              <text x={mmMap.toX(msCurrent) + 5} y={MM_BOUNDS.padTop + 14} className="fill-amber-700 text-[10px] font-bold">
                {phase === 4 ? 'M₁/P₂ = M₀/P₀' : 'M₁/P₀'}
              </text>
              {/* Ghost Md0 */}
              {md0Seg && <line x1={mmMap.toX(md0Seg.x1)} y1={mmMap.toY(md0Seg.y1)} x2={mmMap.toX(md0Seg.x2)} y2={mmMap.toY(md0Seg.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
              {/* Current Md */}
              {md1Seg && <line x1={mmMap.toX(md1Seg.x1)} y1={mmMap.toY(md1Seg.y1)} x2={mmMap.toX(md1Seg.x2)} y2={mmMap.toY(md1Seg.y2)} stroke="#2563eb" strokeWidth="3" />}
              {/* Point */}
              <circle cx={mmMap.toX(msCurrent)} cy={mmMap.toY(rMoneyEq)} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              {phase === 1 && (
                <text x={mmMap.toX(50 + sign * 11)} y={mmMap.toY(5) - 10} textAnchor="middle" className="fill-rose-700 text-[10px] font-extrabold">
                  {direction === 'expansion' ? 'Prebytok M' : 'Nedostatok M'}
                </text>
              )}
              {mdShift !== 0 && phase === 3 && (
                <text x={mmMap.toX(82)} y={mmMap.toY(4)} className="fill-blue-700 text-[10px] font-bold">
                  Md₁ (rast Y)
                </text>
              )}
            </BaseSvgChart>

            {/* 2. Bond Market */}
            <BaseSvgChart
              bounds={BOND_BOUNDS}
              xLabel="Množstvo dlhopisov (Q_B)"
              yLabel="Cena dlhopisov (P_B)"
              xTicks={[25, 50, 75]}
              yTicks={[75, 100, 125]}
              title="2. Trh dlhopisov (Fáza 1 → 2)"
              subtitle="r_E = R_E / P_B (cena a výnos sa hýbu opačne!)"
            >
              {bondD0 && <line x1={bondMap.toX(bondD0.x1)} y1={bondMap.toY(bondD0.y1)} x2={bondMap.toX(bondD0.x2)} y2={bondMap.toY(bondD0.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
              {bondS0 && <line x1={bondMap.toX(bondS0.x1)} y1={bondMap.toY(bondS0.y1)} x2={bondMap.toX(bondS0.x2)} y2={bondMap.toY(bondS0.y2)} stroke="#059669" strokeWidth="3" />}
              {bondD1 && <line x1={bondMap.toX(bondD1.x1)} y1={bondMap.toY(bondD1.y1)} x2={bondMap.toX(bondD1.x2)} y2={bondMap.toY(bondD1.y2)} stroke="#2563eb" strokeWidth="3" />}
              <circle cx={bondMap.toX(bondQ)} cy={bondMap.toY(bondP)} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              <text x={bondMap.toX(bondQ) + 8} y={bondMap.toY(bondP) - 6} className="fill-indigo-900 text-[10px] font-bold">
                P_B = {formatSk(bondP, 0)}
              </text>
            </BaseSvgChart>

            {/* 3. AS-AD */}
            <BaseSvgChart
              bounds={ASAD_MINI}
              xLabel="Reálny produkt (Y)"
              yLabel="Cenová hladina (P)"
              xTicks={[50, 100, 150]}
              yTicks={[50, 100, 150]}
              title="3. Model AS–AD (Fáza 3 → 4)"
              subtitle={phase === 4 ? 'Návrat na Y* pri vyššej/nižšej cene P' : 'Krátkodobý posun AD'}
            >
              <line x1={asadMap.toX(100)} y1={ASAD_MINI.padTop} x2={asadMap.toX(100)} y2={ASAD_MINI.height - ASAD_MINI.padBottom} stroke="#7c3aed" strokeWidth="2" strokeDasharray="6 4" />
              {ad0 && <line x1={asadMap.toX(ad0.x1)} y1={asadMap.toY(ad0.y1)} x2={asadMap.toX(ad0.x2)} y2={asadMap.toY(ad0.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
              {sras0 && <line x1={asadMap.toX(sras0.x1)} y1={asadMap.toY(sras0.y1)} x2={asadMap.toX(sras0.x2)} y2={asadMap.toY(sras0.y2)} stroke="#6ee7b7" strokeWidth="2" strokeDasharray="5 5" />}
              {ad1 && <line x1={asadMap.toX(ad1.x1)} y1={asadMap.toY(ad1.y1)} x2={asadMap.toX(ad1.x2)} y2={asadMap.toY(ad1.y2)} stroke="#2563eb" strokeWidth="3" />}
              {sras1 && <line x1={asadMap.toX(sras1.x1)} y1={asadMap.toY(sras1.y1)} x2={asadMap.toX(sras1.x2)} y2={asadMap.toY(sras1.y2)} stroke="#059669" strokeWidth="3" />}
              <circle cx={asadMap.toX(asadY)} cy={asadMap.toY(asadP)} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
              <text x={asadMap.toX(asadY) + 7} y={asadMap.toY(asadP) - 6} className="fill-indigo-900 text-[10px] font-bold">
                Y={formatSk(asadY, 0)}, P={formatSk(asadP, 0)}
              </text>
            </BaseSvgChart>
          </div>
        </div>
      )}

      {/* TAB 2: MONEY MULTIPLIER & FISCAL MULTIPLIERS */}
      {tab === 'multipliers' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {/* Money Multiplier Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Peňažný multiplikátor (mm) & Peňažná báza (MB)
                </h3>
                <p className="text-xs text-slate-500">
                  Skúška #5 & Cvičenie 4: mm = (cr + 1) / (cr + rr)
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setCrInput(100)
                    setDInput(400)
                    setPmrPct(12.5)
                    setDeltaMb(20)
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200"
                >
                  Cv. 4.3 (QE +20 mld.)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCrInput(30)
                    setDInput(70)
                    setPmrPct(2)
                    setDeltaMb(10)
                  }}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"
                >
                  Cv. 4.2 (30/70, PMR 2%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <KpiCard label="Peňažná zásoba M (Cr + D)" value={`${formatSk(moneyStockM, 0)} mld.`} subtext={`MB (Cr + R) = ${formatSk(moneyBaseMB, 1)} mld.`} />
              <KpiCard label="Peňažný multiplikátor (mm)" value={formatSk(mm, 3)} tone="indigo" subtext={`cr = ${formatSk(crRatio, 3)} | rr = ${formatSk(rr, 3)}`} />
              <KpiCard label="Bankové rezervy R" value={`${formatSk(reservesR, 1)} mld.`} subtext={`PMR = ${formatSk(pmrPct, 2)} %`} />
              <KpiCard label="Prírastok ΔM = mm × ΔMB" value={`+${formatSk(deltaM, 2)} mld.`} tone="positive" subtext={`Nové M = ${formatSk(moneyStockM + deltaM, 2)} mld.`} />
            </div>

            <div className="space-y-3.5 pt-2">
              <SliderControl label="Obeživo (hotovosť)" symbol="Cr" value={crInput} min={10} max={400} step={10} unit=" mld." onChange={setCrInput} />
              <SliderControl label="Bankové vklady (depozitá)" symbol="D" value={dInput} min={50} max={800} step={10} unit=" mld." accentColor="emerald" onChange={setDInput} />
              <SliderControl label="Povinná miera rezerv (PMR = rr × 100)" symbol="rr" value={pmrPct} min={1} max={25} step={0.5} unit=" %" accentColor="amber" onChange={setPmrPct} />
              <SliderControl label="Zásah centrálnej banky (emisia / nákup dlhopisov)" symbol="ΔMB" value={deltaMb} min={0} max={100} step={5} unit=" mld." accentColor="violet" onChange={setDeltaMb} />
            </div>
          </div>

          {/* Expenditure / Tax / Transfer Multipliers */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Fiškálne multiplikátory (3-sektorová ekonomika)
                </h3>
                <p className="text-xs text-slate-500">
                  Cvičenie 5, príklad 5 & Skúška #6 (medzný sklon k spotrebe c)
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMpc(0.7)
                  setTaxRate(20)
                  setDeltaPolicy(20)
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200"
              >
                Cv. 5.5 (c=0,7; t=20%)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <KpiCard
                label="Výdajový α_G"
                value={formatSk(alphaG, 2)}
                tone="indigo"
                subtext={`ΔY = +${formatSk(alphaG * deltaPolicy, 1)} mld.`}
              />
              <KpiCard
                label="Daňový α_T"
                value={`−${formatSk(alphaT, 2)}`}
                tone="negative"
                subtext={`ΔY = −${formatSk(alphaT * deltaPolicy, 1)} mld.`}
              />
              <KpiCard
                label="Transferový α_TR"
                value={`+${formatSk(alphaT, 2)}`}
                tone="positive"
                subtext={`ΔY = +${formatSk(alphaT * deltaPolicy, 1)} mld.`}
              />
            </div>

            <div className="space-y-3.5 pt-2">
              <SliderControl label="Medzný sklon k spotrebe" symbol="c" value={mpc} min={0.1} max={0.95} step={0.05} displayValue={formatSk(mpc, 2)} accentColor="blue" hint="O koľko vzrastie spotreba, keď disponibilný dôchodok vzrastie o 1 Kč." onChange={setMpc} />
              <SliderControl label="Sadzba dôchodkovej dane" symbol="t" value={taxRate} min={0} max={50} step={1} unit=" %" accentColor="rose" onChange={setTaxRate} />
              <SliderControl label="Veľkosť zmeny (ΔG, ΔTA alebo ΔTR)" symbol="Δ" value={deltaPolicy} min={5} max={100} step={5} unit=" mld." accentColor="violet" onChange={setDeltaPolicy} />
            </div>

            <ExplainerBox title="Prečo je daňový a transferový multiplikátor slabší než vládny?" variant="tip">
              <p>
                Pri vládnych výdavkoch (<code>ΔG</code>) sa celá suma ihneď premení na agregátny dopyt (<code>α = 1 / [1 − c(1−t)]</code>). Pri transferoch (<code>ΔTR</code>) a autonómnych daniach (<code>ΔTA</code>) domácnosti časť peňazí usporia a minú len podiel <code>c</code> — preto je v čitateli <code>c</code>!
              </p>
            </ExplainerBox>
          </div>
        </div>
      )}

      {/* TAB 3: EXACT IS-LM CONSTRUCTOR FROM EQUATIONS */}
      {tab === 'islm-builder' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCaa(300); setBCa(10); setCParam(0.7); setTParam(15)
                setIa(1500); setBI(90); setGParam(500); setTaParam(100); setTrParam(150)
                setMpParam(3000); setKParam(0.8); setHParam(100); setR1Test(2); setR2Test(3)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"
            >
              Načítať Cvičenie 4.1 (r = 2 % a 3 %)
            </button>
            <button
              type="button"
              onClick={() => {
                setCaa(200); setBCa(20); setCParam(0.5); setTParam(20)
                setIa(1000); setBI(100); setGParam(200); setTaParam(110); setTrParam(80)
                setMpParam(1500); setKParam(0.9); setHParam(120); setR1Test(1); setR2Test(3)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Načítať Cvičenie 5.2 (r = 1 % a 3 %)
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            <div className="xl:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Parametre 3-sektorovej ekonomiky
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  { label: 'C_AA (r=0)', val: caa, set: setCaa },
                  { label: 'b(CA)', val: bCa, set: setBCa },
                  { label: 'c (MPC)', val: cParam, set: setCParam, step: 0.05 },
                  { label: 't (daň %)', val: tParam, set: setTParam },
                  { label: 'I_A (r=0)', val: ia, set: setIa },
                  { label: 'b(I)', val: bI, set: setBI },
                  { label: 'G (vláda)', val: gParam, set: setGParam },
                  { label: 'T_A (aut. daň)', val: taParam, set: setTaParam },
                  { label: 'TR (transfery)', val: trParam, set: setTrParam },
                  { label: 'M/P (peniaze)', val: mpParam, set: setMpParam },
                  { label: 'k (citl. Y)', val: kParam, set: setKParam, step: 0.1 },
                  { label: 'h (citl. r)', val: hParam, set: setHParam },
                ].map((f) => (
                  <label key={f.label} className="block space-y-1">
                    <span className="font-semibold text-slate-600">{f.label}</span>
                    <input
                      type="number"
                      step={f.step ?? 1}
                      value={f.val}
                      onChange={(e) => f.set(parseFloat(e.target.value) || 0)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono text-xs"
                    />
                  </label>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600">Prvá sadzba r₁ (%)</span>
                  <input type="number" value={r1Test} onChange={(e) => setR1Test(parseFloat(e.target.value) || 0)} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono" />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-slate-600">Druhá sadzba r₂ (%)</span>
                  <input type="number" value={r2Test} onChange={(e) => setR2Test(parseFloat(e.target.value) || 0)} className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 font-mono" />
                </label>
              </div>
            </div>

            <div className="xl:col-span-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Krok-za-krokom výpočet bodov IS & LM
              </h3>

              <div className="space-y-2.5 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-sans font-bold text-slate-700 mb-1">1. Výdajový multiplikátor α:</div>
                  α = 1 / [1 − {formatSk(cParam, 2)}·(1 − {formatSk(tParam / 100, 2)})] = <strong className="text-indigo-700">{formatSk(alphaCalc, 3)}</strong>
                </div>

                <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200">
                  <div className="font-sans font-bold text-indigo-900 mb-1">2. Body krivky IS (Y* = α · A(r)):</div>
                  <div>Pri r₁ = {r1Test}%: A₁ = {formatSk(aAtR(r1Test), 1)} → <strong>Y_IS = {formatSk(yIsAtR(r1Test), 2)} mld.</strong></div>
                  <div>Pri r₂ = {r2Test}%: A₂ = {formatSk(aAtR(r2Test), 1)} → <strong>Y_IS = {formatSk(yIsAtR(r2Test), 2)} mld.</strong></div>
                </div>

                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                  <div className="font-sans font-bold text-amber-900 mb-1">3. Body krivky LM (M/P = k·Y − h·r):</div>
                  <div>Pri r₁ = {r1Test}%: Y_LM = ({mpParam} + {hParam}·{r1Test}) / {formatSk(kParam, 1)} = <strong>{formatSk(yLmAtR(r1Test), 2)} mld.</strong></div>
                  <div>Pri r₂ = {r2Test}%: Y_LM = ({mpParam} + {hParam}·{r2Test}) / {formatSk(kParam, 1)} = <strong>{formatSk(yLmAtR(r2Test), 2)} mld.</strong></div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="font-sans font-bold text-emerald-900 mb-1">4. Súčasná rovnováha IS = LM:</div>
                  <div className="text-sm font-extrabold text-emerald-950">
                    r* = {formatSk(rEqCalc, 2)} % &nbsp;|&nbsp; Y* = {formatSk(yEqCalc, 2)} mld.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
