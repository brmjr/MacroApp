import React, { useState } from 'react'
import { RefreshCw, CheckCircle2, XCircle, Calculator, Eye } from 'lucide-react'
import { formatSk } from '../../components/charts/chartUtils'

type DrillCategory =
  | 'natural-u'
  | 'real-fx'
  | 'money-mult'
  | 'fiscal-mult'
  | 'tax-mult'
  | 'is-point'
  | 'lm-point'
  | 'fisher'
  | 'solow-y'
  | 'bop-errors'

interface DrillProblem {
  category: DrillCategory
  title: string
  formula: string
  prompt: string
  answer: number
  tolerance: number
  unit: string
  solution: string
}

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateProblem(cat: DrillCategory): DrillProblem {
  switch (cat) {
    case 'natural-u': {
      const s = randChoice([1, 2, 2.5, 3, 4])
      const f = randChoice([20, 25, 30, 35, 40, 46])
      const ans = (s / (s + f)) * 100
      return {
        category: cat,
        title: 'Prirodzená miera nezamestnanosti (u*)',
        formula: 'u* = s / (s + f)',
        prompt: `Miera straty práce je s = ${formatSk(s, 1)} % a miera nájdenia práce je f = ${f} %. Vypočítaj prirodzenú mieru nezamestnanosti u* v percentách (zaokrúhli na 2 des. miesta).`,
        answer: Number(ans.toFixed(2)),
        tolerance: 0.08,
        unit: '%',
        solution: `u* = ${formatSk(s, 1)} / (${formatSk(s, 1)} + ${f}) = ${formatSk(s, 1)} / ${formatSk(s + f, 1)} = ${formatSk(ans, 2)} %`,
      }
    }
    case 'real-fx': {
      const e = randChoice([22, 24, 25.5, 26.8, 27.5, 19])
      const ratio = randChoice([20, 22, 25, 15])
      const ans = e / ratio
      return {
        category: cat,
        title: 'Reálny menový kurz (ER)',
        formula: 'ER = E × (P_f / P_d)',
        prompt: `Cenová hladina v domácej ekonomike je ${ratio}× vyššia než v zahraničí (P_d/P_f = ${ratio}). Nominálny kurz je E = ${formatSk(e, 1)} CZK/EUR. Aký je reálny menový kurz ER?`,
        answer: Number(ans.toFixed(3)),
        tolerance: 0.02,
        unit: '',
        solution: `ER = ${formatSk(e, 1)} / ${ratio} = ${formatSk(ans, 3)} (${ans > 1 ? 'ER > 1 → podhodnotená mena' : 'ER < 1 → nadhodnotená mena'}).`,
      }
    }
    case 'money-mult': {
      const cr = randChoice([0.2, 0.25, 0.3, 0.4, 0.5])
      const rr = randChoice([0.02, 0.05, 0.1, 0.125])
      const dMb = randChoice([10, 15, 20, 30])
      const mm = (cr + 1) / (cr + rr)
      const ans = dMb * mm
      return {
        category: cat,
        title: 'Peňažný multiplikátor & Prírastok ΔM',
        formula: 'mm = (cr + 1) / (cr + rr); ΔM = mm × ΔMB',
        prompt: `Podiel obeživa na vkladoch je cr = ${formatSk(cr, 2)}, povinná miera rezerv je rr = ${formatSk(rr, 3)} (PMR = ${formatSk(rr * 100, 1)} %). Centrálna banka nakúpi dlhopisy za ΔMB = ${dMb} mld. Kč. O koľko mld. Kč vzrastie peňažná zásoba ΔM?`,
        answer: Number(ans.toFixed(2)),
        tolerance: 0.3,
        unit: 'mld. Kč',
        solution: `mm = (${formatSk(cr, 2)} + 1) / (${formatSk(cr, 2)} + ${formatSk(rr, 3)}) = ${formatSk(mm, 3)} → ΔM = ${dMb} × ${formatSk(mm, 3)} = ${formatSk(ans, 2)} mld. Kč.`,
      }
    }
    case 'fiscal-mult': {
      const c = randChoice([0.5, 0.6, 0.7, 0.75, 0.8])
      const tPct = randChoice([10, 15, 20, 25])
      const dG = randChoice([10, 20, 25, 40])
      const alpha = 1 / (1 - c * (1 - tPct / 100))
      const ans = alpha * dG
      return {
        category: cat,
        title: 'Výdajový multiplikátor (3-sektorová ek.)',
        formula: 'α = 1 / [1 − c·(1 − t)]; ΔY = α × ΔG',
        prompt: `Medzný sklon k spotrebe je c = ${formatSk(c, 2)} a sadzba dôchodkovej dane je t = ${tPct} %. Vláda zvýši výdavky o ΔG = ${dG} mld. Kč. Aký je multiplikačný prírastok rovnovážneho produktu ΔY (bez efektu vytláčania)?`,
        answer: Number(ans.toFixed(2)),
        tolerance: 0.35,
        unit: 'mld. Kč',
        solution: `α = 1 / [1 − ${formatSk(c, 2)}·(1 − ${formatSk(tPct / 100, 2)})] = ${formatSk(alpha, 3)} → ΔY = ${formatSk(alpha, 3)} × ${dG} = ${formatSk(ans, 2)} mld. Kč.`,
      }
    }
    case 'tax-mult': {
      const c = randChoice([0.5, 0.6, 0.7, 0.8])
      const tPct = randChoice([10, 15, 20, 25])
      const dTr = randChoice([15, 20, 30, 50])
      const isTax = randChoice([true, false])
      const mult = c / (1 - c * (1 - tPct / 100))
      const ans = (isTax ? -1 : 1) * mult * dTr
      return {
        category: cat,
        title: isTax ? 'Daňový multiplikátor (ΔT_A)' : 'Transferový multiplikátor (ΔTR)',
        formula: isTax ? 'α_T = −c / [1 − c·(1 − t)]' : 'α_TR = +c / [1 − c·(1 − t)]',
        prompt: isTax
          ? `Medzný sklon k spotrebe je c = ${formatSk(c, 2)} a sadzba dane t = ${tPct} %. Vláda ZVÝŠI autonómne dane o ΔT_A = ${dTr} mld. Kč. O koľko mld. Kč sa zmení rovnovážny produkt ΔY? (Zadaj vrátane znamienka mínus!)`
          : `Medzný sklon k spotrebe je c = ${formatSk(c, 2)} a sadzba dane t = ${tPct} %. Vláda ZVÝŠI transferové platby o ΔTR = ${dTr} mld. Kč. O koľko mld. Kč vzrastie rovnovážny produkt ΔY?`,
        answer: Number(ans.toFixed(2)),
        tolerance: 0.35,
        unit: 'mld. Kč',
        solution: `Multiplikátor = ${isTax ? '−' : '+'}${formatSk(c, 2)} / [1 − ${formatSk(c, 2)}·(1 − ${formatSk(tPct / 100, 2)})] = ${isTax ? '−' : '+'}${formatSk(mult, 3)} → ΔY = ${formatSk(ans, 2)} mld. Kč.`,
      }
    }
    case 'is-point': {
      const a0 = randChoice([1400, 1800, 2000, 2335])
      const b = randChoice([80, 100, 120])
      const c = randChoice([0.5, 0.6, 0.7])
      const tPct = randChoice([15, 20])
      const r = randChoice([2, 3, 4])
      const aR = a0 - b * r
      const alpha = 1 / (1 - c * (1 - tPct / 100))
      const ans = alpha * aR
      return {
        category: cat,
        title: 'Konštrukcia bodu krivky IS (Cv. 4.1 & 5.2)',
        formula: 'A(r) = A₀ − b·r;  Y* = α · A(r)',
        prompt: `Autonómne výdavky pri r = 0 % sú A₀ = ${a0} mld., celková úroková citlivosť b = ${b}, c = ${formatSk(c, 1)}, daňová sadzba t = ${tPct} %. Vypočítaj rovnovážny produkt Y* na krivke IS pri úrokovej sadzbe r = ${r} %.`,
        answer: Number(ans.toFixed(1)),
        tolerance: 5,
        unit: 'mld.',
        solution: `A(${r}%) = ${a0} − ${b}·${r} = ${aR} mld.; α = 1/[1 − ${formatSk(c, 1)}·(1 − ${formatSk(tPct / 100, 2)})] = ${formatSk(alpha, 3)} → Y* = ${formatSk(alpha, 3)} × ${aR} = ${formatSk(ans, 1)} mld.`,
      }
    }
    case 'fisher': {
      const iRate = randChoice([3.5, 5.0, 6.5, 7.2, 8.5, 4.0])
      const pi = randChoice([1.5, 2.0, 2.5, 3.0, 4.5, 6.0])
      const ans = iRate - pi
      return {
        category: cat,
        title: 'Fisherova rovnica (Reálna úroková miera r)',
        formula: 'r = i − π',
        prompt: `Nominálna úroková sadzba na trhu je i = ${formatSk(iRate, 1)} % a očakávaná miera inflácie je π = ${formatSk(pi, 1)} %. Aká je reálna úroková miera r?`,
        answer: Number(ans.toFixed(2)),
        tolerance: 0.05,
        unit: '%',
        solution: `r = i − π = ${formatSk(iRate, 1)} % − ${formatSk(pi, 1)} % = ${formatSk(ans, 1)} %.`,
      }
    }
    case 'lm-point': {
      const mp = randChoice([1500, 2000, 3000, 350])
      const k = randChoice([0.5, 0.8, 1.0])
      const h = randChoice([50, 100, 120])
      const r = randChoice([2, 3, 4, 5])
      const ans = (mp + h * r) / k
      return {
        category: cat,
        title: 'Konštrukcia bodu krivky LM',
        formula: 'M/P = k·Y − h·r  ⇒  Y = (M/P + h·r) / k',
        prompt: `Reálna peňažná zásoba je M/P = ${mp} mld., citlivosť na dôchodok k = ${formatSk(k, 1)} a na úrok h = ${h}. Vypočítaj rovnovážny produkt Y na krivke LM pri úrokovej sadzbe r = ${r} %.`,
        answer: Number(ans.toFixed(2)),
        tolerance: 0.5,
        unit: 'mld.',
        solution: `${mp} = ${formatSk(k, 1)}·Y − ${h}·${r}  ⇒  Y = (${mp} + ${h * r}) / ${formatSk(k, 1)} = ${formatSk(ans, 2)} mld.`,
      }
    }
    case 'solow-y': {
      const sPct = randChoice([15, 20, 25, 30])
      const dPct = randChoice([4, 5, 6, 8])
      const nPct = randChoice([0.1, 0.5, 1.0, 2.0])
      const kStar = randChoice([8, 9, 10, 12, 15])
      const ans = (((dPct + nPct) / 100) * kStar) / (sPct / 100)
      return {
        category: cat,
        title: 'Solowov model — Produkt v stálom stave (Y*/L)',
        formula: '(d + n) · (K*/L) = s · (Y*/L)',
        prompt: `Miera úspor je s = ${sPct} %, opotrebovanie d = ${dPct} %, rast populácie n = ${formatSk(nPct, 1)} % (bez technol. pokroku). Kapitál na pracovníka v stálom stave je K*/L = ${kStar}. Vypočítaj produkt na pracovníka Y*/L.`,
        answer: Number(ans.toFixed(3)),
        tolerance: 0.03,
        unit: 'jednotiek',
        solution: `(${formatSk(dPct / 100, 3)} + ${formatSk(nPct / 100, 3)}) × ${kStar} = ${formatSk(sPct / 100, 2)} × (Y*/L)  ⇒  Y*/L = ${formatSk(ans, 3)}.`,
      }
    }
    case 'bop-errors': {
      const buku = randChoice([-200, -63, -10, 43, 45, 68, 120])
      const fu = randChoice([-200, -45, 0, 50, 65, 100])
      const ans = fu - buku
      return {
        category: cat,
        title: 'Platební bilance — Čisté chyby a opomenutí',
        formula: 'Chyby a opomenutí = FU − (BU + KU)',
        prompt: `Saldo běžného + kapitálového účtu je ${buku} mld. a saldo finančního účtu je ${fu} mld. Aké je saldo účtu Čisté chyby a opomenutí (aby celkové saldo PB bolo 0)?`,
        answer: ans,
        tolerance: 0.1,
        unit: 'mld.',
        solution: `Chyby a opomenutí = FU − (BU + KU) = ${fu} − (${buku}) = ${ans} mld. (${ans === 0 ? 'Vonkajšia rovnováha!' : 'Štát nie je vo vonkajšej rovnováhe.'})`,
      }
    }
  }
}

const CATEGORIES: Array<{ id: DrillCategory; label: string }> = [
  { id: 'natural-u', label: 'Prirodzená nezam. (u*)' },
  { id: 'real-fx', label: 'Reálny kurz (ER)' },
  { id: 'money-mult', label: 'Peňažný mult. (ΔM)' },
  { id: 'fiscal-mult', label: 'Výdajový mult. (α_G)' },
  { id: 'tax-mult', label: 'Daňový / Transf. mult.' },
  { id: 'is-point', label: 'Bod krivky IS' },
  { id: 'lm-point', label: 'Bod krivky LM' },
  { id: 'fisher', label: 'Fisherova rovnica (r)' },
  { id: 'solow-y', label: 'Solow (Y*/L)' },
  { id: 'bop-errors', label: 'Platební bilance' },
]

interface CalculationDrillProps {
  solvedTotal: number
  onSolved: () => void
}

export const CalculationDrill: React.FC<CalculationDrillProps> = ({ solvedTotal, onSolved }) => {
  const [cat, setCat] = useState<DrillCategory>('natural-u')
  const [problem, setProblem] = useState<DrillProblem>(() => generateProblem('natural-u'))
  const [input, setInput] = useState('')
  const [status, setStatus] = useState<'idle' | 'ok' | 'wrong'>('idle')
  const [reveal, setReveal] = useState(false)

  const pickCategory = (nextCat: DrillCategory) => {
    setCat(nextCat)
    setProblem(generateProblem(nextCat))
    setInput('')
    setStatus('idle')
    setReveal(false)
  }

  const regenerate = () => {
    setProblem(generateProblem(cat))
    setInput('')
    setStatus('idle')
    setReveal(false)
  }

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault()
    const val = parseFloat(input.replace(',', '.').replace('%', '').trim())
    if (Number.isNaN(val)) {
      setStatus('wrong')
      return
    }
    if (Math.abs(val - problem.answer) <= problem.tolerance) {
      if (status !== 'ok') onSolved()
      setStatus('ok')
      setReveal(true)
    } else {
      setStatus('wrong')
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => pickCategory(c.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
              cat === c.id
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-extrabold text-slate-900">{problem.title}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              Vyriešené: {solvedTotal}
            </span>
            <button
              type="button"
              onClick={regenerate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Nové čísla
            </button>
          </div>
        </div>

        <div className="text-xs font-mono px-3 py-2 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 w-fit">
          Vzorec: {problem.formula}
        </div>

        <p className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded-xl p-4">
          {problem.prompt}
        </p>

        <form onSubmit={handleCheck} className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tvoj výsledok..."
              className="w-48 px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {problem.unit && <span className="text-sm font-mono font-bold text-slate-600">{problem.unit}</span>}
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Skontrolovať
          </button>

          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
          >
            <Eye className="w-4 h-4" />
            {reveal ? 'Skryť postup' : 'Ukázať postup'}
          </button>
        </form>

        {status === 'ok' && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-start gap-2.5 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              Presne tak! Správny výsledok je{' '}
              <span className="font-mono font-extrabold">
                {formatSk(problem.answer, 2)} {problem.unit}
              </span>
              . Klikni na „Nové čísla“ pre ďalší príklad.
            </div>
          </div>
        )}

        {status === 'wrong' && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-950 flex items-start gap-2.5 text-sm font-semibold">
            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>Zatiaľ to nesedí — skontroluj dosadenie do vzorca (desatinné miesta píš s bodkou alebo čiarkou) alebo si zobraz postup.</div>
          </div>
        )}

        {reveal && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs sm:text-sm text-slate-800">
            <div className="font-sans font-bold text-slate-600 text-xs uppercase mb-1">Postup riešenia:</div>
            {problem.solution}
          </div>
        )}
      </div>
    </div>
  )
}
