import React, { useState, useMemo } from 'react'
import { RotateCcw, ArrowDownToLine, Briefcase } from 'lucide-react'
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

type DerivTab = 'ad-from-islm' | 'sras-from-labor'

const ISLM_D: ChartBounds = {
  width: 460,
  height: 320,
  padLeft: 58,
  padRight: 22,
  padTop: 22,
  padBottom: 46,
  minX: 700,
  maxX: 1300,
  minY: 0,
  maxY: 7,
}

const MM_D: ChartBounds = {
  width: 460,
  height: 320,
  padLeft: 58,
  padRight: 22,
  padTop: 22,
  padBottom: 46,
  minX: 200,
  maxX: 500,
  minY: 0,
  maxY: 7,
}

const AD_D: ChartBounds = {
  width: 460,
  height: 320,
  padLeft: 58,
  padRight: 22,
  padTop: 22,
  padBottom: 46,
  minX: 700,
  maxX: 1300,
  minY: 0.7,
  maxY: 1.5,
}

const LABOR_D: ChartBounds = {
  width: 440,
  height: 310,
  padLeft: 58,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 4.2,
  maxX: 5.2,
  minY: 22,
  maxY: 28,
}

const PROD_D: ChartBounds = {
  width: 440,
  height: 310,
  padLeft: 58,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 4.2,
  maxX: 5.2,
  minY: 1400,
  maxY: 2400,
}

const SRAS_D: ChartBounds = {
  width: 440,
  height: 310,
  padLeft: 58,
  padRight: 20,
  padTop: 22,
  padBottom: 46,
  minX: 1500,
  maxX: 2400,
  minY: 0.92,
  maxY: 1.08,
}

export const AdAsDerivationModule: React.FC = () => {
  const [tab, setTab] = useState<DerivTab>('ad-from-islm')

  // TAB 1: AD from IS-LM (Exercise 5, Task 9 exact parameters!)
  // M = 350, k = 0.5, h = 50 -> LM: r = 0.01*Y - (M/P)/50
  // IS passes through (1000, 3): r = 13 - 0.01*Y
  const [priceP, setPriceP] = useState<number>(1.2)
  const M = 350
  const mp0 = 350 // at P1 = 1.0
  const mp1 = M / priceP
  const yEq1 = 650 + mp1
  const rEq1 = 13 - 0.01 * yEq1
  const yLm3 = (mp1 + 150) / 0.5 // Y on LM at r=3% (Ex 5.9 check: 883.33!)
  const yLm5 = (mp1 + 250) / 0.5 // Y on LM at r=5% (Ex 5.9 check: 1083.33!)

  const islmMap = createCoordMapper(ISLM_D)
  const mmMap = createCoordMapper(MM_D)
  const adMap = createCoordMapper(AD_D)

  const isSeg = clipLineToBox(-0.01, 13, ISLM_D.minX, ISLM_D.maxX, ISLM_D.minY, ISLM_D.maxY)
  const lm0Seg = clipLineToBox(0.01, -mp0 / 50, ISLM_D.minX, ISLM_D.maxX, ISLM_D.minY, ISLM_D.maxY)
  const lm1Seg = clipLineToBox(0.01, -mp1 / 50, ISLM_D.minX, ISLM_D.maxX, ISLM_D.minY, ISLM_D.maxY)

  // Money demand at Y0=1000: r = 10 - (M/P)/50; at Y1: r = (0.5*Y1 - M/P)/50
  const md0Seg = clipLineToBox(-0.02, 10, MM_D.minX, MM_D.maxX, MM_D.minY, MM_D.maxY)
  const md1Seg = clipLineToBox(-0.02, (0.5 * yEq1) / 50, MM_D.minX, MM_D.maxX, MM_D.minY, MM_D.maxY)

  const adCurvePath = useMemo(() => {
    const pts: string[] = []
    for (let p = 0.78; p <= 1.45; p += 0.02) {
      const y = 650 + M / p
      if (y >= AD_D.minX && y <= AD_D.maxX) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${adMap.toX(y).toFixed(1)} ${adMap.toY(p).toFixed(1)}`)
      }
    }
    return pts.join(' ')
  }, [adMap])

  // TAB 2: SRAS from Labor Market + Production Function (Exercise 5, Task 10 exact parameters!)
  // W_nom = 25 000 Kč (sticky nominal wage), P1 = 1.0 -> W/P = 25.0 tis. Kč, L1 = 4.75 mil., Y1 = 2000 mld.
  // At P2 = 0.98 (2% deflation): W/P = 25 510.2 Kč (25.5102 tis.), L2 = 4.60 mil., Y2 = 1800 mld.!
  const [priceSras, setPriceSras] = useState<number>(0.98)
  const wNom = 25000
  const realWageK = wNom / priceSras / 1000 // in tis. Kč (25.5102 at P=0.98)
  // Linearized around (L=4.75, W/P=25.0) and (L=4.60, W/P=25.5102): slope d(W/P)/dL = -0.5102 / 0.15 = -3.4014
  const dlSlope = -3.4014
  const dlInt = 25 - dlSlope * 4.75 // 41.1566
  const slSlope = 3.4
  const slInt = 25 - slSlope * 4.75 // 8.85

  const lDem = (realWageK - dlInt) / dlSlope // 4.60 mil. at P = 0.98!
  const lSup = (realWageK - slInt) / slSlope
  const lActual = Math.min(lDem, lSup) // short-side rule on labor market (or firms hire along D_L when W/P rises; when W/P falls, short-run firms hire more along D_L up to capacity)
  // Exact production function mapping L=4.75 -> 2000 and L=4.60 -> 1800
  const yFromL = (l: number) => 2000 + ((l - 4.75) / 0.15) * 200
  const lEmployed = priceSras <= 1 ? lDem : Math.min(5.05, lDem)
  const ySras = yFromL(lEmployed)

  const laborMap = createCoordMapper(LABOR_D)
  const prodMap = createCoordMapper(PROD_D)
  const srasMap = createCoordMapper(SRAS_D)

  const dlSeg = clipLineToBox(dlSlope, dlInt, LABOR_D.minX, LABOR_D.maxX, LABOR_D.minY, LABOR_D.maxY)
  const slSeg = clipLineToBox(slSlope, slInt, LABOR_D.minX, LABOR_D.maxX, LABOR_D.minY, LABOR_D.maxY)
  const prodSeg = clipLineToBox(200 / 0.15, 2000 - (200 / 0.15) * 4.75, PROD_D.minX, PROD_D.maxX, PROD_D.minY, PROD_D.maxY)

  const srasPath = useMemo(() => {
    const pts: string[] = []
    for (let p = 0.94; p <= 1.06; p += 0.005) {
      const rw = wNom / p / 1000
      const l = (rw - dlInt) / dlSlope
      const y = yFromL(l)
      if (y >= SRAS_D.minX && y <= SRAS_D.maxX) {
        pts.push(`${pts.length === 0 ? 'M' : 'L'} ${srasMap.toX(y).toFixed(1)} ${srasMap.toY(p).toFixed(1)}`)
      }
    }
    return pts.join(' ')
  }, [srasMap])

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
            Makro 2 · Cvičenie 5 (Príklady 9 & 10)
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Odvodenie krivky AD (z IS–LM) & SRAS (z trhu práce)
          </h1>
        </div>
        <p className="text-sm text-slate-600 mt-1">
          Dve kľúčové 3-grafové odvodenia z 5. cvičenia s presnými číslami zo zadania — uvidíš, prečo AD klesá a prečo krátkodobá AS rastie.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setTab('ad-from-islm')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'ad-from-islm' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ArrowDownToLine className="w-4 h-4" />
          1. Odvodenie AD z IS–LM (Príklad 9)
        </button>
        <button
          type="button"
          onClick={() => setTab('sras-from-labor')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'sras-from-labor' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          2. Konštrukcia SRAS z trhu práce (Príklad 10)
        </button>
      </div>

      {/* TAB 1: AD FROM IS-LM */}
      {tab === 'ad-from-islm' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[260px]">
              <SliderControl
                label="Cenová hladina P (východisková P₁ = 1,00; v Cvičení 5.9 rastie na P₂ = 1,20)"
                symbol="P"
                value={priceP}
                min={0.8}
                max={1.4}
                step={0.05}
                displayValue={formatSk(priceP, 2)}
                accentColor="rose"
                onChange={setPriceP}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPriceP(1.2)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
              >
                Cvičenie 5.9 (P₂ = 1,2)
              </button>
              <button
                type="button"
                onClick={() => setPriceP(1.0)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" /> P₁ = 1,0
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard label="Reálna peňažná zásoba (M/P)" value={`${formatSk(mp1, 2)} mld.`} tone="warning" subtext="M = 350 mld. (fixná)" />
            <KpiCard label="Body novej LM (3 % / 5 %)" value={`${formatSk(yLm3, 0)} / ${formatSk(yLm5, 0)}`} tone="indigo" subtext="Cv. 5.9: 883,3 / 1083,3" />
            <KpiCard label="Rovnovážny produkt Y (na AD)" value={`${formatSk(yEq1, 1)} mld.`} tone={yEq1 < 1000 ? 'negative' : 'positive'} subtext="Pôvodne Y₁ = 1000 mld." />
            <KpiCard label="Rovnovážna sadzba r" value={`${formatSk(rEq1, 2)} %`} tone="neutral" subtext="Pôvodne r₁ = 3,00 %" />
          </div>

          {/* 3 Synchronized Charts in Classic L-Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Top-Left: IS-LM */}
            <BaseSvgChart
              bounds={ISLM_D}
              xLabel="Produkt (Y v mld.)"
              yLabel="Úroková miera (r %)"
              xTicks={[700, 850, 1000, 1150, 1300]}
              yTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
              formatYTick={(v) => `${v}%`}
              title="1. Model IS–LM (posun LM pri zmene P)"
              subtitle="Vyššia cenová hladina P znižuje M/P → LM sa posúva doľava → r rastie, Y klesá."
            >
              {lm0Seg && <line x1={islmMap.toX(lm0Seg.x1)} y1={islmMap.toY(lm0Seg.y1)} x2={islmMap.toX(lm0Seg.x2)} y2={islmMap.toY(lm0Seg.y2)} stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 5" />}
              {isSeg && <line x1={islmMap.toX(isSeg.x1)} y1={islmMap.toY(isSeg.y1)} x2={islmMap.toX(isSeg.x2)} y2={islmMap.toY(isSeg.y2)} stroke="#4f46e5" strokeWidth="3" />}
              {lm1Seg && <line x1={islmMap.toX(lm1Seg.x1)} y1={islmMap.toY(lm1Seg.y1)} x2={islmMap.toX(lm1Seg.x2)} y2={islmMap.toY(lm1Seg.y2)} stroke="#d97706" strokeWidth="3" />}
              <circle cx={islmMap.toX(1000)} cy={islmMap.toY(3)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
              <line x1={islmMap.toX(islmMap.clampX(yEq1))} y1={islmMap.toY(islmMap.clampY(rEq1))} x2={islmMap.toX(islmMap.clampX(yEq1))} y2={ISLM_D.height - ISLM_D.padBottom} stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx={islmMap.toX(islmMap.clampX(yEq1))} cy={islmMap.toY(islmMap.clampY(rEq1))} r="6" fill="#2563eb" stroke="#fff" strokeWidth="2" />
              <text x={islmMap.toX(islmMap.clampX(yEq1)) + 8} y={islmMap.toY(islmMap.clampY(rEq1)) - 8} className="fill-blue-900 text-[11px] font-bold">
                E₂ ({formatSk(yEq1, 0)}; {formatSk(rEq1, 1)}%)
              </text>
            </BaseSvgChart>

            {/* Top-Right: Money Market */}
            <BaseSvgChart
              bounds={MM_D}
              xLabel="Reálna peňažná zásoba (M / P v mld.)"
              yLabel="Úroková miera (r %)"
              xTicks={[200, 275, 350, 425, 500]}
              yTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
              formatYTick={(v) => `${v}%`}
              title="2. Trh peňazí (pokles reálnej zásoby M/P)"
              subtitle={`Pri M = 350 a P = ${formatSk(priceP, 2)} je reálna zásoba M/P = ${formatSk(mp1, 1)} mld.`}
            >
              <line x1={mmMap.toX(350)} y1={MM_D.padTop} x2={mmMap.toX(350)} y2={MM_D.height - MM_D.padBottom} stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 5" />
              <line x1={mmMap.toX(mmMap.clampX(mp1))} y1={MM_D.padTop} x2={mmMap.toX(mmMap.clampX(mp1))} y2={MM_D.height - MM_D.padBottom} stroke="#d97706" strokeWidth="3" />
              {md0Seg && <line x1={mmMap.toX(md0Seg.x1)} y1={mmMap.toY(md0Seg.y1)} x2={mmMap.toX(md0Seg.x2)} y2={mmMap.toY(md0Seg.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
              {md1Seg && <line x1={mmMap.toX(md1Seg.x1)} y1={mmMap.toY(md1Seg.y1)} x2={mmMap.toX(md1Seg.x2)} y2={mmMap.toY(md1Seg.y2)} stroke="#2563eb" strokeWidth="3" />}
              <circle cx={mmMap.toX(350)} cy={mmMap.toY(3)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
              <circle cx={mmMap.toX(mmMap.clampX(mp1))} cy={mmMap.toY(mmMap.clampY(rEq1))} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
            </BaseSvgChart>

            {/* Bottom-Left: Derived AD Curve */}
            <BaseSvgChart
              bounds={AD_D}
              xLabel="Reálny produkt (Y v mld.)"
              yLabel="Cenová hladina (P)"
              xTicks={[700, 850, 1000, 1150, 1300]}
              yTicks={[0.8, 1.0, 1.2, 1.4]}
              formatYTick={(v) => formatSk(v, 1)}
              title="3. Odvodená krivka agregátneho dopytu (AD)"
              subtitle="Zdieľa os Y s grafom IS–LM nad sebou — každý bod AD je rovnováhou IS = LM pri danom P!"
            >
              <path d={adCurvePath} fill="none" stroke="#2563eb" strokeWidth="3" />
              <circle cx={adMap.toX(1000)} cy={adMap.toY(1.0)} r="5" fill="#fff" stroke="#64748b" strokeWidth="2" />
              <text x={adMap.toX(1000) + 8} y={adMap.toY(1.0) + 4} className="fill-slate-600 text-[10.5px] font-bold">
                A (1000; 1,0)
              </text>
              <line x1={adMap.toX(adMap.clampX(yEq1))} y1={AD_D.padTop} x2={adMap.toX(adMap.clampX(yEq1))} y2={adMap.toY(adMap.clampY(priceP))} stroke="#4f46e5" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx={adMap.toX(adMap.clampX(yEq1))} cy={adMap.toY(adMap.clampY(priceP))} r="6.5" fill="#4f46e5" stroke="#fff" strokeWidth="2.5" />
              <text x={adMap.toX(adMap.clampX(yEq1)) + 8} y={adMap.toY(adMap.clampY(priceP)) - 8} className="fill-indigo-900 text-[11px] font-extrabold">
                B ({formatSk(yEq1, 0)}; {formatSk(priceP, 2)})
              </text>
            </BaseSvgChart>

            <div className="flex items-center">
              <ExplainerBox title="Prečo má krivka AD klesajúci sklon? (Keynesov efekt)" variant="info">
                <p>
                  Keď vzrastie cenová hladina z <code>P₁ = 1,0</code> na <code>P₂ = 1,2</code> pri nezmenenej nominálnej peňažnej zásobe <code>M = 350</code>, klesne <strong>reálna peňažná zásoba</strong> <code>M/P</code> z 350 na <strong>291,67 mld.</strong>
                </p>
                <p>
                  To posunie krivku <strong>LM doľava</strong>, zvýši úrokovú mieru <strong>r</strong>, utlmí investície a zníži rovnovážny produkt <strong>Y</strong> — preto je medzi <code>P</code> a <code>Y</code> nepriamy vzťah (klesajúca AD)!
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SRAS FROM LABOR MARKET & PRODUCTION FUNCTION */}
      {tab === 'sras-from-labor' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex-1 min-w-[260px]">
              <SliderControl
                label="Cenová hladina P (strnulá nominálna mzda W = 25 000 Kč; Cv. 5.10: 2% deflácia → P₂ = 0,98)"
                symbol="P"
                value={priceSras}
                min={0.94}
                max={1.06}
                step={0.01}
                displayValue={formatSk(priceSras, 2)}
                accentColor="emerald"
                onChange={setPriceSras}
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPriceSras(0.98)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
              >
                Cvičenie 5.10 (2% deflácia: P = 0,98)
              </button>
              <button
                type="button"
                onClick={() => setPriceSras(1.0)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" /> P₁ = 1,00
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard label="Reálna mzda (W / P)" value={`${formatSk(realWageK * 1000, 1)} Kč`} tone={realWageK > 25 ? 'warning' : 'positive'} subtext="Cv. 5.10: 25 510,2 Kč" />
            <KpiCard label="Zamestnanosť (L)" value={`${formatSk(lEmployed, 2)} mil.`} tone={lEmployed < 4.75 ? 'negative' : 'positive'} subtext="Pôvodne 4,75 mil. (u* = 4%)" />
            <KpiCard label="Reálny produkt (Y)" value={`${formatSk(ySras, 0)} mld.`} tone={ySras < 2000 ? 'negative' : 'positive'} subtext="Pôvodne Y* = 2000 mld." />
            <KpiCard label="Bod na krivke SRAS" value={`(${formatSk(ySras, 0)}; ${formatSk(priceSras, 2)})`} tone="indigo" subtext="Cv. 5.10: Bod B (1800; 0,98)" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* 1. Labor Market */}
            <BaseSvgChart
              bounds={LABOR_D}
              xLabel="Zamestnanosť (L v mil.)"
              yLabel="Reálna mzda (W/P v tis. Kč)"
              xTicks={[4.4, 4.6, 4.75, 4.9, 5.1]}
              yTicks={[23, 24, 25, 26, 27]}
              title="1. Trh práce (strnulá mzda W)"
              subtitle="Deflácia zvyšuje reálnu mzdu W/P → firmy znižujú zamestnanosť."
            >
              {dlSeg && <line x1={laborMap.toX(dlSeg.x1)} y1={laborMap.toY(dlSeg.y1)} x2={laborMap.toX(dlSeg.x2)} y2={laborMap.toY(dlSeg.y2)} stroke="#4f46e5" strokeWidth="3" />}
              {slSeg && <line x1={laborMap.toX(slSeg.x1)} y1={laborMap.toY(slSeg.y1)} x2={laborMap.toX(slSeg.x2)} y2={laborMap.toY(slSeg.y2)} stroke="#059669" strokeWidth="3" />}
              <line x1={LABOR_D.padLeft} y1={laborMap.toY(laborMap.clampY(realWageK))} x2={LABOR_D.width - LABOR_D.padRight} y2={laborMap.toY(laborMap.clampY(realWageK))} stroke="#e11d48" strokeWidth="2" strokeDasharray="5 4" />
              <circle cx={laborMap.toX(4.75)} cy={laborMap.toY(25)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
              <circle cx={laborMap.toX(laborMap.clampX(lActual))} cy={laborMap.toY(laborMap.clampY(realWageK))} r="6" fill="#e11d48" stroke="#fff" strokeWidth="2" />
            </BaseSvgChart>

            {/* 2. Production Function */}
            <BaseSvgChart
              bounds={PROD_D}
              xLabel="Zamestnanosť (L v mil.)"
              yLabel="Produkt (Y v mld.)"
              xTicks={[4.4, 4.6, 4.75, 4.9, 5.1]}
              yTicks={[1600, 1800, 2000, 2200]}
              title="2. Produkčná funkcia Y = f(L)"
              subtitle="Nižšia zamestnanosť L znamená nižší vytvorený produkt Y."
            >
              {prodSeg && <line x1={prodMap.toX(prodSeg.x1)} y1={prodMap.toY(prodSeg.y1)} x2={prodMap.toX(prodSeg.x2)} y2={prodMap.toY(prodSeg.y2)} stroke="#2563eb" strokeWidth="3" />}
              <circle cx={prodMap.toX(4.75)} cy={prodMap.toY(2000)} r="4.5" fill="#fff" stroke="#64748b" strokeWidth="2" />
              <circle cx={prodMap.toX(prodMap.clampX(lEmployed))} cy={prodMap.toY(prodMap.clampY(ySras))} r="6" fill="#4f46e5" stroke="#fff" strokeWidth="2" />
            </BaseSvgChart>

            {/* 3. Derived SRAS */}
            <BaseSvgChart
              bounds={SRAS_D}
              xLabel="Reálny produkt (Y v mld.)"
              yLabel="Cenová hladina (P)"
              xTicks={[1600, 1800, 2000, 2200]}
              yTicks={[0.94, 0.98, 1.0, 1.04]}
              formatYTick={(v) => formatSk(v, 2)}
              title="3. Odvodená krátkodobá SRAS"
              subtitle="Body A (2000; 1,00) a B (1800; 0,98) tvoria rastúcu SRAS!"
            >
              <line x1={srasMap.toX(2000)} y1={SRAS_D.padTop} x2={srasMap.toX(2000)} y2={SRAS_D.height - SRAS_D.padBottom} stroke="#7c3aed" strokeWidth="2" strokeDasharray="6 4" />
              <path d={srasPath} fill="none" stroke="#059669" strokeWidth="3" />
              <circle cx={srasMap.toX(2000)} cy={srasMap.toY(1.0)} r="5" fill="#fff" stroke="#64748b" strokeWidth="2" />
              <circle cx={srasMap.toX(srasMap.clampX(ySras))} cy={srasMap.toY(srasMap.clampY(priceSras))} r="6.5" fill="#059669" stroke="#fff" strokeWidth="2.5" />
              <text x={srasMap.toX(srasMap.clampX(ySras)) - 8} y={srasMap.toY(srasMap.clampY(priceSras)) - 9} textAnchor="end" className="fill-emerald-900 text-[10.5px] font-extrabold">
                ({formatSk(ySras, 0)}; {formatSk(priceSras, 2)})
              </text>
            </BaseSvgChart>
          </div>

          <ExplainerBox title="Prečo je SRAS v krátkom období rastúca? (Model strnulých nominálnych miezd)" variant="tip">
            <p>
              Nominálne mzdy sú v krátkom období fixované pracovnými zmluvami (<code>W = 25 000 Kč</code>). Keď dôjde k <strong>2 % deflácii</strong> (<code>P: 1,00 → 0,98</code>), <strong>reálna mzda vzrastie</strong> na <code>25 000 / 0,98 = 25 510,2 Kč</code>. Práca je pre firmy reálne drahšia → prepúšťajú (<code>4,75 → 4,60 mil.</code>) → produkt klesá z <code>2 000</code> na <code>1 800 mld.</code>. Nižšie <code>P</code> = nižšie <code>Y</code> ⇒ <strong>rastúca SRAS</strong>!
            </p>
          </ExplainerBox>
        </div>
      )}
    </div>
  )
}
