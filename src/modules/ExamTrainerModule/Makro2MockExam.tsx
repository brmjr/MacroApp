import React, { useState, useEffect } from 'react'
import { Clock, CheckCircle2, XCircle, RotateCcw, Award, FileCheck2 } from 'lucide-react'
import { MAKRO2_SAMPLE_EXAM, SampleExamItem } from '../../data/makro2SampleExam'
import { formatSk } from '../../components/charts/chartUtils'

interface Makro2MockExamProps {
  bestScore: number
  onSaveScore: (scorePart2: number) => void
}

export const Makro2MockExam: React.FC<Makro2MockExamProps> = ({ bestScore, onSaveScore }) => {
  const [answers, setAnswers] = useState<Record<string, string | number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [timerOn, setTimerOn] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(45 * 60)

  useEffect(() => {
    if (!timerOn || submitted) return
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [timerOn, submitted])

  const isCorrect = (item: SampleExamItem): boolean => {
    const val = answers[item.id]
    if (val === undefined || val === '') return false
    if (item.kind === 'choice') return Number(val) === item.correctIndex
    if (item.kind === 'tf') return val === item.correctTf
    if (item.kind === 'number') {
      const parsed = parseFloat(String(val).replace(',', '.').replace('%', '').trim())
      if (Number.isNaN(parsed)) return false
      return Math.abs(parsed - (item.correctNumber ?? 0)) <= (item.tolerance ?? 0.1)
    }
    return false
  }

  const part1Items = MAKRO2_SAMPLE_EXAM.filter((i) => i.part === 'part1')
  const part2Items = MAKRO2_SAMPLE_EXAM.filter((i) => i.part !== 'part1')

  const scorePart1 = part1Items.reduce((acc, it) => acc + (isCorrect(it) ? it.points : 0), 0)
  const maxPart1 = part1Items.reduce((acc, it) => acc + it.points, 0)
  const scorePart2 = part2Items.reduce((acc, it) => acc + (isCorrect(it) ? it.points : 0), 0)
  const maxPart2 = part2Items.reduce((acc, it) => acc + it.points, 0)
  const passed = scorePart2 >= 15

  const handleSubmit = () => {
    setSubmitted(true)
    setTimerOn(false)
    onSaveScore(scorePart2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReset = () => {
    setAnswers({})
    setSubmitted(false)
    setSecondsLeft(45 * 60)
    setTimerOn(false)
  }

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60

  const renderSection = (title: string, subtitle: string, items: SampleExamItem[]) => (
    <div className="space-y-3">
      <div className="border-b border-slate-200 pb-2">
        <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </div>

      {items.map((item) => {
        const right = submitted && isCorrect(item)
        const wrong = submitted && !right
        return (
          <div
            key={item.id}
            className={`rounded-2xl border p-4 space-y-3 transition-colors ${
              submitted
                ? right
                  ? 'bg-emerald-50/60 border-emerald-300'
                  : 'bg-rose-50/50 border-rose-300'
                : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-bold text-slate-900 leading-snug">{item.prompt}</p>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 shrink-0">
                {formatSk(item.points, item.points % 1 === 0 ? 0 : 1)} b.
              </span>
            </div>

            {item.kind === 'choice' && item.options && (
              <div className="space-y-2">
                {item.options.map((opt, idx) => {
                  const picked = answers[item.id] === idx
                  const isCorrectOpt = idx === item.correctIndex
                  let cls = 'bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800'
                  if (!submitted && picked) {
                    cls = 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-1 ring-indigo-300'
                  } else if (submitted) {
                    if (isCorrectOpt) cls = 'bg-emerald-100 border-emerald-500 text-emerald-950'
                    else if (picked) cls = 'bg-rose-100 border-rose-500 text-rose-950'
                    else cls = 'bg-white/60 border-slate-200 text-slate-400'
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-all ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2 opacity-65">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  )
                })}
              </div>
            )}

            {item.kind === 'number' && (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  disabled={submitted}
                  value={answers[item.id] ?? ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                  placeholder="Zadaj výsledok (napr. 6,25)"
                  className="w-48 px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                />
                {item.unit && <span className="text-sm font-mono font-bold text-slate-600">{item.unit}</span>}
              </div>
            )}

            {item.kind === 'tf' && (
              <div className="flex gap-2.5">
                {(['P', 'N'] as const).map((choice) => {
                  const picked = answers[item.id] === choice
                  const isCorrectOpt = choice === item.correctTf
                  let cls = 'bg-slate-50 border-slate-200 hover:border-indigo-400 text-slate-800'
                  if (!submitted && picked) cls = 'bg-indigo-600 border-indigo-600 text-white'
                  else if (submitted) {
                    if (isCorrectOpt) cls = 'bg-emerald-600 border-emerald-600 text-white'
                    else if (picked) cls = 'bg-rose-600 border-rose-600 text-white'
                    else cls = 'bg-white border-slate-200 text-slate-400'
                  }
                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: choice }))}
                      className={`px-5 py-2 rounded-xl border text-xs sm:text-sm font-extrabold transition-all ${cls}`}
                    >
                      {choice === 'P' ? 'P — Pravda' : 'N — Nepravda'}
                    </button>
                  )
                })}
              </div>
            )}

            {submitted && (
              <div className="pt-2 border-t border-black/10 text-xs sm:text-sm flex items-start gap-2">
                {right ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <p className={wrong ? 'text-rose-950' : 'text-emerald-950'}>
                  <strong>Vzorové riešenie:</strong> {item.modelAnswer}
                </p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            Ukážková skúška z Makroekonómie 2 (ostrý formát)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Presná štruktúra z <code>ukázková zkouška.pdf</code>: Časť 1 (5 b.) + Časť 2 (30 b., minimum na prejdenie 15 b.).
            {bestScore > 0 && ` Tvoj rekord: ${formatSk(bestScore, 1)} / 30 b.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={submitted}
            onClick={() => setTimerOn((t) => !t)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border ${
              timerOn
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span className="font-mono">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
            <span>{timerOn ? 'Beží' : 'Spustiť časovač'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Result Banner */}
      {submitted && (
        <div
          className={`rounded-2xl border-2 p-5 flex flex-wrap items-center justify-between gap-4 ${
            passed
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
              : 'bg-rose-50 border-rose-400 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl ${passed ? 'bg-emerald-200 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="text-lg font-extrabold">
                {passed ? 'PROSPEL SI! Skúška splnená' : 'Zatiaľ pod limitom (min. 15 / 30 b.)'}
              </div>
              <p className="text-sm mt-0.5">
                Časť 1 (Makro 1): <strong>{scorePart1} / {maxPart1} b.</strong> &nbsp;|&nbsp;
                Časť 2 (Makro 2): <strong>{formatSk(scorePart2, 1)} / {maxPart2} b.</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Skúsiť skúšku znova
          </button>
        </div>
      )}

      {/* Sections */}
      {renderSection(
        'Prvá časť — Základné znalosti z Makroekonómie 1 (5 bodov)',
        'Každá správna odpoveď za 1 bod.',
        part1Items
      )}

      {renderSection(
        'Druhá časť A — Doplňte a vypočítajte (11 bodov)',
        'Otázky #1 až #10 priamo z ukážkovej skúšky.',
        MAKRO2_SAMPLE_EXAM.filter((i) => i.part === 'fill')
      )}

      {renderSection(
        'Druhá časť B — Pravda (P) alebo Nepravda (N) (5 bodov)',
        'Pozor na Marshall-Lernerovu podmienku (#12) a definíciu peňažných zostatkov (#14)!',
        MAKRO2_SAMPLE_EXAM.filter((i) => i.part === 'tf')
      )}

      {renderSection(
        'Druhá časť C — Grafické a analytické úlohy #16–#19 (14 bodov)',
        'IS–LM v otvorenej ekonomike, Zapožičateľné fondy + NX, Transmisný mechanizmus a Solowov model.',
        MAKRO2_SAMPLE_EXAM.filter((i) => i.part === 'graph')
      )}

      {!submitted && (
        <div className="sticky bottom-4 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-300/60"
          >
            <FileCheck2 className="w-5 h-5" />
            Odovzdať a vyhodnotiť skúšku ({Object.keys(answers).length}/{MAKRO2_SAMPLE_EXAM.length} zodpovedaných)
          </button>
        </div>
      )}
    </div>
  )
}
