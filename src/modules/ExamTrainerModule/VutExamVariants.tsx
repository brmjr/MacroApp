import React, { useState, useEffect } from 'react'
import {
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  FileCheck2,
  AlertTriangle,
  PencilLine,
} from 'lucide-react'
import { VUT_EXAM_VARIANTS, VariantId, MatrixOption } from '../../data/vutExamVariants'

interface VutExamVariantsProps {
  bestScores: Partial<Record<VariantId, number>>
  onSaveVariantScore: (variantId: VariantId, score: number) => void
}

export const VutExamVariants: React.FC<VutExamVariantsProps> = ({
  bestScores,
  onSaveVariantScore,
}) => {
  const [activeId, setActiveId] = useState<VariantId>('A')
  const [ynAnswers, setYnAnswers] = useState<Record<string, 'ANO' | 'NE'>>({})
  const [mcAnswers, setMcAnswers] = useState<Record<string, number>>({})
  const [theoryAnswers, setTheoryAnswers] = useState<Record<string, number>>({})
  const [matrixAnswers, setMatrixAnswers] = useState<Record<string, MatrixOption>>({})
  const [submitted, setSubmitted] = useState(false)
  const [timerOn, setTimerOn] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(60 * 60)

  const variant = VUT_EXAM_VARIANTS.find((v) => v.id === activeId) ?? VUT_EXAM_VARIANTS[0]

  useEffect(() => {
    if (!timerOn || submitted) return
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [timerOn, submitted])

  const resetAll = (nextId: VariantId = activeId) => {
    setActiveId(nextId)
    setYnAnswers({})
    setMcAnswers({})
    setTheoryAnswers({})
    setMatrixAnswers({})
    setSubmitted(false)
    setTimerOn(false)
    setSecondsLeft(60 * 60)
  }

  // Exact 50-point grading matching real FP VUT exam sheets!
  const computeScore = () => {
    let earned = 0
    for (const q of variant.ynQuestions) {
      if (ynAnswers[`yn-${q.number}`] === q.correct) earned += q.points
    }
    for (const q of variant.mcQuestions) {
      if (mcAnswers[`mc-${q.number}`] === q.correctIndex) earned += q.points
    }
    for (const t of variant.analyticalTasks) {
      const totalParts = t.matrixRows.length + (t.theoryQuestion ? 1 : 0)
      let hits = 0
      if (t.theoryQuestion && theoryAnswers[`th-${t.number}`] === t.theoryQuestion.correctIndex) {
        hits += 1
      }
      for (const row of t.matrixRows) {
        if (matrixAnswers[`mx-${t.number}-${row.id}`] === row.correct) {
          hits += 1
        }
      }
      earned += (hits / Math.max(1, totalParts)) * t.points
    }
    return Math.round(earned * 10) / 10
  }

  const score = computeScore()
  const maxPoints = 50
  const passed = score >= 25 // 50% threshold

  const handleSubmit = () => {
    setSubmitted(true)
    setTimerOn(false)
    onSaveVariantScore(variant.id, score)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60

  const optionLabel = (opt: MatrixOption) => {
    if (opt === 'up') return 'Rastie ↑'
    if (opt === 'down') return 'Klesá ↓'
    if (opt === 'same') return 'Nemení sa —'
    if (opt === 'yes') return 'ANO'
    return 'NE'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Variant Selector Pills */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              Ostré & tréningové varianty FP VUT v Brně (8 variant po 50 b.)
            </h2>
            <p className="text-xs text-slate-500">
              5 reálnych skúškových variant (A, B, D, F, G) + 3 nové tréningové varianty (C, E, H) pokrývajúce všetky prednášky 1–5.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={submitted}
              onClick={() => setTimerOn((t) => !t)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                timerOn
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span className="font-mono">
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            </button>
            <button
              type="button"
              onClick={() => resetAll(activeId)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {VUT_EXAM_VARIANTS.map((v) => {
            const best = bestScores[v.id]
            const active = v.id === activeId
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => resetAll(v.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{v.title}</span>
                {best !== undefined && best > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                      active ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {best}/50 b.
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>{variant.title}</strong> ({variant.dateLabel}): {variant.subtitle}
          </span>
        </div>
      </div>

      {/* Result Banner */}
      {submitted && (
        <div
          className={`rounded-2xl border-2 p-5 flex flex-wrap items-center justify-between gap-4 ${
            passed ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-rose-50 border-rose-400 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl ${passed ? 'bg-emerald-200 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="text-lg font-extrabold">
                {variant.title}: {score} / {maxPoints} bodov ({Math.round((score / maxPoints) * 100)} %) —{' '}
                {passed ? 'PROSPEL SI!' : 'Pod limitom 50 %'}
              </div>
              <p className="text-xs sm:text-sm mt-0.5">
                Prezri si vzorové riešenia, kontrolný zoznam grafov na papier aj oranžové upozornenia na chyby v obíhajúcich PDF!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => resetAll(activeId)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Skúsiť {variant.title} znova
          </button>
        </div>
      )}

      {/* Q1 & Q2: ANO / NE */}
      <div className="space-y-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">
          Otázky 1–2 · ANO / NE (2× 2 body)
        </h3>
        {variant.ynQuestions.map((q) => {
          const key = `yn-${q.number}`
          const val = ynAnswers[key]
          const isRight = submitted && val === q.correct
          return (
            <div
              key={key}
              className={`rounded-2xl border p-4 space-y-3 ${
                submitted
                  ? isRight
                    ? 'bg-emerald-50/60 border-emerald-300'
                    : 'bg-rose-50/50 border-rose-300'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">
                  {q.number}) {q.statement}
                </p>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0">
                  {q.points} b.
                </span>
              </div>

              <div className="flex gap-2.5">
                {(['ANO', 'NE'] as const).map((opt) => {
                  const picked = val === opt
                  let cls = 'bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800'
                  if (!submitted && picked) cls = 'bg-indigo-600 border-indigo-600 text-white'
                  else if (submitted) {
                    if (opt === q.correct) cls = 'bg-emerald-600 border-emerald-600 text-white'
                    else if (picked) cls = 'bg-rose-600 border-rose-600 text-white'
                    else cls = 'bg-white border-slate-200 text-slate-400'
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setYnAnswers((p) => ({ ...p, [key]: opt }))}
                      className={`px-5 py-2 rounded-xl border text-xs font-extrabold ${cls}`}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <div className="space-y-1.5 pt-2 border-t border-black/10 text-xs sm:text-sm">
                  <p className="text-slate-800">
                    <strong>Vysvetlenie:</strong> {q.explanation}
                  </p>
                  {q.pdfWarning && (
                    <div className="flex items-start gap-1.5 text-amber-900 bg-amber-100/80 border border-amber-300 rounded-lg px-3 py-1.5 text-xs font-semibold">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>{q.pdfWarning}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Q3 & Q4: Multiple Choice a-e */}
      <div className="space-y-3">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">
          Otázky 3–4 · Výber jednej správnej odpovede (2× 3 body)
        </h3>
        {variant.mcQuestions.map((q) => {
          const key = `mc-${q.number}`
          const val = mcAnswers[key]
          const isRight = submitted && val === q.correctIndex
          return (
            <div
              key={key}
              className={`rounded-2xl border p-4 space-y-3 ${
                submitted
                  ? isRight
                    ? 'bg-emerald-50/60 border-emerald-300'
                    : 'bg-rose-50/50 border-rose-300'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-slate-900">
                  {q.number}) {q.question}
                </p>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 shrink-0">
                  {q.points} b.
                </span>
              </div>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const picked = val === idx
                  let cls = 'bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800'
                  if (!submitted && picked) cls = 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-1 ring-indigo-300'
                  else if (submitted) {
                    if (idx === q.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold'
                    else if (picked) cls = 'bg-rose-100 border-rose-500 text-rose-950'
                    else cls = 'bg-white/60 border-slate-200 text-slate-400'
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setMcAnswers((p) => ({ ...p, [key]: idx }))}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2 opacity-65">
                        {String.fromCharCode(97 + idx)})
                      </span>
                      {opt}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <div className="space-y-1.5 pt-2 border-t border-black/10 text-xs sm:text-sm">
                  <p className="text-slate-800">
                    <strong>Vysvetlenie:</strong> {q.explanation}
                  </p>
                  {q.pdfWarning && (
                    <div className="flex items-start gap-1.5 text-amber-900 bg-amber-100/80 border border-amber-300 rounded-lg px-3 py-1.5 text-xs font-semibold">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>{q.pdfWarning}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Q5 - Q8: Analytical Impact Tables + Graph Checklists */}
      <div className="space-y-4">
        <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">
          Otázky 5–8 · Grafické modely & Dopadové tabuľky (40 bodov)
        </h3>
        {variant.analyticalTasks.map((t) => (
          <div key={t.number} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wide text-indigo-700">
                  Úloha {t.number} · {t.topic}
                </span>
                <p className="text-sm font-bold text-slate-900 mt-1 leading-snug">{t.scenario}</p>
              </div>
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 shrink-0">
                {t.points} b.
              </span>
            </div>

            {t.theoryQuestion && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="text-xs font-bold text-slate-800">{t.theoryQuestion.prompt}</div>
                <div className="space-y-1.5">
                  {t.theoryQuestion.options.map((opt, idx) => {
                    const key = `th-${t.number}`
                    const picked = theoryAnswers[key] === idx
                    let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800'
                    if (!submitted && picked) cls = 'bg-indigo-600 border-indigo-600 text-white'
                    else if (submitted) {
                      if (idx === t.theoryQuestion!.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-semibold'
                      else if (picked) cls = 'bg-rose-100 border-rose-500 text-rose-950'
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setTheoryAnswers((p) => ({ ...p, [key]: idx }))}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium ${cls}`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Impact Matrix */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-700">{t.matrixTitle}</div>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {t.matrixRows.map((row) => {
                  const key = `mx-${t.number}-${row.id}`
                  const picked = matrixAnswers[key]
                  const ok = submitted && picked === row.correct
                  const choices: MatrixOption[] =
                    row.kind === 'direction' ? ['up', 'down', 'same'] : ['yes', 'no']
                  return (
                    <div
                      key={row.id}
                      className={`p-3 flex flex-wrap items-center justify-between gap-2 ${
                        submitted ? (ok ? 'bg-emerald-50/70' : 'bg-rose-50/60') : 'bg-white'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-2">
                        {submitted &&
                          (ok ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          ))}
                        <span>{row.variable}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {choices.map((ch) => {
                          const isSel = picked === ch
                          let cls = 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                          if (!submitted && isSel) cls = 'bg-indigo-600 text-white border-indigo-600'
                          else if (submitted) {
                            if (ch === row.correct) cls = 'bg-emerald-600 text-white border-emerald-600'
                            else if (isSel) cls = 'bg-rose-600 text-white border-rose-600'
                            else cls = 'bg-white text-slate-400 border-slate-200'
                          }
                          return (
                            <button
                              key={ch}
                              type="button"
                              disabled={submitted}
                              onClick={() => setMatrixAnswers((p) => ({ ...p, [key]: ch }))}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${cls}`}
                            >
                              {optionLabel(ch)}
                            </button>
                          )
                        })}
                      </div>
                      {submitted && row.note && (
                        <div className="w-full text-[11px] text-slate-600 pl-6">{row.note}</div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Revealed Checklist & Solution */}
            {submitted && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3.5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-900">
                    <PencilLine className="w-3.5 h-3.5" />
                    Čo musíš zakresliť do grafu na skúškovom papieri:
                  </div>
                  <ul className="list-disc pl-5 text-xs text-indigo-950 space-y-1">
                    {t.graphChecklist.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong>Zhrnutie riešenia:</strong> {t.summaryExplanation}
                </p>

                {t.pdfWarning && (
                  <div className="flex items-start gap-1.5 text-amber-900 bg-amber-100/80 border border-amber-300 rounded-lg px-3 py-2 text-xs font-semibold">
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>{t.pdfWarning}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted && (
        <div className="sticky bottom-4 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-300/60"
          >
            <FileCheck2 className="w-5 h-5" />
            Odovzdať a vyhodnotiť {variant.title} (max 50 b.)
          </button>
        </div>
      )}
    </div>
  )
}
