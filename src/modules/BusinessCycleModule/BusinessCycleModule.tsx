import React, { useState, useEffect, useMemo } from 'react'
import { Play, Pause, RotateCcw, AlertTriangle, ShieldCheck, Activity } from 'lucide-react'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import { ChartBounds, createCoordMapper, formatSk } from '../../components/charts/chartUtils'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'

export type CyclePhaseId = 'expanzia' | 'vrchol' | 'recesia' | 'dno'

interface PhaseDetails {
  id: CyclePhaseId
  title: string
  badge: string
  tone: 'positive' | 'warning' | 'negative' | 'indigo'
  gdpStatus: string
  unemployment: string
  inflation: string
  policyTitle: string
  policyAction: string
  policyVariant: 'info' | 'warning' | 'success' | 'tip'
  description: string
}

const CYCLE_BOUNDS: ChartBounds = {
  width: 560,
  height: 400,
  padLeft: 64,
  padRight: 30,
  padTop: 28,
  padBottom: 56,
  minX: 0,
  maxX: 100,
  minY: 60,
  maxY: 165,
}

export function getCyclePoint(t: number) {
  // Upward potential output trend Y*(t) = 88 + 0.48 * t
  const potential = 88 + 0.48 * t
  // Smooth cycle around trend (1.25 full waves across t in [0, 100])
  const phaseRad = (t / 100) * 2.5 * Math.PI
  const actual = potential + 22 * Math.sin(phaseRad)
  const derivative = 22 * Math.cos(phaseRad) * ((2.5 * Math.PI) / 100)
  const gap = actual - potential
  return { potential, actual, gap, derivative, phaseRad }
}

export function getCyclePhase(t: number): PhaseDetails {
  const { gap, derivative } = getCyclePoint(t)

  // Peak zone: near top of sine wave (gap > 14)
  if (gap >= 14) {
    return {
      id: 'vrchol',
      title: 'Vrchol (Peak / Prehriatie)',
      badge: 'Kladná produkčná medzera',
      tone: 'warning',
      gdpStatus: 'Y výrazne nad Y* (maximálne využitie kapacít)',
      unemployment: 'Veľmi nízka (pod prirodzenou mierou u*)',
      inflation: 'Vysoké inflačné tlaky (prehriatie dopytu)',
      policyTitle: 'Reštriktívna stabilizačná politika',
      policyAction:
        'Centrálna banka zvyšuje úrokové sadzby (+r) a vláda brzdí výdavky (−G) alebo zvyšuje dane (+T), aby schladila infláciu a predišla prudkému pádu.',
      policyVariant: 'warning',
      description:
        'Ekonomika dosahuje horný bod obratu. Firmy narážajú na kapacitné stropy a nedostatok pracovnej sily, rastú mzdy aj cenová hladina.',
    }
  }

  // Trough zone: near bottom of sine wave (gap <= -14)
  if (gap <= -14) {
    return {
      id: 'dno',
      title: 'Dno (Trough / Oživenie)',
      badge: 'Dolný bod obratu',
      tone: 'indigo',
      gdpStatus: 'Y hlboko pod Y*, ale pokles sa už zastavil',
      unemployment: 'Vysoká cyklická nezamestnanosť (kulminuje)',
      inflation: 'Nízka až riziko deflácie',
      policyTitle: 'Opatrnosť / Nezasahovať príliš neskoro',
      policyAction:
        'Ak sa ekonomika už odráža od dna, treba zohľadniť oneskorenia hospodárskej politiky! Nová masívna expanzia by mohla doraziť až v budúcej expanzii a zbytočne roztočiť infláciu.',
      policyVariant: 'tip',
      description:
        'Hospodársky pokles dosiahol dno a začína pozvoľné oživenie. V tomto bode fungujú najmä automatické stabilizátory (podpora v nezamestnanosti, progresívne dane).',
    }
  }

  // Recession: actual GDP falling relative to cycle (derivative < 0)
  if (derivative < 0) {
    return {
      id: 'recesia',
      title: 'Recesia (Kontrakcia)',
      badge: 'Pokles ekonomickej aktivity',
      tone: 'negative',
      gdpStatus: gap >= 0 ? 'Y klesá smerom k Y*' : 'Y klesá pod potenciál Y*',
      unemployment: 'Rastie cyklická nezamestnanosť',
      inflation: 'Inflačné tlaky slabnú (dezinflácia)',
      policyTitle: 'Expanzívna stabilizačná politika',
      policyAction:
        'Vhodná je expanzívna fiškálna politika (+G, −T na podporu dopytu) a expanzívna monetárna politika (−r, +M na zlacnenie úverov a naštartovanie investícií).',
      policyVariant: 'info',
      description:
        'Klesajú investície firiem aj spotreba domácností, zásoby sa hromadia a zamestnanosť klesá. Proticyklická politika má za cieľ zmierniť hĺbku recesie.',
    }
  }

  // Expansion: rising GDP
  return {
    id: 'expanzia',
    title: 'Expanzia (Konjunktúra)',
    badge: 'Rast reálneho HDP',
    tone: 'positive',
    gdpStatus: gap < 0 ? 'Y rastie a dobieha Y*' : 'Y rastie nad potenciál Y*',
    unemployment: 'Klesá smerom k prirodzenej miere',
    inflation: 'Mierna, postupne sa zvyšujúca',
    policyTitle: 'Neutrálna politika & tvorba rezerv',
    policyAction:
      'Pri zdravom raste vláda nemá stimulovať ekonomiku na dlh — mala by znižovať deficit a tvoriť fiškálne rezervy na horšie časy (proticyklická rozpočtová disciplína).',
    policyVariant: 'success',
    description:
      'Rastie reálny produkt, zisky firiem, investície aj zamestnanosť. Automatické stabilizátory samy zvyšujú daňové príjmy štátu.',
  }
}

export const BusinessCycleModule: React.FC = () => {
  const [t, setT] = useState<number>(20)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setT((prev) => (prev >= 100 ? 0 : Number((prev + 0.8).toFixed(1))))
    }, 60)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  const point = useMemo(() => getCyclePoint(t), [t])
  const phase = useMemo(() => getCyclePhase(t), [t])

  const { toX, toY } = createCoordMapper(CYCLE_BOUNDS)

  const { actualPath, potentialPath } = useMemo(() => {
    const actualPts: string[] = []
    const potPts: string[] = []
    for (let x = 0; x <= 100; x += 1) {
      const p = getCyclePoint(x)
      actualPts.push(`${x === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(p.actual).toFixed(1)}`)
      potPts.push(`${x === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(p.potential).toFixed(1)}`)
    }
    return {
      actualPath: actualPts.join(' '),
      potentialPath: potPts.join(' '),
    }
  }, [toX, toY])

  const jumpButtons: Array<{ label: string; tVal: number; id: CyclePhaseId }> = [
    { label: '1. Expanzia', tVal: 8, id: 'expanzia' },
    { label: '2. Vrchol', tVal: 20, id: 'vrchol' },
    { label: '3. Recesia', tVal: 40, id: 'recesia' },
    { label: '4. Dno', tVal: 60, id: 'dno' },
  ]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">
              Okruh 7 · Nové vo v2
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Hospodársky cyklus & Stabilizačná politika
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Pohybuj sa v čase po 4 fázach cyklu okolo rastúceho trendu potenciálneho produktu Y* a sleduj vhodnú reakciu štátu a centrálnej banky.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pozastaviť' : 'Prehrať cyklus'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false)
              setT(20)
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Phase Quick Jump */}
      <div className="flex flex-wrap gap-2">
        {jumpButtons.map((btn) => {
          const active = phase.id === btn.id
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                setIsPlaying(false)
                setT(btn.tVal)
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {btn.label}
            </button>
          )
        })}
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        <KpiCard
          label="Aktuálna fáza"
          value={phase.title.split(' ')[0]}
          tone={phase.tone}
          subtext={phase.badge}
        />
        <KpiCard
          label="Skutočné HDP (Y)"
          value={formatSk(point.actual)}
          delta={`${point.gap >= 0 ? '+' : ''}${formatSk(point.gap)} vs Y*`}
          tone={point.gap > 2 ? 'warning' : point.gap < -2 ? 'negative' : 'positive'}
          subtext={`Potenciál Y* = ${formatSk(point.potential)}`}
        />
        <KpiCard
          label="Nezamestnanosť"
          value={
            phase.id === 'vrchol'
              ? 'Veľmi nízka'
              : phase.id === 'dno'
              ? 'Vysoká'
              : phase.id === 'recesia'
              ? 'Rastie ↑'
              : 'Klesá ↓'
          }
          tone={
            phase.id === 'dno' || phase.id === 'recesia'
              ? 'negative'
              : phase.id === 'expanzia'
              ? 'positive'
              : 'warning'
          }
          subtext={phase.unemployment}
        />
        <KpiCard
          label="Inflačné tlaky"
          value={
            phase.id === 'vrchol'
              ? 'Vysoké ↑'
              : phase.id === 'dno'
              ? 'Nízke ↓'
              : phase.id === 'recesia'
              ? 'Slabnú ↓'
              : 'Mierne ↑'
          }
          tone={phase.id === 'vrchol' ? 'warning' : phase.id === 'dno' ? 'indigo' : 'neutral'}
          subtext={phase.inflation}
        />
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-7 space-y-4">
          <BaseSvgChart
            bounds={CYCLE_BOUNDS}
            xLabel="Čas (štvrťroky / roky)"
            yLabel="Reálne HDP (Y)"
            xTicks={[0, 20, 40, 60, 80, 100]}
            yTicks={[70, 90, 110, 130, 150]}
            formatXTick={(v) => `t=${v}`}
            title="Krivka hospodárskeho cyklu"
            subtitle="Skutočné HDP kolíše okolo dlhodobého rastúceho trendu potenciálneho produktu Y*."
            legend={[
              { label: 'Skutočné HDP (Y)', color: '#2563eb' },
              { label: 'Potenciálny produkt (Y*)', color: '#7c3aed', dashed: true },
            ]}
          >
            {/* Subtle phase labels along top */}
            <text x={toX(8)} y={CYCLE_BOUNDS.padTop + 16} textAnchor="middle" className="fill-emerald-600 text-[10px] font-bold">
              Expanzia
            </text>
            <text x={toX(20)} y={CYCLE_BOUNDS.padTop + 16} textAnchor="middle" className="fill-amber-600 text-[10px] font-bold">
              Vrchol
            </text>
            <text x={toX(40)} y={CYCLE_BOUNDS.padTop + 16} textAnchor="middle" className="fill-rose-600 text-[10px] font-bold">
              Recesia
            </text>
            <text x={toX(60)} y={CYCLE_BOUNDS.padTop + 16} textAnchor="middle" className="fill-indigo-600 text-[10px] font-bold">
              Dno
            </text>
            <text x={toX(84)} y={CYCLE_BOUNDS.padTop + 16} textAnchor="middle" className="fill-emerald-600 text-[10px] font-bold">
              Expanzia
            </text>

            {/* Potential trend line */}
            <path
              d={potentialPath}
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2.5"
              strokeDasharray="7 5"
            />
            <text
              x={toX(95)}
              y={toY(getCyclePoint(95).potential) - 10}
              textAnchor="end"
              className="fill-violet-700 text-[11px] font-bold"
            >
              Trend Y*
            </text>

            {/* Actual GDP sine wave */}
            <path
              d={actualPath}
              fill="none"
              stroke="#2563eb"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Vertical output gap bar at current t */}
            <line
              x1={toX(t)}
              y1={toY(point.potential)}
              x2={toX(t)}
              y2={toY(point.actual)}
              stroke={point.gap >= 0 ? '#d97706' : '#e11d48'}
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Vertical guide to time axis */}
            <line
              x1={toX(t)}
              y1={Math.max(toY(point.actual), toY(point.potential))}
              x2={toX(t)}
              y2={CYCLE_BOUNDS.height - CYCLE_BOUNDS.padBottom}
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* Point on Y* */}
            <circle
              cx={toX(t)}
              cy={toY(point.potential)}
              r="4"
              fill="#ffffff"
              stroke="#7c3aed"
              strokeWidth="2"
            />

            {/* Active point on Actual Y */}
            <circle
              cx={toX(t)}
              cy={toY(point.actual)}
              r="7"
              fill="#2563eb"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
          </BaseSvgChart>

          {/* Time slider card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <SliderControl
              label="Časová os cyklu"
              symbol="t"
              value={t}
              min={0}
              max={100}
              step={1}
              displayValue={`Obdobie t = ${Math.round(t)}`}
              accentColor="blue"
              hint="Ťahaj posuvník v čase a sleduj zmenu produkčnej medzery (Y − Y*) aj odporúčanej politiky."
              onChange={(v) => {
                setIsPlaying(false)
                setT(v)
              }}
            />
          </div>
        </div>

        {/* Right Dynamic Phase Panel */}
        <div className="xl:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-indigo-50 text-indigo-700">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{phase.title}</h3>
                <p className="text-xs text-slate-500">{phase.badge}</p>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{phase.description}</p>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex justify-between gap-3">
                <span className="font-semibold text-slate-500 shrink-0">HDP (Y vs. Y*):</span>
                <span className="font-semibold text-slate-800 text-right">{phase.gdpStatus}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex justify-between gap-3">
                <span className="font-semibold text-slate-500 shrink-0">Nezamestnanosť:</span>
                <span className="font-semibold text-slate-800 text-right">{phase.unemployment}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex justify-between gap-3">
                <span className="font-semibold text-slate-500 shrink-0">Inflačné tlaky:</span>
                <span className="font-semibold text-slate-800 text-right">{phase.inflation}</span>
              </div>
            </div>
          </div>

          <ExplainerBox
            title={`Odporúčaná politika: ${phase.policyTitle}`}
            variant={phase.policyVariant}
            badge="Stabilizácia"
          >
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-current opacity-80" />
              <p>{phase.policyAction}</p>
            </div>
          </ExplainerBox>

          {/* Technical Recession Definition Box */}
          <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/70 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-rose-900 font-extrabold text-sm">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Technická definícia recesie (povinné na skúšku!)</span>
            </div>
            <p className="text-xs sm:text-sm text-rose-950 leading-relaxed">
              O <strong>technickej recesii</strong> hovoríme vtedy, keď{' '}
              <strong>reálne HDP klesá najmenej 2 po sebe idúce štvrťroky</strong> (medzikvartálne).
              Samotné spomalenie rastu (napr. z +4 % na +1 %) ešte <em>nie je</em> recesia!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
