import React, { useState, useMemo } from 'react'
import {
  Trophy,
  Target,
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  Sparkles,
  FileCheck2,
  ClipboardList,
  Calculator,
  Shuffle,
} from 'lucide-react'
import { EXAM_QUESTIONS } from '../../data/examQuestions'
import { Makro2MockExam } from './Makro2MockExam'
import { Makro1ProverkaTest } from './Makro1ProverkaTest'
import { CalculationDrill } from './CalculationDrill'
import { VutExamVariants } from './VutExamVariants'
import { RandomMixAndMistakes } from './RandomMixAndMistakes'
import { VariantId } from '../../data/vutExamVariants'
import { BaseSvgChart } from '../../components/charts/BaseSvgChart'
import {
  DEFAULT_CHART_BOUNDS,
  clipLineToBox,
  createCoordMapper,
  formatSk,
  ChartBounds,
} from '../../components/charts/chartUtils'
import { SliderControl } from '../../components/layout/SliderControl'
import { computeAsAd, INITIAL_ASAD } from '../AsAdModule/AsAdModule'
import { computeIsLm, ISLM_BOUNDS } from '../IsLmModule/IsLmModule'
import { computeLaborMarket } from '../InflationLaborModule/InflationLaborModule'
import { getCyclePoint } from '../BusinessCycleModule/BusinessCycleModule'

type TrainerMode = 'vut-variants' | 'mix-mistakes' | 'mock-exam' | 'proverka-m1' | 'calc-drill' | 'challenges' | 'quiz'

interface ChallengeDef {
  id: string
  number: number
  title: string
  moduleTag: string
  isNew?: boolean
  prompt: string
  hint: string
}

const CHALLENGES: ChallengeDef[] = [
  {
    id: 'asad-recession',
    number: 1,
    title: 'Boj proti recesii (AS–AD)',
    moduleTag: 'AS–AD · Fiškálna politika',
    prompt:
      'Ekonomika je v recesnej medzere (AD je posunutá doľava, Y ≈ 79 < Y* = 100). Použi nástroje fiškálnej politiky (G alebo T), aby si vrátil reálny produkt Y do pásma 96 až 104.',
    hint: 'V recesii použi expanzívnu fiškálnu politiku: zvýš vládne výdavky (+G) alebo zníž dane (−T), čím posunieš AD doprava.',
  },
  {
    id: 'asad-inflation',
    number: 2,
    title: 'Skrotenie inflácie (AS–AD)',
    moduleTag: 'AS–AD · Monetárna politika',
    prompt:
      'Ekonomika sa prehrieva (Y ≈ 122 > Y* = 100) a cenová hladina rastie. Použi centrálnu banku (úroková sadzba r), aby si schladil produkt späť do pásma 96 až 104.',
    hint: 'Zvýš úrokovú sadzbu (+r). Drahšie úvery utlmia dopyt a posunú krivku AD doľava k potenciálu Y*.',
  },
  {
    id: 'asad-stagflation',
    number: 3,
    title: 'Simulácia stagflácie (AS–AD)',
    moduleTag: 'AS–AD · Ponukový šok',
    prompt:
      'Nainscenuj typickú stagfláciu (napr. ropný šok): dosiahni súčasne pokles produktu na Y ≤ 88 a nárast cenovej hladiny na P ≥ 112.',
    hint: 'Stagfláciu nespôsobuje dopyt, ale negatívny ponukový šok — zvýš výrobné náklady (SRAS nahor/doľava).',
  },
  {
    id: 'islm-crowding',
    number: 4,
    title: 'Dôkaz efektu vytláčania (IS–LM)',
    moduleTag: 'IS–LM · Crowding-out',
    prompt:
      'Pri nezmenenej peňažnej zásobe (M = 0) vykonaj fiškálnu expanziu (+G) tak, aby produkt vzrástol na Y ≥ 112 a úroková miera r presiahla 5,6 %, čím vytlačí časť súkromných investícií.',
    hint: 'Posuň vládne výdavky G doprava aspoň na +28 a nechaj peňažnú zásobu M na 0.',
  },
  {
    id: 'islm-mix',
    number: 5,
    title: 'Koordinovaný Policy Mix (IS–LM)',
    moduleTag: 'IS–LM · Eliminácia vytláčania',
    prompt:
      'Zvýš reálny produkt aspoň na Y ≥ 124, ale zároveň udrž rovnovážnu úrokovú mieru r v úzkom pásme 4,7 % až 5,3 %, aby nevzniklo vytláčanie súkromných investícií!',
    hint: 'Skombinuj fiškálnu expanziu (+G) s rovnako silnou monetárnou expanziou (+M), aby sa IS aj LM posunuli doprava.',
  },
  {
    id: 'labor-minwage',
    number: 6,
    title: 'Minimálna mzda na trhu práce',
    moduleTag: 'Trh práce · Nové vo v2',
    isNew: true,
    prompt:
      'Rovnovážna mzda na trhu práce je W_E = 52 Kč/h. Nastav minimálnu mzdu W_min tak, aby vznikla nedobrovoľná nezamestnanosť (prebytok ponuky práce) v rozsahu 20 až 35 tis. pracovníkov.',
    hint: 'Záväzná minimálna mzda musí byť nad 52 Kč/h (vyskúšaj rozsah okolo 66 – 74 Kč/h).',
  },
  {
    id: 'cycle-policy',
    number: 7,
    title: 'Stabilizácia v hospodárskom cykle',
    moduleTag: 'Hospodársky cyklus · Nové vo v2',
    isNew: true,
    prompt:
      'Pozri sa na bod ekonomiky v grafe cyklu (t = 20, fáza Vrchol / Prehriatie, Y > Y*). Zvoľ správnu kombináciu fiškálnej a monetárnej politiky na stabilizáciu ekonomiky.',
    hint: 'Keď je Y výrazne nad Y* a hrozí prehriatie, štát aj centrálna banka musia pribrzdiť (reštriktívna politika: −G/+T a +r).',
  },
  {
    id: 'fx-appreciation',
    number: 8,
    title: 'Posilnenie koruny (Výmenný kurz)',
    moduleTag: 'Výmenné kurzy · Nové vo v2',
    isNew: true,
    prompt:
      'Koruna začína na 25,00 CZK/EUR v plávajúcom režime. Pomocou rozhodnutia ČNB alebo nastavenia kurzu dosiahni kurz pod 24,00 CZK/EUR a správne urči, ako sa tento jav nazýva a koho zvýhodní.',
    hint: 'Nižšie číslo (pod 24,00) = silnejšia CZK = apreciace v plávajúcom režime; získavajú z nej importéri a dovolenkári.',
  },
]

const LABOR_MINI_BOUNDS: ChartBounds = {
  width: 500,
  height: 320,
  padLeft: 56,
  padRight: 24,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 120,
  minY: 0,
  maxY: 100,
}

const CYCLE_MINI_BOUNDS: ChartBounds = {
  width: 500,
  height: 300,
  padLeft: 56,
  padRight: 24,
  padTop: 22,
  padBottom: 46,
  minX: 0,
  maxX: 100,
  minY: 60,
  maxY: 165,
}

interface ExamTrainerModuleProps {
  completedChallenges: string[]
  bestQuizScore: number
  bestMakro1Score: number
  bestMakro2Score: number
  solvedCalcCount: number
  vutVariantBestScores: Partial<Record<VariantId, number>>
  missedQuestionIds: string[]
  onCompleteChallenge: (id: string) => void
  onSaveQuizScore: (score: number, total: number) => void
  onSaveMakro1Score: (score: number) => void
  onSaveMakro2Score: (score: number) => void
  onSolvedCalc: () => void
  onSaveVutVariantScore: (variantId: VariantId, score: number) => void
  onRecordMistake: (uid: string) => void
  onResolveMistake: (uid: string) => void
  onClearAllMistakes: () => void
}

export const ExamTrainerModule: React.FC<ExamTrainerModuleProps> = ({
  completedChallenges,
  bestQuizScore,
  bestMakro1Score,
  bestMakro2Score,
  solvedCalcCount,
  vutVariantBestScores,
  missedQuestionIds,
  onCompleteChallenge,
  onSaveQuizScore,
  onSaveMakro1Score,
  onSaveMakro2Score,
  onSolvedCalc,
  onSaveVutVariantScore,
  onRecordMistake,
  onResolveMistake,
  onClearAllMistakes,
}) => {
  const [mode, setMode] = useState<TrainerMode>('vut-variants')
  const [activeChallengeId, setActiveChallengeId] = useState<string>(CHALLENGES[0].id)
  const [showHint, setShowHint] = useState(false)
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  // Interactive states for each challenge
  const [c1G, setC1G] = useState(0)
  const [c1T, setC1T] = useState(0)

  const [c2R, setC2R] = useState(0)

  const [c3Costs, setC3Costs] = useState(0)
  const [c3G, setC3G] = useState(0)

  const [c4G, setC4G] = useState(0)
  const [c4M, setC4M] = useState(0)

  const [c5G, setC5G] = useState(0)
  const [c5M, setC5M] = useState(0)

  const [c6MinWage, setC6MinWage] = useState(52)

  const [c7Fiscal, setC7Fiscal] = useState<'exp' | 'rest' | 'none' | null>(null)
  const [c7Monetary, setC7Monetary] = useState<'exp' | 'rest' | 'none' | null>(null)

  const [c8Rate, setC8Rate] = useState(25.0)
  const [c8Term, setC8Term] = useState<'apreciace' | 'depreciace' | 'revalvace' | 'devalvace' | null>(null)
  const [c8Winner, setC8Winner] = useState<'exporter' | 'importer' | null>(null)

  // Quiz state
  const [topicFilter, setTopicFilter] = useState<string>('Všetky')
  const [qIndex, setQIndex] = useState(0)
  const [pickedOption, setPickedOption] = useState<number | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)

  const topics = useMemo(() => {
    const uniq = Array.from(new Set(EXAM_QUESTIONS.map((q) => q.topic)))
    return ['Všetky', ...uniq]
  }, [])

  const filteredQuestions = useMemo(() => {
    if (topicFilter === 'Všetky') return EXAM_QUESTIONS
    return EXAM_QUESTIONS.filter((q) => q.topic === topicFilter)
  }, [topicFilter])

  const activeChallenge = CHALLENGES.find((c) => c.id === activeChallengeId) ?? CHALLENGES[0]

  const selectChallenge = (id: string) => {
    setActiveChallengeId(id)
    setShowHint(false)
    setFeedback(null)
  }

  // Computed models for challenges 1–6
  const m1 = computeAsAd({ ...INITIAL_ASAD, g: c1G - 44, t: c1T }) // baseline starts in recession Y ≈ 79
  const m2 = computeAsAd({ ...INITIAL_ASAD, g: 46, r: c2R }) // baseline starts overheated Y ≈ 122
  const m3 = computeAsAd({ ...INITIAL_ASAD, g: c3G, costs: c3Costs })
  const m4 = computeIsLm({ g: c4G, t: 0, m: c4M, p: 0 })
  const m5 = computeIsLm({ g: c5G, t: 0, m: c5M, p: 0 })
  const m6 = computeLaborMarket(c6MinWage, 0)

  const evaluateChallenge = () => {
    let ok = false
    let msg = ''

    switch (activeChallengeId) {
      case 'asad-recession':
        ok = m1.y1 >= 96 && m1.y1 <= 104
        msg = ok
          ? `Výborne! Expanzívnou fiškálnou politikou si vrátil produkt na Y₁ = ${formatSk(m1.y1)} (cieľ 96–104) a uzavrel recesnú medzeru.`
          : `Zatiaľ nesplnené: aktuálny produkt je Y₁ = ${formatSk(m1.y1)} (potrebuješ 96–104). Zvýš G alebo zníž T.`
        break

      case 'asad-inflation':
        ok = m2.y1 >= 96 && m2.y1 <= 104 && c2R > 0
        msg = ok
          ? `Skvelé! Zvýšením úrokovej sadzby (+${formatSk(c2R, 1)} p.b.) si schladil prehriatu ekonomiku na Y₁ = ${formatSk(m2.y1)} a skrotil inflačné tlaky.`
          : `Zatiaľ nesplnené: produkt je Y₁ = ${formatSk(m2.y1)} (cieľ 96–104). Zvýš úrokovú sadzbu r.`
        break

      case 'asad-stagflation':
        ok = m3.y1 <= 88 && m3.p1 >= 112
        msg = ok
          ? `Presne tak! Dosiahol si stagfláciu: produkt klesol na Y₁ = ${formatSk(m3.y1)} a zároveň ceny vyskočili na P₁ = ${formatSk(m3.p1)}.`
          : `Aktuálne Y₁ = ${formatSk(m3.y1)} (cieľ ≤ 88) a P₁ = ${formatSk(m3.p1)} (cieľ ≥ 112). Zvýš výrobné náklady (negatívny ponukový šok).`
        break

      case 'islm-crowding':
        ok = c4M === 0 && m4.y1 >= 112 && m4.r1 >= 5.6
        msg = ok
          ? `Splnené! Pri G = +${c4G} a M = 0 produkt vzrástol na Y₁ = ${formatSk(m4.y1)}, ale úroková miera stúpla na ${formatSk(m4.r1, 2)} %, čo vytlačilo časť súkromných investícií.`
          : `Podmienky: M = 0 (máš ${c4M}), Y₁ ≥ 112 (máš ${formatSk(m4.y1)}), r₁ ≥ 5,6 % (máš ${formatSk(m4.r1, 2)} %).`
        break

      case 'islm-mix':
        ok = m5.y1 >= 124 && m5.r1 >= 4.7 && m5.r1 <= 5.3
        msg = ok
          ? `Perfektný Policy Mix! Dosiahol si Y₁ = ${formatSk(m5.y1)} bez rastu úrokovej miery (r₁ = ${formatSk(m5.r1, 2)} %), takže súkromné investície neboli vytlačené.`
          : `Aktuálne Y₁ = ${formatSk(m5.y1)} (cieľ ≥ 124) a r₁ = ${formatSk(m5.r1, 2)} % (cieľ 4,7–5,3 %). Zlaď nárast G aj M.`
        break

      case 'labor-minwage':
        ok = m6.involuntaryUnemployment >= 20 && m6.involuntaryUnemployment <= 35
        msg = ok
          ? `Správne! Pri W_min = ${c6MinWage} Kč/h vznikla nedobrovoľná nezamestnanosť ${formatSk(m6.involuntaryUnemployment, 1)} tis. osôb (prebytok S_L nad D_L).`
          : `Aktuálna nedobrovoľná nezamestnanosť je ${formatSk(m6.involuntaryUnemployment, 1)} tis. (cieľ 20 až 35 tis.). Uprav W_min.`
        break

      case 'cycle-policy':
        ok = c7Fiscal === 'rest' && c7Monetary === 'rest'
        msg = ok
          ? 'Výborne! Na vrchole cyklu (prehriatie Y > Y*) je nutná reštriktívna fiškálna aj monetárna politika, ktorá utlmí inflačné tlaky.'
          : 'Pozor: ekonomika sa prehrieva (Y > Y*). Aká politika schladí prehriaty dopyt a infláciu?'
        break

      case 'fx-appreciation':
        ok = c8Rate < 24.0 && c8Term === 'apreciace' && c8Winner === 'importer'
        msg = ok
          ? `Skvelá práca! Kurz ${formatSk(c8Rate, 2)} CZK/EUR znamená v plávajúcom režime APRECIÁCIU CZK, z ktorej profitujú najmä importéri a dovolenkári.`
          : 'Skontroluj všetky 3 podmienky: kurz pod 24,00 CZK/EUR, správny pojem pre plávajúci režim a správny subjekt, ktorý z posilnenia koruny profituje.'
        break
    }

    setFeedback({ ok, msg })
    if (ok) {
      onCompleteChallenge(activeChallengeId)
    }
  }

  // Mini SVG renderer for AS-AD challenges
  const renderMiniAsAd = (model: ReturnType<typeof computeAsAd>) => {
    const b = DEFAULT_CHART_BOUNDS
    const { toX, toY, clampX, clampY } = createCoordMapper(b)
    const ad0 = clipLineToBox(model.adSlope, model.adIntercept0, b.minX, b.maxX, b.minY, b.maxY)
    const ad1 = clipLineToBox(model.adSlope, model.adIntercept1, b.minX, b.maxX, b.minY, b.maxY)
    const sras0 = clipLineToBox(model.srasSlope, model.srasIntercept0, b.minX, b.maxX, b.minY, b.maxY)
    const sras1 = clipLineToBox(model.srasSlope, model.srasIntercept1, b.minX, b.maxX, b.minY, b.maxY)
    return (
      <BaseSvgChart
        bounds={b}
        xLabel="Reálny produkt (Y)"
        yLabel="Cenová hladina (P)"
        xTicks={[0, 50, 100, 150, 200]}
        yTicks={[0, 50, 100, 150, 200]}
      >
        {ad0 && <line x1={toX(ad0.x1)} y1={toY(ad0.y1)} x2={toX(ad0.x2)} y2={toY(ad0.y2)} stroke="#93c5fd" strokeWidth="2" strokeDasharray="5 5" />}
        {sras0 && <line x1={toX(sras0.x1)} y1={toY(sras0.y1)} x2={toX(sras0.x2)} y2={toY(sras0.y2)} stroke="#6ee7b7" strokeWidth="2" strokeDasharray="5 5" />}
        <line x1={toX(model.yStar1)} y1={b.padTop} x2={toX(model.yStar1)} y2={b.height - b.padBottom} stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="7 5" />
        {ad1 && <line x1={toX(ad1.x1)} y1={toY(ad1.y1)} x2={toX(ad1.x2)} y2={toY(ad1.y2)} stroke="#2563eb" strokeWidth="3" />}
        {sras1 && <line x1={toX(sras1.x1)} y1={toY(sras1.y1)} x2={toX(sras1.x2)} y2={toY(sras1.y2)} stroke="#059669" strokeWidth="3" />}
        <circle cx={toX(clampX(model.y1))} cy={toY(clampY(model.p1))} r="6.5" fill="#4f46e5" stroke="#fff" strokeWidth="2.5" />
        <text x={toX(clampX(model.y1)) + 9} y={toY(clampY(model.p1)) - 8} className="fill-indigo-900 text-[12px] font-bold">
          E₁ ({formatSk(model.y1, 0)}; {formatSk(model.p1, 0)})
        </text>
      </BaseSvgChart>
    )
  }

  // Mini SVG renderer for IS-LM challenges
  const renderMiniIsLm = (model: ReturnType<typeof computeIsLm>) => {
    const b = ISLM_BOUNDS
    const { toX, toY, clampX, clampY } = createCoordMapper(b)
    const is0 = clipLineToBox(model.isSlope, model.isIntercept0, b.minX, b.maxX, b.minY, b.maxY)
    const is1 = clipLineToBox(model.isSlope, model.isIntercept1, b.minX, b.maxX, b.minY, b.maxY)
    const lm0 = clipLineToBox(model.lmSlope, model.lmIntercept0, b.minX, b.maxX, b.minY, b.maxY)
    const lm1 = clipLineToBox(model.lmSlope, model.lmIntercept1, b.minX, b.maxX, b.minY, b.maxY)
    return (
      <BaseSvgChart
        bounds={b}
        xLabel="Reálny produkt (Y)"
        yLabel="Úroková miera (r v %)"
        xTicks={[0, 50, 100, 150, 200]}
        yTicks={[0, 2, 4, 6, 8, 10, 12]}
        formatYTick={(v) => `${v}%`}
      >
        {is0 && <line x1={toX(is0.x1)} y1={toY(is0.y1)} x2={toX(is0.x2)} y2={toY(is0.y2)} stroke="#a5b4fc" strokeWidth="2" strokeDasharray="5 5" />}
        {lm0 && <line x1={toX(lm0.x1)} y1={toY(lm0.y1)} x2={toX(lm0.x2)} y2={toY(lm0.y2)} stroke="#fcd34d" strokeWidth="2" strokeDasharray="5 5" />}
        {is1 && <line x1={toX(is1.x1)} y1={toY(is1.y1)} x2={toX(is1.x2)} y2={toY(is1.y2)} stroke="#4f46e5" strokeWidth="3" />}
        {lm1 && <line x1={toX(lm1.x1)} y1={toY(lm1.y1)} x2={toX(lm1.x2)} y2={toY(lm1.y2)} stroke="#d97706" strokeWidth="3" />}
        <circle cx={toX(clampX(model.y1))} cy={toY(clampY(model.r1))} r="6.5" fill="#2563eb" stroke="#fff" strokeWidth="2.5" />
        <text x={toX(clampX(model.y1)) + 9} y={toY(clampY(model.r1)) - 8} className="fill-blue-900 text-[12px] font-bold">
          E₁ ({formatSk(model.y1, 0)}; {formatSk(model.r1, 1)}%)
        </text>
      </BaseSvgChart>
    )
  }

  // Quiz handlers
  const currentQ = filteredQuestions[qIndex]

  const handleAnswerQuiz = (optIdx: number) => {
    if (pickedOption !== null || !currentQ) return
    setPickedOption(optIdx)
    const isRight = optIdx === currentQ.correctIndex
    const nextScore = isRight ? quizScore + 1 : quizScore
    if (isRight) setQuizScore(nextScore)
    else onRecordMistake(`quiz:${currentQ.id}`)
    if (qIndex === filteredQuestions.length - 1 && topicFilter === 'Všetky') {
      onSaveQuizScore(nextScore, filteredQuestions.length)
    }
  }

  const handleNextQuestion = () => {
    if (qIndex < filteredQuestions.length - 1) {
      setQIndex((i) => i + 1)
      setPickedOption(null)
    } else {
      setQuizDone(true)
    }
  }

  const resetQuiz = (newTopic = topicFilter) => {
    setTopicFilter(newTopic)
    setQIndex(0)
    setPickedOption(null)
    setQuizScore(0)
    setQuizDone(false)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
              Makro 1 + Makro 2 · Interaktívne testy
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Testy & Skúškový trenažér
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            5 ostrých skúškových variant FP VUT (A, B, D, F, G po 50 b.), ukážková skúška (30 b.), Prověrka Makro 1 (20 otázok), nekonečný výpočtový trenažér, 8 grafických výziev a 40 rýchloviek.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-700 shadow-xs">
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>Výzvy: {completedChallenges.length}/{CHALLENGES.length}</span>
          <span className="text-slate-300">|</span>
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>Rekord kvízu: {bestQuizScore}/{EXAM_QUESTIONS.length}</span>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-200/70 rounded-2xl">
        <button
          type="button"
          onClick={() => setMode('vut-variants')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'vut-variants'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-500" />
          Ostré varianty FP VUT (A, B, D, F, G)
        </button>
        <button
          type="button"
          onClick={() => setMode('mix-mistakes')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'mix-mistakes'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Shuffle className="w-4 h-4 text-rose-500" />
          Náhodný mix & Chyby{missedQuestionIds.length > 0 ? ` (${missedQuestionIds.length})` : ''}
        </button>
        <button
          type="button"
          onClick={() => setMode('mock-exam')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'mock-exam'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileCheck2 className="w-4 h-4" />
          Ukážková skúška (30 b.)
        </button>
        <button
          type="button"
          onClick={() => setMode('proverka-m1')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'proverka-m1'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          Prověrka Makro 1 (20 otázok)
        </button>
        <button
          type="button"
          onClick={() => setMode('calc-drill')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'calc-drill'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Calculator className="w-4 h-4" />
          Výpočtový trenažér ({solvedCalcCount})
        </button>
        <button
          type="button"
          onClick={() => setMode('challenges')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'challenges'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Target className="w-4 h-4" />
          Grafické výzvy ({completedChallenges.length}/8)
        </button>
        <button
          type="button"
          onClick={() => setMode('quiz')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'quiz'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Zap className="w-4 h-4" />
          Rýchlovky ({EXAM_QUESTIONS.length} chytákov)
        </button>
      </div>

      {/* NEW: FP VUT REAL EXAM VARIANTS A, B, D, F, G */}
      {mode === 'vut-variants' && (
        <VutExamVariants
          bestScores={vutVariantBestScores}
          onSaveVariantScore={onSaveVutVariantScore}
        />
      )}

      {/* NEW: RANDOM MIX & MISTAKES DRILL */}
      {mode === 'mix-mistakes' && (
        <RandomMixAndMistakes
          missedIds={missedQuestionIds}
          onResolveMistake={onResolveMistake}
          onClearAllMistakes={onClearAllMistakes}
        />
      )}

      {/* NEW: MAKRO 2 MOCK EXAM */}
      {mode === 'mock-exam' && (
        <Makro2MockExam bestScore={bestMakro2Score} onSaveScore={onSaveMakro2Score} />
      )}

      {/* NEW: MAKRO 1 PROVERKA */}
      {mode === 'proverka-m1' && (
        <Makro1ProverkaTest
          bestScore={bestMakro1Score}
          onSaveScore={onSaveMakro1Score}
          onRecordMistake={onRecordMistake}
        />
      )}

      {/* NEW: INFINITE CALCULATION DRILLS */}
      {mode === 'calc-drill' && (
        <CalculationDrill solvedTotal={solvedCalcCount} onSolved={onSolvedCalc} />
      )}

      {/* MODE 1: INTERACTIVE CHALLENGES */}
      {mode === 'challenges' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Challenge list */}
          <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-3 space-y-1.5">
            {CHALLENGES.map((ch) => {
              const done = completedChallenges.includes(ch.id)
              const active = ch.id === activeChallengeId
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => selectChallenge(ch.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start gap-2.5 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      done
                        ? active
                          ? 'bg-emerald-400 text-emerald-950'
                          : 'bg-emerald-100 text-emerald-700'
                        : active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {done ? '✓' : ch.number}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs sm:text-sm font-bold truncate">{ch.title}</span>
                      {ch.isNew && !active && (
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-700 shrink-0">
                          v2
                        </span>
                      )}
                    </div>
                    <div className={`text-[11px] truncate ${active ? 'text-indigo-200' : 'text-slate-400'}`}>
                      {ch.moduleTag}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active challenge workspace */}
          <div className="xl:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  Výzva #{activeChallenge.number} · {activeChallenge.moduleTag}
                </span>
                {completedChallenges.includes(activeChallenge.id) && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Splnené
                  </span>
                )}
              </div>
              <h2 className="text-lg font-extrabold text-slate-900">{activeChallenge.title}</h2>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                {activeChallenge.prompt}
              </p>
            </div>

            {/* Challenge-specific interactive controls + SVG */}
            {activeChallengeId === 'asad-recession' && (
              <div className="space-y-4">
                {renderMiniAsAd(m1)}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <SliderControl label="Vládne výdavky" symbol="G" value={c1G} min={-20} max={60} step={2} onChange={setC1G} />
                  <SliderControl label="Dane" symbol="T" value={c1T} min={-50} max={30} step={2} onChange={setC1T} />
                </div>
              </div>
            )}

            {activeChallengeId === 'asad-inflation' && (
              <div className="space-y-4">
                {renderMiniAsAd(m2)}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <SliderControl
                    label="Úroková sadzba centrálnej banky"
                    symbol="r"
                    value={c2R}
                    min={-3}
                    max={6}
                    step={0.5}
                    unit=" p.b."
                    onChange={setC2R}
                  />
                </div>
              </div>
            )}

            {activeChallengeId === 'asad-stagflation' && (
              <div className="space-y-4">
                {renderMiniAsAd(m3)}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <SliderControl label="Výrobné náklady (ponukový šok)" symbol="SRAS" value={c3Costs} min={-20} max={50} step={2} accentColor="emerald" onChange={setC3Costs} />
                  <SliderControl label="Vládne výdavky (dopyt)" symbol="G" value={c3G} min={-30} max={30} step={2} onChange={setC3G} />
                </div>
              </div>
            )}

            {activeChallengeId === 'islm-crowding' && (
              <div className="space-y-4">
                {renderMiniIsLm(m4)}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <SliderControl label="Vládne výdavky" symbol="G" value={c4G} min={-20} max={45} step={2} onChange={setC4G} />
                  <SliderControl label="Peňažná zásoba (ponechaj na 0)" symbol="M" value={c4M} min={-20} max={40} step={2} accentColor="amber" onChange={setC4M} />
                </div>
              </div>
            )}

            {activeChallengeId === 'islm-mix' && (
              <div className="space-y-4">
                {renderMiniIsLm(m5)}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <SliderControl label="Vládne výdavky" symbol="G" value={c5G} min={0} max={45} step={2} onChange={setC5G} />
                  <SliderControl label="Peňažná zásoba" symbol="M" value={c5M} min={0} max={45} step={2} accentColor="amber" onChange={setC5M} />
                </div>
              </div>
            )}

            {activeChallengeId === 'labor-minwage' && (() => {
              const map = createCoordMapper(LABOR_MINI_BOUNDS)
              const dl = clipLineToBox(m6.dSlope, m6.dInt, LABOR_MINI_BOUNDS.minX, LABOR_MINI_BOUNDS.maxX, LABOR_MINI_BOUNDS.minY, LABOR_MINI_BOUNDS.maxY)
              const sl = clipLineToBox(m6.sSlope, m6.sInt, LABOR_MINI_BOUNDS.minX, LABOR_MINI_BOUNDS.maxX, LABOR_MINI_BOUNDS.minY, LABOR_MINI_BOUNDS.maxY)
              return (
                <div className="space-y-4">
                  <BaseSvgChart
                    bounds={LABOR_MINI_BOUNDS}
                    xLabel="Práca (L v tis.)"
                    yLabel="Reálna mzda (W/P)"
                    xTicks={[0, 30, 60, 90, 120]}
                    yTicks={[0, 25, 50, 75, 100]}
                  >
                    {m6.isBinding && (
                      <rect
                        x={map.toX(m6.lDemanded)}
                        y={map.toY(c6MinWage)}
                        width={Math.max(0, map.toX(m6.lSupplied) - map.toX(m6.lDemanded))}
                        height={LABOR_MINI_BOUNDS.height - LABOR_MINI_BOUNDS.padBottom - map.toY(c6MinWage)}
                        fill="rgba(244, 63, 94, 0.14)"
                      />
                    )}
                    {dl && <line x1={map.toX(dl.x1)} y1={map.toY(dl.y1)} x2={map.toX(dl.x2)} y2={map.toY(dl.y2)} stroke="#4f46e5" strokeWidth="3" />}
                    {sl && <line x1={map.toX(sl.x1)} y1={map.toY(sl.y1)} x2={map.toX(sl.x2)} y2={map.toY(sl.y2)} stroke="#059669" strokeWidth="3" />}
                    <line
                      x1={LABOR_MINI_BOUNDS.padLeft}
                      y1={map.toY(c6MinWage)}
                      x2={LABOR_MINI_BOUNDS.width - LABOR_MINI_BOUNDS.padRight}
                      y2={map.toY(c6MinWage)}
                      stroke="#e11d48"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />
                    <circle cx={map.toX(m6.lEq)} cy={map.toY(m6.wEq)} r="5" fill="#0f172a" />
                  </BaseSvgChart>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <SliderControl
                      label="Minimálna mzda"
                      symbol="W_min"
                      value={c6MinWage}
                      min={30}
                      max={85}
                      step={1}
                      unit=" Kč/h"
                      accentColor="rose"
                      onChange={setC6MinWage}
                    />
                    <div className="text-xs font-mono text-slate-600">
                      Nedobrovoľná nezamestnanosť: <strong className="text-rose-700">{formatSk(m6.involuntaryUnemployment, 1)} tis.</strong> (cieľ: 20 – 35 tis.)
                    </div>
                  </div>
                </div>
              )
            })()}

            {activeChallengeId === 'cycle-policy' && (() => {
              const map = createCoordMapper(CYCLE_MINI_BOUNDS)
              const ptsY: string[] = []
              const ptsPot: string[] = []
              for (let x = 0; x <= 100; x += 2) {
                const p = getCyclePoint(x)
                ptsY.push(`${x === 0 ? 'M' : 'L'} ${map.toX(x).toFixed(1)} ${map.toY(p.actual).toFixed(1)}`)
                ptsPot.push(`${x === 0 ? 'M' : 'L'} ${map.toX(x).toFixed(1)} ${map.toY(p.potential).toFixed(1)}`)
              }
              const peak = getCyclePoint(20)
              return (
                <div className="space-y-4">
                  <BaseSvgChart
                    bounds={CYCLE_MINI_BOUNDS}
                    xLabel="Čas (t)"
                    yLabel="Reálne HDP (Y)"
                    xTicks={[0, 20, 40, 60, 80, 100]}
                    yTicks={[70, 100, 130, 160]}
                  >
                    <path d={ptsPot.join(' ')} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="6 5" />
                    <path d={ptsY.join(' ')} fill="none" stroke="#2563eb" strokeWidth="3" />
                    <line x1={map.toX(20)} y1={map.toY(peak.potential)} x2={map.toX(20)} y2={map.toY(peak.actual)} stroke="#d97706" strokeWidth="3.5" />
                    <circle cx={map.toX(20)} cy={map.toY(peak.actual)} r="7" fill="#d97706" stroke="#fff" strokeWidth="2.5" />
                    <text x={map.toX(20) + 10} y={map.toY(peak.actual) - 6} className="fill-amber-800 text-[12px] font-extrabold">
                      Vrchol (Y &gt; Y*)
                    </text>
                  </BaseSvgChart>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-700">1. Voľba fiškálnej politiky vlády:</div>
                      {(
                        [
                          { id: 'exp', label: 'Expanzívna (+G, −T)' },
                          { id: 'rest', label: 'Reštriktívna (−G, +T)' },
                          { id: 'none', label: 'Masívna podpora dlhom' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setC7Fiscal(opt.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold border ${
                            c7Fiscal === opt.id
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-700">2. Voľba monetárnej politiky CB:</div>
                      {(
                        [
                          { id: 'exp', label: 'Expanzívna (−r, +M)' },
                          { id: 'rest', label: 'Reštriktívna (+r, −M)' },
                          { id: 'none', label: 'Zníženie úrokov na 0 %' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setC7Monetary(opt.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold border ${
                            c7Monetary === opt.id
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })()}

            {activeChallengeId === 'fx-appreciation' && (
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-mono text-lg font-extrabold text-slate-900">
                    Aktuálny kurz: {formatSk(c8Rate, 2)} CZK/EUR
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setC8Rate((r) => Math.max(22, Number((r - 1.3).toFixed(2))))}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                      ČNB zvýši úroky (+r)
                    </button>
                    <button
                      type="button"
                      onClick={() => setC8Rate((r) => Math.min(28, Number((r + 1.3).toFixed(2))))}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
                    >
                      ČNB zníži úroky (−r)
                    </button>
                  </div>
                </div>

                <SliderControl
                  label="Kurz CZK/EUR (cieľ: pod 24,00)"
                  value={c8Rate}
                  min={22}
                  max={28}
                  step={0.1}
                  displayValue={`${formatSk(c8Rate, 2)} CZK/EUR`}
                  onChange={setC8Rate}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-700">Ako sa volá tento pohyb v plávajúcom režime?</div>
                    <div className="grid grid-cols-2 gap-2">
                      {(['apreciace', 'depreciace', 'revalvace', 'devalvace'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setC8Term(t)}
                          className={`px-3 py-2 rounded-lg text-xs font-bold border capitalize ${
                            c8Term === t
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-700">Kto z tohto posilnenia CZK ZÍSKAVA?</div>
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() => setC8Winner('exporter')}
                        className={`px-3 py-2 rounded-lg text-xs font-bold border text-left ${
                          c8Winner === 'exporter'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Český exportér (predáva za EUR)
                      </button>
                      <button
                        type="button"
                        onClick={() => setC8Winner('importer')}
                        className={`px-3 py-2 rounded-lg text-xs font-bold border text-left ${
                          c8Winner === 'importer'
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Český importér / dovolenkár (platí v EUR)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action buttons & feedback */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={evaluateChallenge}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Vyhodnotiť riešenie
              </button>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
              >
                <Lightbulb className="w-4 h-4" />
                {showHint ? 'Skryť nápovedu' : 'Zobraziť nápovedu'}
              </button>
            </div>

            {showHint && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950">
                <strong>Nápoveda:</strong> {activeChallenge.hint}
              </div>
            )}

            {feedback && (
              <div
                className={`rounded-xl p-4 border flex items-start gap-3 ${
                  feedback.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                {feedback.ok ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                )}
                <p className="text-sm leading-relaxed font-medium">{feedback.msg}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: QUICK QUIZ (20 EXAM PITFALLS) */}
      {mode === 'quiz' && (
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Topic filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {topics.map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => resetQuiz(tp)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  topicFilter === tp
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tp}
              </button>
            ))}
          </div>

          {!quizDone && currentQ ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
                    Otázka {qIndex + 1} / {filteredQuestions.length}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                    {currentQ.topic}
                  </span>
                  {currentQ.isTrap && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                      Častý chyták!
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono font-bold text-slate-600">
                  Skóre: {quizScore}
                </span>
              </div>

              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{
                    width: `${((qIndex + (pickedOption !== null ? 1 : 0)) / filteredQuestions.length) * 100}%`,
                  }}
                />
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {currentQ.question}
              </h3>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = pickedOption === idx
                  const isRight = idx === currentQ.correctIndex
                  let cls =
                    'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 text-slate-800'
                  if (pickedOption !== null) {
                    if (isRight) {
                      cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
                    } else if (isPicked) {
                      cls = 'bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-200'
                    } else {
                      cls = 'bg-slate-50 border-slate-200 text-slate-400'
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={pickedOption !== null}
                      onClick={() => handleAnswerQuiz(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between gap-3 ${cls}`}
                    >
                      <span className="text-sm font-semibold">
                        <span className="font-mono opacity-60 mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </span>
                      {pickedOption !== null && isRight && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {pickedOption !== null && isPicked && !isRight && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  )
                })}
              </div>

              {pickedOption !== null && (
                <div
                  className={`rounded-xl p-4 border space-y-3 ${
                    pickedOption === currentQ.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="text-sm font-extrabold">
                    {pickedOption === currentQ.correctIndex ? 'Správna odpoveď!' : 'Pozor, vysvetlenie:'}
                  </div>
                  <p className="text-sm leading-relaxed">{currentQ.explanation}</p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    {qIndex < filteredQuestions.length - 1 ? 'Ďalšia otázka' : 'Vyhodnotiť kvíz'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
                <Trophy className="w-9 h-9" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">
                Výsledok kvízu: {quizScore} / {filteredQuestions.length} (
                {Math.round((quizScore / Math.max(1, filteredQuestions.length)) * 100)} %)
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                {quizScore / filteredQuestions.length >= 0.85
                  ? 'Excelentné! Na skúšku z Makroekonómie 1 si skvele pripravený.'
                  : quizScore / filteredQuestions.length >= 0.6
                  ? 'Solídny základ! Pozri si ešte moduly k témam, kde si zaváhal, a daj si kvíz znova.'
                  : 'Oplatí sa prejsť interaktívne simulátory v bočnom menu — na grafoch si mechanizmy zapamätáš oveľa rýchlejšie.'}
              </p>
              <button
                type="button"
                onClick={() => resetQuiz(topicFilter)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700"
              >
                <RotateCcw className="w-4 h-4" />
                Spustiť kvíz znova
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
