import React, { useState, useMemo } from 'react'
import { TrendingUp, Sparkles, RotateCcw } from 'lucide-react'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import { ChartBounds, createCoordMapper, formatSk } from '../../components/charts/chartUtils'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'

type GrowthMode = 'solow' | 'endogenous'

const SOLOW_BOUNDS: ChartBounds = {
  width: 560,
  height: 400,
  padLeft: 64,
  padRight: 30,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 22,
  minY: 0,
  maxY: 6.5,
}

const ENDO_BOUNDS: ChartBounds = {
  width: 560,
  height: 400,
  padLeft: 64,
  padRight: 30,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 50,
  minY: 0,
  maxY: 20,
}

export const GrowthModelsModule: React.FC = () => {
  const [mode, setMode] = useState<GrowthMode>('solow')

  // Solow parameters: y = A * k^0.5 (diminishing returns to physical capital)
  // Default tuned so s=20%, d=5%, n=0.1%, g=0% gives k* ≈ 9.0 and y* ≈ 2.295 (exact match to Exercise 5.1!)
  // Wait: if y = A * sqrt(k), steady state s * A * sqrt(k*) = (d+n+g) * k* => sqrt(k*) = s*A/(d+n+g)
  // For k*=9, sqrt(k*)=3, s=0.20, d+n=0.051 => A = 3 * 0.051 / 0.20 = 0.765 => y* = 0.765 * 3 = 2.295!! EXACT MATCH!
  const [sPct, setSPct] = useState<number>(20) // míra úspor s (%)
  const [dPct, setDPct] = useState<number>(5.0) // míra opotřebení d (%)
  const [nPct, setNPct] = useState<number>(0.1) // růst populace n (%)
  const [gPct, setGPct] = useState<number>(0.0) // exogenní tech. pokrok g (%)

  const A = 0.765
  const s = sPct / 100
  const breakEvenSlope = (dPct + nPct + gPct) / 100

  // Steady state: s * A * sqrt(k*) = breakEvenSlope * k* => k* = (s * A / breakEvenSlope)^2
  const kStar = breakEvenSlope > 0 ? Math.pow((s * A) / breakEvenSlope, 2) : 0
  const yStar = A * Math.sqrt(kStar)
  const iStar = s * yStar
  const cStar = yStar - iStar

  // Baseline ghost steady state (Exercise 5.1: s=20%, d=5%, n=0.1%, g=0%)
  const kStar0 = Math.pow((0.2 * A) / 0.051, 2) // 9.0
  const yStar0 = A * Math.sqrt(kStar0) // 2.295

  const solowMap = createCoordMapper(SOLOW_BOUNDS)

  const { prodPath, invPath, invGhostPath, depPath } = useMemo(() => {
    const prodPts: string[] = []
    const invPts: string[] = []
    const inv0Pts: string[] = []
    const depPts: string[] = []

    for (let k = 0; k <= SOLOW_BOUNDS.maxX; k += 0.25) {
      const y = A * Math.sqrt(k)
      const inv = s * y
      const inv0 = 0.2 * y
      const dep = breakEvenSlope * k
      prodPts.push(`${k === 0 ? 'M' : 'L'} ${solowMap.toX(k).toFixed(1)} ${solowMap.toY(Math.min(SOLOW_BOUNDS.maxY, y)).toFixed(1)}`)
      invPts.push(`${k === 0 ? 'M' : 'L'} ${solowMap.toX(k).toFixed(1)} ${solowMap.toY(Math.min(SOLOW_BOUNDS.maxY, inv)).toFixed(1)}`)
      inv0Pts.push(`${k === 0 ? 'M' : 'L'} ${solowMap.toX(k).toFixed(1)} ${solowMap.toY(Math.min(SOLOW_BOUNDS.maxY, inv0)).toFixed(1)}`)
      if (dep <= SOLOW_BOUNDS.maxY) {
        depPts.push(`${k === 0 ? 'M' : 'L'} ${solowMap.toX(k).toFixed(1)} ${solowMap.toY(dep).toFixed(1)}`)
      }
    }
    return {
      prodPath: prodPts.join(' '),
      invPath: invPts.join(' '),
      invGhostPath: inv0Pts.join(' '),
      depPath: depPts.join(' '),
    }
  }, [s, breakEvenSlope, solowMap])

  // Endogenous Growth (AK model: Y = a*K, I = s*Y = s*a*K, dep = d*K) — Exercise 5.2!
  const [endoA, setEndoA] = useState<number>(0.3)
  const [endoS, setEndoS] = useState<number>(20) // %
  const [endoD, setEndoD] = useState<number>(5) // %

  const endoInvSlope = (endoS / 100) * endoA
  const endoDepSlope = endoD / 100
  const endoGrowthRate = (endoInvSlope - endoDepSlope) * 100 // % per period

  const endoMap = createCoordMapper(ENDO_BOUNDS)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
              Makro 2 · Prednáška 5 & Cvičenie 5
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Modely ekonomického rastu (Solow vs. Endogénny rast)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Stály stav v neoklasickom Solowovom modeli (fyzický kapitál) vs. trvalý rast v modeli endogénneho rastu (znalostný kapitál).
          </p>
        </div>

        <div className="flex gap-2 p-1 bg-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('solow')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'solow' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Neoklasický Solowov model
          </button>
          <button
            type="button"
            onClick={() => setMode('endogenous')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'endogenous' ? 'bg-white text-violet-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Model endogénneho rastu (AK)
          </button>
        </div>
      </div>

      {/* SOLOW MODEL */}
      {mode === 'solow' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard
              label="Kapitál v stálom stave (K*/L)"
              value={formatSk(kStar, 2)}
              delta={`${kStar - kStar0 >= 0 ? '+' : ''}${formatSk(kStar - kStar0, 2)} vs E₀`}
              tone={kStar > kStar0 + 0.1 ? 'positive' : kStar < kStar0 - 0.1 ? 'negative' : 'indigo'}
              subtext="Bod, kde s·y* = (d+n+g)·k*"
            />
            <KpiCard
              label="Produkt na pracovníka (Y*/L)"
              value={formatSk(yStar, 3)}
              delta={`${yStar - yStar0 >= 0 ? '+' : ''}${formatSk(yStar - yStar0, 3)}`}
              tone="indigo"
              subtext={`Cvičenie 5.1: Y*/L = 2,295`}
            />
            <KpiCard
              label="Investície = Opotrebovanie"
              value={formatSk(iStar, 3)}
              tone="positive"
              subtext="Čisté investície = 0 (len reinvestície)"
            />
            <KpiCard
              label="Spotreba na pracovníka (c*)"
              value={formatSk(cStar, 3)}
              tone="neutral"
              subtext="c* = Y*/L − s·(Y*/L)"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7">
              <BaseSvgChart
                bounds={SOLOW_BOUNDS}
                xLabel="Kapitál na pracovníka (K / L)"
                yLabel="Produkt & Investície na pracovníka (Y/L, I/L)"
                xTicks={[0, 4, 8, 12, 16, 20]}
                yTicks={[0, 1, 2, 3, 4, 5, 6]}
                title="Neoklasický model rastu (Solowovo rozpracovanie)"
                subtitle="Konštantné výnosy z rozsahu, ale KLESAJÚCE výnosy z fyzického kapitálu → ekonomika smeruje do stáleho stavu."
                legend={[
                  { label: 'Produkcia Y/L = f(K/L)', color: '#2563eb' },
                  { label: 'Investície s·f(K/L)', color: '#059669' },
                  { label: 'Opotrebovanie (d+n+g)·k', color: '#e11d48' },
                ]}
              >
                {/* Ghost investment curve */}
                {Math.abs(sPct - 20) > 0.5 && (
                  <path d={invGhostPath} fill="none" stroke="#6ee7b7" strokeWidth="2" strokeDasharray="5 5" />
                )}

                {/* Production function */}
                <path d={prodPath} fill="none" stroke="#2563eb" strokeWidth="3" />
                <text x={solowMap.toX(19)} y={solowMap.toY(A * Math.sqrt(19)) - 8} className="fill-blue-700 text-[11px] font-bold">
                  Y/L = f(K/L)
                </text>

                {/* Investment function */}
                <path d={invPath} fill="none" stroke="#059669" strokeWidth="3" />
                <text x={solowMap.toX(19)} y={solowMap.toY(s * A * Math.sqrt(19)) + 15} className="fill-emerald-700 text-[11px] font-bold">
                  I/L = s·f(K/L)
                </text>

                {/* Depreciation line */}
                <path d={depPath} fill="none" stroke="#e11d48" strokeWidth="2.5" />
                <text
                  x={solowMap.toX(Math.min(20, 5.5 / Math.max(0.01, breakEvenSlope)))}
                  y={solowMap.toY(Math.min(5.8, breakEvenSlope * 20)) - 6}
                  textAnchor="end"
                  className="fill-rose-700 text-[11px] font-bold"
                >
                  (d+n+g)·k
                </text>

                {/* Steady state vertical guide */}
                {kStar <= SOLOW_BOUNDS.maxX && (
                  <>
                    <line
                      x1={solowMap.toX(kStar)}
                      y1={solowMap.toY(Math.min(SOLOW_BOUNDS.maxY, yStar))}
                      x2={solowMap.toX(kStar)}
                      y2={SOLOW_BOUNDS.height - SOLOW_BOUNDS.padBottom}
                      stroke="#7c3aed"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle cx={solowMap.toX(kStar)} cy={solowMap.toY(iStar)} r="6.5" fill="#7c3aed" stroke="#fff" strokeWidth="2.5" />
                    <circle cx={solowMap.toX(kStar)} cy={solowMap.toY(yStar)} r="5" fill="#2563eb" stroke="#fff" strokeWidth="2" />
                    <text
                      x={solowMap.toX(kStar) + 8}
                      y={solowMap.toY(iStar) + 14}
                      className="fill-violet-900 text-[11px] font-extrabold"
                    >
                      Stály stav k* = {formatSk(kStar, 1)}
                    </text>
                  </>
                )}
              </BaseSvgChart>
            </div>

            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Parametre Solowovho modelu
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setSPct(20)
                      setDPct(5.0)
                      setNPct(0.1)
                      setGPct(0.0)
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Cvičenie 5.1
                  </button>
                </div>

                <SliderControl label="Miera úspor" symbol="s" value={sPct} min={8} max={35} step={1} unit=" %" accentColor="emerald" hint="Vyššia miera úspor posúva stály stav k* aj y* doprava, ale trvalé tempo rastu nezmení." onChange={setSPct} />
                <SliderControl label="Miera opotrebovania kapitálu" symbol="d" value={dPct} min={2} max={12} step={0.5} unit=" %" accentColor="rose" onChange={setDPct} />
                <SliderControl label="Miera rastu populácie" symbol="n" value={nPct} min={0} max={3} step={0.1} unit=" %" accentColor="amber" onChange={setNPct} />
                <SliderControl label="Exogénny technologický pokrok" symbol="g" value={gPct} min={0} max={3} step={0.5} unit=" %" accentColor="violet" hint="Jediný zdroj trvalého rastu Y/L v Solowovom modeli!" onChange={setGPct} />
              </div>

              <ExplainerBox title="Definícia stáleho stavu (Otázky #10, #15, #19 na skúške!)" variant="tip">
                <p>
                  <strong>Stály stav (Steady state)</strong> nastáva vtedy, keď sa <strong>investície na pracovníka práve rovnajú opotrebovaniu kapitálu na pracovníka</strong>: <code>s · (Y*/L) = (d + n + g) · (K*/L)</code>.
                </p>
                <p className="text-xs">
                  Ak krajina disponuje <strong>prevažne fyzickým kapitálom</strong> (klesajúce výnosy), jej rast sa riadi práve <strong>Solowovým modelom</strong>.
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* ENDOGENOUS GROWTH MODEL (AK) */}
      {mode === 'endogenous' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <KpiCard
              label="Produkčná funkcia"
              value={`Y = ${formatSk(endoA, 2)} · K`}
              tone="indigo"
              subtext="Konštantné výnosy zo širšieho kapitálu K = K_F + K_N"
            />
            <KpiCard
              label="Investície vs. Opotrebovanie"
              value={endoInvSlope > endoDepSlope ? 's·a > d (Trvalý rast!)' : 's·a ≤ d (Pokles)'}
              tone={endoInvSlope > endoDepSlope ? 'positive' : 'negative'}
              subtext={`s·a = ${formatSk(endoInvSlope, 3)} | d = ${formatSk(endoDepSlope, 3)}`}
            />
            <KpiCard
              label="Stály stav?"
              value="NEEXISTUJE"
              delta={`Rast ${endoGrowthRate >= 0 ? '+' : ''}${formatSk(endoGrowthRate, 1)} % / rok`}
              tone="violet"
              subtext="Krivky s·Y a d·K sa nikdy nepretnú (okrem 0)"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7">
              <BaseSvgChart
                bounds={ENDO_BOUNDS}
                xLabel="Celkový kapitál K = K_F + K_N (fyzický + znalostný)"
                yLabel="Produkt Y, Investície I"
                xTicks={[0, 10, 20, 30, 40, 50]}
                yTicks={[0, 5, 10, 15, 20]}
                title="Model endogénneho rastu (Y = a·K)"
                subtitle="Lineárna produkčná aj investičná funkcia — bez klesajúcich výnosov neexistuje stály stav."
                legend={[
                  { label: 'Y = a·K', color: '#2563eb' },
                  { label: 'I = s·Y = s·a·K', color: '#059669' },
                  { label: 'Opotrebovanie d·K', color: '#e11d48' },
                ]}
              >
                <line x1={endoMap.toX(0)} y1={endoMap.toY(0)} x2={endoMap.toX(50)} y2={endoMap.toY(Math.min(20, endoA * 50))} stroke="#2563eb" strokeWidth="3" />
                <text x={endoMap.toX(48)} y={endoMap.toY(Math.min(19.2, endoA * 48)) - 8} textAnchor="end" className="fill-blue-700 text-[11px] font-bold">
                  Y = {formatSk(endoA, 2)}·K
                </text>

                <line x1={endoMap.toX(0)} y1={endoMap.toY(0)} x2={endoMap.toX(50)} y2={endoMap.toY(Math.min(20, endoInvSlope * 50))} stroke="#059669" strokeWidth="3" />
                <text x={endoMap.toX(48)} y={endoMap.toY(Math.min(19.2, endoInvSlope * 48)) - 8} textAnchor="end" className="fill-emerald-700 text-[11px] font-bold">
                  I = s·Y ({formatSk(endoInvSlope, 3)}·K)
                </text>

                <line x1={endoMap.toX(0)} y1={endoMap.toY(0)} x2={endoMap.toX(50)} y2={endoMap.toY(Math.min(20, endoDepSlope * 50))} stroke="#e11d48" strokeWidth="2.5" />
                <text x={endoMap.toX(48)} y={endoMap.toY(Math.min(19.2, endoDepSlope * 48)) + 14} textAnchor="end" className="fill-rose-700 text-[11px] font-bold">
                  d·K ({formatSk(endoDepSlope, 2)}·K)
                </text>
              </BaseSvgChart>
            </div>

            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  Parametre AK modelu (Cvičenie 5.2)
                </h3>
                <SliderControl label="Efektívnosť kapitálu" symbol="a" value={endoA} min={0.15} max={0.45} step={0.05} displayValue={formatSk(endoA, 2)} accentColor="blue" onChange={setEndoA} />
                <SliderControl label="Miera úspor" symbol="s" value={endoS} min={10} max={40} step={2} unit=" %" accentColor="emerald" onChange={setEndoS} />
                <SliderControl label="Miera opotrebovania" symbol="d" value={endoD} min={2} max={12} step={1} unit=" %" accentColor="rose" onChange={setEndoD} />
              </div>

              <ExplainerBox title="Prečo znalosti menia pravidlá hry?" variant="info">
                <p>
                  Znalostný a ľudský kapitál (<code>K_N</code>) vytvára <strong>pozitívne externality</strong> (objavy a technológie môžu využívať aj ostatné firmy bez opotrebovania). Preto neklesajú výnosy z kapitálu a ekonomika môže rásť trvalo aj bez vonkajšieho šoku — <strong>stály stav neexistuje</strong>.
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
