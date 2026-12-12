import React, { useState } from 'react'
import {
  RotateCcw,
  Calculator,
  Scale,
  Gamepad2,
  CheckCircle2,
  XCircle,
  Trophy,
  ArrowRight,
} from 'lucide-react'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'
import { formatSk } from '../../components/charts/chartUtils'

type GdpTab = 'expenditure' | 'deflator' | 'gdp-vs-gnp'
type GdpGnpChoice = 'hdp' | 'hnp' | 'both' | 'neither'

interface GdpGnpCard {
  id: string
  scenario: string
  answer: GdpGnpChoice
  explanation: string
}

const GDP_GNP_CARDS: GdpGnpCard[] = [
  {
    id: 'c1',
    scenario: 'Výroba nemeckej automobilky (závod vlastnený nemeckým kapitálom) na území Česka',
    answer: 'hdp',
    explanation:
      'Patrí do HDP ČR (územný princíp — výroba prebehla v ČR). Zisky odtekajúce nemeckým vlastníkom však patria do nemeckého HNP, nie českého HNP.',
  },
  {
    id: 'c2',
    scenario: 'Práca českého programátora dlhodobo pôsobiaceho a tvoriaceho softvér v USA',
    answer: 'hnp',
    explanation:
      'Patrí do HNP ČR (národný princíp — ide o českého rezidenta/občana), ale započítava sa do HDP USA (územie USA).',
  },
  {
    id: 'c3',
    scenario: 'Výroba českého pivovaru vlastneného českými akcionármi v Plzni',
    answer: 'both',
    explanation:
      'Výroba prebieha na území ČR (HDP ČR) a zároveň ju realizuje domáci český subjekt (HNP ČR). Patrí teda do oboch ukazovateľov.',
  },
  {
    id: 'c4',
    scenario: 'Predaj 5-ročného ojazdeného auta medzi dvoma českými susedmi',
    answer: 'neither',
    explanation:
      'Chyták! Ojazdený tovar už bol započítaný do HDP v roku svojej výroby. Opätovný predaj nevytvára novú produkciu, takže sa nezapočítava ani do HDP, ani do HNP.',
  },
  {
    id: 'c5',
    scenario: 'Výroba kórejskej automobilky Hyundai v závode v Nošoviciach (ČR)',
    answer: 'hdp',
    explanation:
      'Keďže továreň stojí na území ČR, produkcia vstupuje do českého HDP. Príjmy kórejských vlastníkov však patria do HNP Južnej Kórey.',
  },
  {
    id: 'c6',
    scenario: 'Český lekár pracujúci na zmluvu v nemeckej nemocnici v Mníchove',
    answer: 'hnp',
    explanation:
      'Služba sa poskytuje na území Nemecka (HDP Nemecka), ale ide o príjem českého výrobného faktora práce (HNP ČR).',
  },
  {
    id: 'c7',
    scenario: 'Neplatené domáce upratovanie a varenie pre vlastnú rodinu v Brne',
    answer: 'neither',
    explanation:
      'HDP ani HNP nezahŕňajú netrhovú domácu prácu (neprechádza trhom). Ak by ste si však najali upratovaciu firmu na faktúru, do HDP by sa započítala.',
  },
  {
    id: 'c8',
    scenario: 'Zisk českej pobočky rakúskej banky vyprodukovaný z úverov v Prahe',
    answer: 'hdp',
    explanation:
      'Pridaná hodnota vznikla na území ČR (patrí do HDP ČR), no zisk vlastníka patrí rakúskemu kapitálu (HNP Rakúska).',
  },
  {
    id: 'c9',
    scenario: 'Nákup nových strojov českou firmou vyrobených v ostravskej strojárni',
    answer: 'both',
    explanation:
      'Nové investičné statky vyrobené domácou firmou na domácom území vstupujú do zložky I (investície) v HDP ČR aj do HNP ČR.',
  },
  {
    id: 'c10',
    scenario: 'Výplata starobného dôchodku (štátny transfer) českému dôchodcovi',
    answer: 'neither',
    explanation:
      'Transferové platby (dôchodky, sociálne dávky) nie sú protihodnotou za novo vyrobený tovar či službu, preto sa priamo nezapočítavajú do vládnych výdavkov G v HDP ani HNP.',
  },
]

interface GdpLabModuleProps {
  bestGameScore: number
  onSaveGameScore: (score: number, total: number) => void
}

export const GdpLabModule: React.FC<GdpLabModuleProps> = ({
  bestGameScore,
  onSaveGameScore,
}) => {
  const [activeTab, setActiveTab] = useState<GdpTab>('expenditure')

  // Part 1: Expenditure method (in mld. € / Kč)
  const [cVal, setCVal] = useState(520)
  const [iVal, setIVal] = useState(210)
  const [gVal, setGVal] = useState(190)
  const [xVal, setXVal] = useState(340)
  const [mVal, setMVal] = useState(310)

  const nx = xVal - mVal
  const gdpTotal = cVal + iVal + gVal + nx
  const absTotal = cVal + iVal + gVal + Math.abs(nx)

  // Part 2: Nominal vs Real GDP & Deflator (2-product economy)
  // Year 1 (Base year) fixed for clarity: Cars (Q=10, P=20), Bread (Q=100, P=2) -> GDP1 = 200 + 200 = 400
  const y1CarQ = 10
  const y1CarP = 20
  const y1BreadQ = 100
  const y1BreadP = 2
  const gdpYear1 = y1CarQ * y1CarP + y1BreadQ * y1BreadP // 400

  const [y2CarQ, setY2CarQ] = useState(12)
  const [y2CarP, setY2CarP] = useState(24)
  const [y2BreadQ, setY2BreadQ] = useState(110)
  const [y2BreadP, setY2BreadP] = useState(2.5)

  const nominalGdp2 = y2CarQ * y2CarP + y2BreadQ * y2BreadP
  const realGdp2 = y2CarQ * y1CarP + y2BreadQ * y1BreadP
  const deflator = realGdp2 > 0 ? (nominalGdp2 / realGdp2) * 100 : 100
  const deflatorInflation = deflator - 100
  const realGrowthPct = ((realGdp2 - gdpYear1) / gdpYear1) * 100
  const nomGrowthPct = ((nominalGdp2 - gdpYear1) / gdpYear1) * 100

  // Part 3: GDP vs GNP Mini-game
  const [cardIdx, setCardIdx] = useState(0)
  const [selectedChoice, setSelectedChoice] = useState<GdpGnpChoice | null>(null)
  const [gameScore, setGameScore] = useState(0)
  const [gameFinished, setGameFinished] = useState(false)

  const currentCard = GDP_GNP_CARDS[cardIdx]

  const handleChoice = (choice: GdpGnpChoice) => {
    if (selectedChoice !== null) return
    setSelectedChoice(choice)
    const isCorrect = choice === currentCard.answer
    const nextScore = isCorrect ? gameScore + 1 : gameScore
    if (isCorrect) setGameScore(nextScore)
    if (cardIdx === GDP_GNP_CARDS.length - 1) {
      onSaveGameScore(nextScore, GDP_GNP_CARDS.length)
    }
  }

  const handleNextCard = () => {
    if (cardIdx < GDP_GNP_CARDS.length - 1) {
      setCardIdx((i) => i + 1)
      setSelectedChoice(null)
    } else {
      setGameFinished(true)
    }
  }

  const restartGame = () => {
    setCardIdx(0)
    setSelectedChoice(null)
    setGameScore(0)
    setGameFinished(false)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">
              Okruh 4 · Nové vo v2
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Meranie výkonnosti ekonomiky (HDP Laboratórium)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Výdavková metóda HDP, rozdiel medzi nominálnym a reálnym HDP cez deflátor a precvičenie HDP vs. HNP.
          </p>
        </div>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('expenditure')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'expenditure'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4" />
          1. Výdavková metóda
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('deflator')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'deflator'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Scale className="w-4 h-4" />
          2. Nominálne vs. Reálne & Deflátor
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('gdp-vs-gnp')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            activeTab === 'gdp-vs-gnp'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          3. Mini-hra: HDP vs. HNP
          {bestGameScore > 0 && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
              {bestGameScore}/{GDP_GNP_CARDS.length}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: EXPENDITURE METHOD */}
      {activeTab === 'expenditure' && (
        <div className="space-y-5">
          {/* Live Formula Banner */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Výdavková metóda výpočtu HDP
                </div>
                <div className="mt-1.5 text-lg sm:text-2xl font-extrabold font-mono text-slate-900 flex flex-wrap items-center gap-1.5">
                  <span className="text-indigo-700">HDP</span>
                  <span>=</span>
                  <span className="text-blue-600">{cVal}</span>
                  <span>+</span>
                  <span className="text-emerald-600">{iVal}</span>
                  <span>+</span>
                  <span className="text-violet-600">{gVal}</span>
                  <span>+</span>
                  <span className={nx >= 0 ? 'text-amber-600' : 'text-rose-600'}>
                    ({xVal} − {mVal})
                  </span>
                  <span>=</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white">
                    {gdpTotal} mld.
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCVal(520)
                  setIVal(210)
                  setGVal(190)
                  setXVal(340)
                  setMVal(310)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset hodnôt
              </button>
            </div>

            {/* Stacked Bar Chart */}
            <div className="mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span>Štruktúra výdavkov HDP</span>
                <span>
                  {nx < 0
                    ? `Pozor: čistý export je záporný (${nx} mld.) — znižuje HDP`
                    : `Čistý export pridáva +${nx} mld.`}
                </span>
              </div>
              <div className="w-full h-9 rounded-xl overflow-hidden flex bg-slate-100 border border-slate-200">
                <div
                  className="bg-blue-600 text-white text-xs font-bold flex items-center justify-center transition-all duration-200 overflow-hidden"
                  style={{ width: `${(cVal / absTotal) * 100}%` }}
                  title={`Spotreba C: ${cVal}`}
                >
                  {cVal > 60 ? `C (${Math.round((cVal / gdpTotal) * 100)}%)` : ''}
                </div>
                <div
                  className="bg-emerald-600 text-white text-xs font-bold flex items-center justify-center transition-all duration-200 overflow-hidden"
                  style={{ width: `${(iVal / absTotal) * 100}%` }}
                  title={`Investície I: ${iVal}`}
                >
                  {iVal > 60 ? `I (${Math.round((iVal / gdpTotal) * 100)}%)` : ''}
                </div>
                <div
                  className="bg-violet-600 text-white text-xs font-bold flex items-center justify-center transition-all duration-200 overflow-hidden"
                  style={{ width: `${(gVal / absTotal) * 100}%` }}
                  title={`Vládne výdavky G: ${gVal}`}
                >
                  {gVal > 60 ? `G (${Math.round((gVal / gdpTotal) * 100)}%)` : ''}
                </div>
                {nx !== 0 && (
                  <div
                    className={`${
                      nx > 0 ? 'bg-amber-500' : 'bg-rose-500'
                    } text-white text-xs font-bold flex items-center justify-center transition-all duration-200 overflow-hidden`}
                    style={{ width: `${(Math.abs(nx) / absTotal) * 100}%` }}
                    title={`Čistý export NX: ${nx}`}
                  >
                    {Math.abs(nx) > 45 ? `NX (${nx > 0 ? '+' : ''}${nx})` : ''}
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-600 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-blue-600" /> Spotreba (C)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600" /> Investície (I)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-violet-600" /> Vláda (G)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-xs ${nx >= 0 ? 'bg-amber-500' : 'bg-rose-500'}`} />{' '}
                  Čistý export (NX = X − M)
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <SliderControl
                label="Spotreba domácností"
                symbol="C"
                value={cVal}
                min={200}
                max={800}
                step={10}
                unit=" mld."
                accentColor="blue"
                hint="Najväčšia zložka HDP (bežne 50–65 %): potraviny, služby, bývanie, autá domácností."
                onChange={setCVal}
              />
              <SliderControl
                label="Súkromné hrubé investície"
                symbol="I"
                value={iVal}
                min={50}
                max={450}
                step={10}
                unit=" mld."
                accentColor="emerald"
                hint="Stroje, továrne, zmena zásob a nová bytová výstavba (nie nákup akcií!)."
                onChange={setIVal}
              />
              <SliderControl
                label="Vládne výdavky na statky a služby"
                symbol="G"
                value={gVal}
                min={50}
                max={400}
                step={10}
                unit=" mld."
                accentColor="violet"
                hint="Diaľnice, školy, platy učiteľov a armády. Nezahŕňa transfery (dôchodky)!"
                onChange={setGVal}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <SliderControl
                  label="Export (vývoz)"
                  symbol="X"
                  value={xVal}
                  min={50}
                  max={600}
                  step={10}
                  unit=" mld."
                  accentColor="amber"
                  onChange={setXVal}
                />
                <SliderControl
                  label="Import (dovoz)"
                  symbol="M"
                  value={mVal}
                  min={50}
                  max={600}
                  step={10}
                  unit=" mld."
                  accentColor="rose"
                  onChange={setMVal}
                />
              </div>
            </div>

            <div className="xl:col-span-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3">
                <KpiCard
                  label="Celkové HDP"
                  value={`${gdpTotal} mld.`}
                  tone="indigo"
                  subtext={`C tvorí ${formatSk((cVal / Math.max(1, gdpTotal)) * 100, 1)} % HDP`}
                />
                <KpiCard
                  label="Obchodná bilancia (NX = X − M)"
                  value={`${nx >= 0 ? '+' : ''}${nx} mld.`}
                  delta={nx > 0 ? 'Prebytok (X > M)' : nx < 0 ? 'Schodok (X < M)' : 'Vyrovnaná'}
                  tone={nx > 0 ? 'positive' : nx < 0 ? 'negative' : 'neutral'}
                  subtext={
                    nx > 0
                      ? 'Aktívna obchodná bilancia — ekonomika vyváža viac, než dováža.'
                      : nx < 0
                      ? 'Pasívna obchodná bilancia — dovoz prevyšuje vývoz.'
                      : 'Export sa presne rovná importu.'
                  }
                />
              </div>

              <ExplainerBox title="Prečo sa odpočítava import (M)?" variant="tip">
                <p>
                  Zložky <strong>C, I, G</strong> obsahujú aj nakúpené zahraničné výrobky (napr. dovezený telefón).
                  Aby HDP meralo len to, čo vzniklo <strong>na našom území</strong>, musíme hodnotu dovozu{' '}
                  <strong>M</strong> odpočítať.
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NOMINAL VS REAL GDP & DEFLATOR */}
      {activeTab === 'deflator' && (
        <div className="space-y-5">
          {/* Quick Presets */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setY2CarQ(10)
                setY2CarP(25)
                setY2BreadQ(100)
                setY2BreadP(2.5)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
            >
              Čistá inflácia (+25 % ceny, rovnaké množstvá)
            </button>
            <button
              type="button"
              onClick={() => {
                setY2CarQ(13)
                setY2CarP(20)
                setY2BreadQ(130)
                setY2BreadP(2)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Čistý reálny rast (+30 % produkcia, stabilné ceny)
            </button>
            <button
              type="button"
              onClick={() => {
                setY2CarQ(12)
                setY2CarP(24)
                setY2BreadQ(110)
                setY2BreadP(2.5)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"
            >
              Zmiešaný rast (východiskový)
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard
              label="HDP Rok 1 (základný)"
              value={`${gdpYear1} €`}
              subtext="Nominálne = Reálne = 400 €"
            />
            <KpiCard
              label="Nominálne HDP (Rok 2)"
              value={`${formatSk(nominalGdp2, 0)} €`}
              delta={`${nomGrowthPct >= 0 ? '+' : ''}${formatSk(nomGrowthPct, 1)} %`}
              tone="indigo"
              subtext="V bežných cenách Roku 2 (P₂ × Q₂)"
            />
            <KpiCard
              label="Reálne HDP (Rok 2)"
              value={`${formatSk(realGdp2, 0)} €`}
              delta={`${realGrowthPct >= 0 ? '+' : ''}${formatSk(realGrowthPct, 1)} %`}
              tone={realGrowthPct > 0 ? 'positive' : realGrowthPct < 0 ? 'negative' : 'neutral'}
              subtext="V stálych cenách Roku 1 (P₁ × Q₂)"
            />
            <KpiCard
              label="Deflátor HDP"
              value={formatSk(deflator, 1)}
              delta={`Inflácia ${deflatorInflation >= 0 ? '+' : ''}${formatSk(deflatorInflation, 1)} %`}
              tone={deflatorInflation > 5 ? 'warning' : deflatorInflation < 0 ? 'indigo' : 'positive'}
              subtext="(Nominálne / Reálne) × 100"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* 2-product table & sliders */}
            <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Zjednodušená 2-produktová ekonomika (Autá & Chlieb)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Rok 1 je základný rok (fixné ceny P₁). Meníš množstvá Q₂ a ceny P₂ v Roku 2.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-semibold">Statok</th>
                      <th className="py-2 px-2 font-semibold">Rok 1 (Q₁ × P₁)</th>
                      <th className="py-2 px-2 font-semibold text-indigo-700">Rok 2 Nominálne (Q₂ × P₂)</th>
                      <th className="py-2 pl-2 font-semibold text-emerald-700">Rok 2 Reálne (Q₂ × P₁)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    <tr>
                      <td className="py-2.5 pr-3 font-sans font-bold text-slate-800">Autá</td>
                      <td className="py-2.5 px-2 text-slate-600">
                        {y1CarQ} × {y1CarP} € = <strong>{y1CarQ * y1CarP} €</strong>
                      </td>
                      <td className="py-2.5 px-2 text-indigo-700 font-bold">
                        {y2CarQ} × {formatSk(y2CarP, 1)} € = {formatSk(y2CarQ * y2CarP, 0)} €
                      </td>
                      <td className="py-2.5 pl-2 text-emerald-700 font-bold">
                        {y2CarQ} × {y1CarP} € = {y2CarQ * y1CarP} €
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-sans font-bold text-slate-800">Chlieb</td>
                      <td className="py-2.5 px-2 text-slate-600">
                        {y1BreadQ} × {y1BreadP} € = <strong>{y1BreadQ * y1BreadP} €</strong>
                      </td>
                      <td className="py-2.5 px-2 text-indigo-700 font-bold">
                        {y2BreadQ} × {formatSk(y2BreadP, 1)} € = {formatSk(y2BreadQ * y2BreadP, 0)} €
                      </td>
                      <td className="py-2.5 pl-2 text-emerald-700 font-bold">
                        {y2BreadQ} × {y1BreadP} € = {y2BreadQ * y1BreadP} €
                      </td>
                    </tr>
                    <tr className="bg-slate-50 font-bold">
                      <td className="py-2.5 pr-3 font-sans text-slate-900">SPOLU</td>
                      <td className="py-2.5 px-2 text-slate-900">{gdpYear1} €</td>
                      <td className="py-2.5 px-2 text-indigo-800">{formatSk(nominalGdp2, 0)} €</td>
                      <td className="py-2.5 pl-2 text-emerald-800">{formatSk(realGdp2, 0)} €</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="text-xs font-bold text-slate-800">Autá v Roku 2</div>
                  <SliderControl
                    label="Množstvo áut"
                    symbol="Q₂"
                    value={y2CarQ}
                    min={5}
                    max={20}
                    step={1}
                    unit=" ks"
                    accentColor="emerald"
                    onChange={setY2CarQ}
                  />
                  <SliderControl
                    label="Cena 1 auta"
                    symbol="P₂"
                    value={y2CarP}
                    min={12}
                    max={35}
                    step={1}
                    unit=" €"
                    accentColor="amber"
                    onChange={setY2CarP}
                  />
                </div>

                <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
                  <div className="text-xs font-bold text-slate-800">Chlieb v Roku 2</div>
                  <SliderControl
                    label="Množstvo chleba"
                    symbol="Q₂"
                    value={y2BreadQ}
                    min={50}
                    max={180}
                    step={5}
                    unit=" ks"
                    accentColor="emerald"
                    onChange={setY2BreadQ}
                  />
                  <SliderControl
                    label="Cena 1 chleba"
                    symbol="P₂"
                    value={y2BreadP}
                    min={1}
                    max={5}
                    step={0.5}
                    displayValue={`${formatSk(y2BreadP, 1)} €`}
                    accentColor="amber"
                    onChange={setY2BreadP}
                  />
                </div>
              </div>
            </div>

            {/* Visual comparison & formula */}
            <div className="xl:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h4 className="text-sm font-bold text-slate-900">Porovnanie rastu HDP (Rok 1 vs. Rok 2)</h4>
                <div className="space-y-3">
                  {[
                    { label: 'Rok 1 (základný)', value: gdpYear1, color: 'bg-slate-400' },
                    { label: 'Rok 2 – Reálne HDP', value: realGdp2, color: 'bg-emerald-600' },
                    { label: 'Rok 2 – Nominálne HDP', value: nominalGdp2, color: 'bg-indigo-600' },
                  ].map((bar) => {
                    const maxVal = Math.max(gdpYear1, realGdp2, nominalGdp2, 600)
                    return (
                      <div key={bar.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-700">{bar.label}</span>
                          <span className="font-mono text-slate-900">{formatSk(bar.value, 0)} €</span>
                        </div>
                        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-200 ${bar.color}`}
                            style={{ width: `${Math.min(100, (bar.value / maxVal) * 100)}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 font-mono text-xs text-indigo-950">
                  <div className="font-sans font-bold text-indigo-800 mb-1">Výpočet Deflátora HDP:</div>
                  Deflátor = ({formatSk(nominalGdp2, 0)} / {formatSk(realGdp2, 0)}) × 100 ={' '}
                  <strong className="text-sm">{formatSk(deflator, 1)}</strong>
                </div>
              </div>

              <ExplainerBox title="Prečo ekonómovia sledujú Reálne HDP?" variant="info">
                <p>
                  Nominálne HDP môže rásť len preto, že zdraželi tovary (inflácia), hoci sa nevyrobilo ani o jedno auto viac.{' '}
                  <strong>Reálne HDP</strong> očisťuje rast o zmenu cien (počíta v stálych cenách základného roka), a{' '}
                  <strong>Deflátor HDP</strong> meria práve túto zmenu cenovej hladiny všetkých domácich statkov.
                </p>
              </ExplainerBox>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GDP VS GNP MINI-GAME */}
      {activeTab === 'gdp-vs-gnp' && (
        <div className="max-w-3xl mx-auto space-y-4">
          {!gameFinished ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
                  Kartička {cardIdx + 1} / {GDP_GNP_CARDS.length}
                </span>
                <span className="text-xs font-mono font-bold text-slate-600">
                  Skóre: {gameScore} správne
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${((cardIdx + (selectedChoice ? 1 : 0)) / GDP_GNP_CARDS.length) * 100}%` }}
                />
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold text-slate-500 mb-1.5">
                  Kam zaradíš nasledujúcu transakciu z pohľadu Českej republiky (ČR)?
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  „{currentCard.scenario}“
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    { id: 'hdp', label: 'Len do HDP ČR', sub: 'Územný princíp (na území ČR)' },
                    { id: 'hnp', label: 'Len do HNP ČR', sub: 'Národný princíp (český subjekt v cudzine)' },
                    { id: 'both', label: 'Do HDP aj HNP ČR', sub: 'Domáci subjekt na domácom území' },
                    { id: 'neither', label: 'Nezapočítava sa (chyták)', sub: 'Transfer / ojazdený tovar / domáca práca' },
                  ] as const
                ).map((opt) => {
                  const isPicked = selectedChoice === opt.id
                  const isRight = currentCard.answer === opt.id
                  let cls =
                    'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800'
                  if (selectedChoice !== null) {
                    if (isRight) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
                    } else if (isPicked && !isRight) {
                      cls = 'bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-200'
                    } else {
                      cls = 'bg-slate-50 border-slate-200 text-slate-400 opacity-70'
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={selectedChoice !== null}
                      onClick={() => handleChoice(opt.id)}
                      className={`text-left p-4 rounded-xl border-2 transition-all ${cls}`}
                    >
                      <div className="font-bold text-sm flex items-center justify-between">
                        <span>{opt.label}</span>
                        {selectedChoice !== null && isRight && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {selectedChoice !== null && isPicked && !isRight && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </div>
                      <div className="text-xs opacity-80 mt-0.5">{opt.sub}</div>
                    </button>
                  )
                })}
              </div>

              {selectedChoice !== null && (
                <div
                  className={`rounded-xl p-4 border space-y-3 ${
                    selectedChoice === currentCard.answer
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="font-bold text-sm">
                    {selectedChoice === currentCard.answer ? 'Správne!' : 'Pozor na chyták!'}
                  </div>
                  <p className="text-sm leading-relaxed">{currentCard.explanation}</p>
                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    {cardIdx < GDP_GNP_CARDS.length - 1 ? 'Ďalšia kartička' : 'Zobraziť výsledok'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Výsledok mini-hry: {gameScore} / {GDP_GNP_CARDS.length}
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {gameScore >= 8
                  ? 'Skvelá práca! Územný princíp (HDP) a národný princíp (HNP) máš v malíčku.'
                  : 'Dobrá snaha! Zopakuj si kartičky ešte raz — na skúške sa HDP vs. HNP objavuje takmer vždy.'}
              </p>
              <button
                type="button"
                onClick={restartGame}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700"
              >
                <RotateCcw className="w-4 h-4" />
                Hrať znova
              </button>
            </div>
          )}

          <ExplainerBox title="Rýchla pomôcka: HDP vs. HNP" variant="tip">
            <p>
              <strong>HDP (Hrubý domáci produkt)</strong> = <em>„Kde sa to vyrobilo?“</em> (územný princíp — všetko na území štátu bez ohľadu na vlastníka).
              <br />
              <strong>HNP (Hrubý národný produkt)</strong> = <em>„Kto to vyrobil?“</em> (národný princíp — občania a firmy danej krajiny kdekoľvek na svete).
            </p>
          </ExplainerBox>
        </div>
      )}
    </div>
  )
}
