import React, { useState, useMemo } from 'react'
import { Shuffle, RefreshCw, CheckCircle2, XCircle, Award, Sparkles, ArrowRight, FileCheck2 } from 'lucide-react'
import { VUT_EXAM_VARIANTS, VutExamVariant, MatrixOption } from '../../data/vutExamVariants'
import { EXAM_QUESTIONS } from '../../data/examQuestions'
import { MAKRO1_PROVERKA } from '../../data/makro1Proverka'

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function buildRandomExam(): VutExamVariant {
  const allYn = VUT_EXAM_VARIANTS.flatMap((v) => v.ynQuestions)
  const allMc = VUT_EXAM_VARIANTS.flatMap((v) => v.mcQuestions)

  const yn1 = pickRandom(allYn)
  const yn2Pool = allYn.filter((q) => q.statement !== yn1.statement)
  const yn2 = pickRandom(yn2Pool.length > 0 ? yn2Pool : allYn)

  const mc1 = pickRandom(allMc)
  const mc2Pool = allMc.filter((q) => q.question !== mc1.question)
  const mc2 = pickRandom(mc2Pool.length > 0 ? mc2Pool : allMc)

  const t5 = pickRandom(VUT_EXAM_VARIANTS).analyticalTasks[0]
  const t6 = pickRandom(VUT_EXAM_VARIANTS).analyticalTasks[1]
  const t7 = pickRandom(VUT_EXAM_VARIANTS).analyticalTasks[2]
  const t8 = pickRandom(VUT_EXAM_VARIANTS).analyticalTasks[3]

  return {
    id: 'A',
    title: 'Náhodný ostrý mix (50 b.)',
    dateLabel: 'Vygenerované z banky FP VUT',
    subtitle: 'Namiešané z Variant A, B, D, F, G — zakaždým iná kombinácia!',
    ynQuestions: [
      { ...yn1, number: 1 },
      { ...yn2, number: 2 },
    ],
    mcQuestions: [
      { ...mc1, number: 3 },
      { ...mc2, number: 4 },
    ],
    analyticalTasks: [t5, t6, t7, t8],
  }
}

interface UnifiedQuestion {
  uid: string
  source: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface RandomMixAndMistakesProps {
  missedIds: string[]
  onResolveMistake: (uid: string) => void
  onClearAllMistakes: () => void
}

export const RandomMixAndMistakes: React.FC<RandomMixAndMistakesProps> = ({
  missedIds,
  onResolveMistake,
  onClearAllMistakes,
}) => {
  const [subMode, setSubMode] = useState<'mix' | 'mistakes'>('mix')
  const [exam, setExam] = useState<VutExamVariant>(() => buildRandomExam())
  const [ynAns, setYnAns] = useState<Record<number, 'ANO' | 'NE'>>({})
  const [mcAns, setMcAns] = useState<Record<number, number>>({})
  const [matrixAns, setMatrixAns] = useState<Record<string, MatrixOption>>({})
  const [submitted, setSubmitted] = useState(false)

  // Mistakes queue
  const allBank = useMemo<UnifiedQuestion[]>(() => {
    const q1 = EXAM_QUESTIONS.map((q) => ({
      uid: `quiz:${q.id}`,
      source: `Rýchlovky · ${q.topic}`,
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }))
    const q2 = MAKRO1_PROVERKA.map((q) => ({
      uid: `m1:${q.id}`,
      source: `Prověrka Makro 1 · #${q.id}`,
      question: q.question,
      options: [...q.options],
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }))
    return [...q1, ...q2]
  }, [])

  const mistakeItems = useMemo(
    () => allBank.filter((q) => missedIds.includes(q.uid)),
    [allBank, missedIds]
  )

  const [mIdx, setMIdx] = useState(0)
  const [mPick, setMPick] = useState<number | null>(null)

  const activeMistake = mistakeItems[Math.min(mIdx, Math.max(0, mistakeItems.length - 1))]

  const regenerateMix = () => {
    setExam(buildRandomExam())
    setYnAns({})
    setMcAns({})
    setMatrixAns({})
    setSubmitted(false)
  }

  const computeScore = () => {
    let earned = 0
    for (const q of exam.ynQuestions) {
      if (ynAns[q.number] === q.correct) earned += q.points
    }
    for (const q of exam.mcQuestions) {
      if (mcAns[q.number] === q.correctIndex) earned += q.points
    }
    for (const t of exam.analyticalTasks) {
      let hits = 0
      for (const r of t.matrixRows) {
        if (matrixAns[`${t.number}-${r.id}`] === r.correct) hits += 1
      }
      earned += (hits / Math.max(1, t.matrixRows.length)) * t.points
    }
    return Math.round(earned * 10) / 10
  }

  const score = computeScore()

  const optLabel = (o: MatrixOption) =>
    o === 'up' ? 'Rastie ↑' : o === 'down' ? 'Klesá ↓' : o === 'same' ? 'Nemení sa —' : o === 'yes' ? 'ANO' : 'NE'

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubMode('mix')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border ${
            subMode === 'mix'
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Shuffle className="w-4 h-4" />
          Náhodná skúška FP VUT (50 b.)
        </button>
        <button
          type="button"
          onClick={() => {
            setSubMode('mistakes')
            setMIdx(0)
            setMPick(null)
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border ${
            subMode === 'mistakes'
              ? 'bg-rose-600 text-white border-rose-600'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Opraviť moje chyby ({mistakeItems.length})
        </button>
      </div>

      {/* RANDOM 50-PT MIX */}
      {subMode === 'mix' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">{exam.title}</h3>
              <p className="text-xs text-slate-500">{exam.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={regenerateMix}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Vygenerovať nový mix
            </button>
          </div>

          {submitted && (
            <div
              className={`rounded-2xl border-2 p-4 flex flex-wrap items-center justify-between gap-3 ${
                score >= 25 ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-rose-50 border-rose-400 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-3">
                <Award className="w-7 h-7 shrink-0" />
                <div>
                  <div className="text-base font-extrabold">
                    Výsledok náhodného mixu: {score} / 50 bodov ({Math.round((score / 50) * 100)} %)
                  </div>
                  <div className="text-xs">{score >= 25 ? 'Skúška splnená (≥ 50 %)!' : 'Skús ďalší mix a precvič slabšie témy.'}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={regenerateMix}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Nový náhodný test
              </button>
            </div>
          )}

          {/* YN */}
          {exam.ynQuestions.map((q) => (
            <div key={q.number} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
              <div className="flex justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">
                  {q.number}) {q.statement}
                </p>
                <span className="text-xs font-mono font-bold text-slate-500 shrink-0">{q.points} b.</span>
              </div>
              <div className="flex gap-2">
                {(['ANO', 'NE'] as const).map((o) => {
                  const sel = ynAns[q.number] === o
                  let cls = 'bg-slate-50 border-slate-200 text-slate-800'
                  if (!submitted && sel) cls = 'bg-indigo-600 border-indigo-600 text-white'
                  else if (submitted) {
                    if (o === q.correct) cls = 'bg-emerald-600 border-emerald-600 text-white'
                    else if (sel) cls = 'bg-rose-600 border-rose-600 text-white'
                  }
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={submitted}
                      onClick={() => setYnAns((p) => ({ ...p, [q.number]: o }))}
                      className={`px-4 py-1.5 rounded-xl border text-xs font-bold ${cls}`}
                    >
                      {o}
                    </button>
                  )
                })}
              </div>
              {submitted && <p className="text-xs text-slate-700 pt-1">{q.explanation}</p>}
            </div>
          ))}

          {/* MC */}
          {exam.mcQuestions.map((q) => (
            <div key={q.number} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
              <div className="flex justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">
                  {q.number}) {q.question}
                </p>
                <span className="text-xs font-mono font-bold text-slate-500 shrink-0">{q.points} b.</span>
              </div>
              <div className="space-y-1.5">
                {q.options.map((opt, idx) => {
                  const sel = mcAns[q.number] === idx
                  let cls = 'bg-slate-50 border-slate-200 text-slate-800'
                  if (!submitted && sel) cls = 'bg-indigo-50 border-indigo-600 text-indigo-950'
                  else if (submitted) {
                    if (idx === q.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold'
                    else if (sel) cls = 'bg-rose-100 border-rose-500 text-rose-950'
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setMcAns((p) => ({ ...p, [q.number]: idx }))}
                      className={`w-full text-left px-3 py-2 rounded-xl border text-xs ${cls}`}
                    >
                      <span className="font-mono font-bold mr-1.5">{String.fromCharCode(97 + idx)})</span>
                      {opt}
                    </button>
                  )
                })}
              </div>
              {submitted && <p className="text-xs text-slate-700 pt-1">{q.explanation}</p>}
            </div>
          ))}

          {/* Analytical matrices */}
          {exam.analyticalTasks.map((t) => (
            <div key={t.number} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="flex justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase text-indigo-700">
                    Úloha {t.number} · {t.topic}
                  </span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{t.scenario}</p>
                </div>
                <span className="text-xs font-mono font-bold text-indigo-700 shrink-0">{t.points} b.</span>
              </div>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {t.matrixRows.map((row) => {
                  const key = `${t.number}-${row.id}`
                  const sel = matrixAns[key]
                  const choices: MatrixOption[] = row.kind === 'direction' ? ['up', 'down', 'same'] : ['yes', 'no']
                  return (
                    <div key={row.id} className="p-2.5 flex flex-wrap items-center justify-between gap-2 bg-white">
                      <span className="text-xs font-semibold text-slate-800">{row.variable}</span>
                      <div className="flex gap-1.5">
                        {choices.map((ch) => {
                          let cls = 'bg-slate-100 text-slate-700 border-slate-200'
                          if (!submitted && sel === ch) cls = 'bg-indigo-600 text-white border-indigo-600'
                          else if (submitted) {
                            if (ch === row.correct) cls = 'bg-emerald-600 text-white border-emerald-600'
                            else if (sel === ch) cls = 'bg-rose-600 text-white border-rose-600'
                          }
                          return (
                            <button
                              key={ch}
                              type="button"
                              disabled={submitted}
                              onClick={() => setMatrixAns((p) => ({ ...p, [key]: ch }))}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${cls}`}
                            >
                              {optLabel(ch)}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
              {submitted && <p className="text-xs text-slate-700">{t.summaryExplanation}</p>}
            </div>
          ))}

          {!submitted && (
            <div className="sticky bottom-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(true)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg"
              >
                <FileCheck2 className="w-5 h-5" />
                Vyhodnotiť náhodný mix (50 b.)
              </button>
            </div>
          )}
        </div>
      )}

      {/* MISTAKES DRILL */}
      {subMode === 'mistakes' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          {mistakeItems.length === 0 ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Žiadne neopravené chyby!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Zatiaľ máš čistý štít. Ak urobíš chybu v <strong>Prověrke Makro 1</strong> alebo v <strong>Rýchlovkách (40 chytákov)</strong>, automaticky sa sem uloží, aby si si ju mohol presne zopakovať.
              </p>
            </div>
          ) : (
            activeMistake && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
                      Zostáva opraviť: {mistakeItems.length}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{activeMistake.source}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearAllMistakes}
                    className="text-xs font-semibold text-slate-500 hover:text-rose-600"
                  >
                    Vymazať zoznam chýb
                  </button>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {activeMistake.question}
                </h3>

                <div className="space-y-2">
                  {activeMistake.options.map((opt, idx) => {
                    const isPicked = mPick === idx
                    const isRight = idx === activeMistake.correctIndex
                    let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800'
                    if (mPick !== null) {
                      if (isRight) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
                      else if (isPicked) cls = 'bg-rose-50 border-rose-500 text-rose-950'
                      else cls = 'bg-slate-50 border-slate-200 text-slate-400'
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={mPick !== null}
                        onClick={() => setMPick(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border-2 text-sm font-semibold flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>
                          <span className="font-mono opacity-60 mr-2">{String.fromCharCode(65 + idx)}.</span>
                          {opt}
                        </span>
                        {mPick !== null && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {mPick !== null && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    )
                  })}
                </div>

                {mPick !== null && (
                  <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-3">
                    <p className="text-sm text-indigo-950">{activeMistake.explanation}</p>
                    <button
                      type="button"
                      onClick={() => {
                        const wasRight = mPick === activeMistake.correctIndex
                        setMPick(null)
                        if (wasRight) {
                          onResolveMistake(activeMistake.uid)
                          setMIdx(0)
                        } else {
                          setMIdx((i) => (i + 1) % mistakeItems.length)
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                    >
                      {mPick === activeMistake.correctIndex
                        ? 'Opravené — vyradiť z chýb a pokračovať'
                        : 'Nechať v chybách a prejsť na ďalšiu'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  )
}
