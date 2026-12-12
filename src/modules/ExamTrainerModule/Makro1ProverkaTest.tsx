import React, { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight, AlertTriangle } from 'lucide-react'
import { MAKRO1_PROVERKA } from '../../data/makro1Proverka'

interface Makro1ProverkaTestProps {
  bestScore: number
  onSaveScore: (score: number) => void
  onRecordMistake: (uid: string) => void
}

export const Makro1ProverkaTest: React.FC<Makro1ProverkaTestProps> = ({
  bestScore,
  onSaveScore,
  onRecordMistake,
}) => {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = MAKRO1_PROVERKA[idx]

  const handlePick = (optIdx: number) => {
    if (picked !== null) return
    setPicked(optIdx)
    const isRight = optIdx === q.correctIndex
    const nextScore = isRight ? score + 1 : score
    if (isRight) setScore(nextScore)
    else onRecordMistake(`m1:${q.id}`)
    if (idx === MAKRO1_PROVERKA.length - 1) {
      onSaveScore(nextScore)
    }
  }

  const handleNext = () => {
    if (idx < MAKRO1_PROVERKA.length - 1) {
      setIdx((i) => i + 1)
      setPicked(null)
    } else {
      setDone(true)
    }
  }

  const restart = () => {
    setIdx(0)
    setPicked(null)
    setScore(0)
    setDone(false)
  }

  if (done) {
    const pct = Math.round((score / MAKRO1_PROVERKA.length) * 100)
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto">
          <Trophy className="w-9 h-9" />
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900">
          Prověrka Makroekonomie 1: {score} / {MAKRO1_PROVERKA.length} ({pct} %)
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          {pct >= 80
            ? 'Výborný základ z Makroekonómie 1! Chytáky typu „e) ani jedna z odpovědí není správná“ ťa nezaskočili.'
            : 'Zopakuj si otázky, kde bola správna možnosť e) — na vstupnej previerke z Makro 1 sú to najčastejšie pasce.'}
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700"
        >
          <RotateCcw className="w-4 h-4" />
          Spustiť previerku znova
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-4 py-2.5 text-xs text-amber-950 flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          Všetkých 20 reálnych otázok z „Prověrka znalostí z Makroekonomie 1“ (vrátane chytákov s možnosťou e).
        </span>
        {bestScore > 0 && (
          <span className="font-mono font-bold">Rekord: {bestScore}/20</span>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
              Otázka {q.id} / {MAKRO1_PROVERKA.length}
            </span>
            {q.isTrap && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800">
                Chyták!
              </span>
            )}
          </div>
          <span className="text-xs font-mono font-bold text-slate-600">Skóre: {score}</span>
        </div>

        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${((idx + (picked !== null ? 1 : 0)) / MAKRO1_PROVERKA.length) * 100}%` }}
          />
        </div>

        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
          {q.question}
        </h3>

        <div className="space-y-2.5">
          {q.options.map((opt, oIdx) => {
            const isPicked = picked === oIdx
            const isRight = oIdx === q.correctIndex
            let cls = 'bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/30 text-slate-800'
            if (picked !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-200'
              else if (isPicked) cls = 'bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-200'
              else cls = 'bg-slate-50 border-slate-200 text-slate-400'
            }
            return (
              <button
                key={oIdx}
                type="button"
                disabled={picked !== null}
                onClick={() => handlePick(oIdx)}
                className={`w-full text-left p-3.5 rounded-xl border-2 transition-all flex items-center justify-between gap-3 ${cls}`}
              >
                <span className="text-sm font-semibold">
                  <span className="font-mono opacity-60 mr-2">{String.fromCharCode(97 + oIdx)})</span>
                  {opt}
                </span>
                {picked !== null && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {picked !== null && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              </button>
            )
          })}
        </div>

        {picked !== null && (
          <div
            className={`rounded-xl p-4 border space-y-3 ${
              picked === q.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <div className="text-sm font-extrabold">
              {picked === q.correctIndex ? 'Správne!' : 'Pozor na vysvetlenie:'}
            </div>
            <p className="text-sm leading-relaxed">{q.explanation}</p>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
            >
              {idx < MAKRO1_PROVERKA.length - 1 ? 'Ďalšia otázka' : 'Vyhodnotiť previerku'}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
