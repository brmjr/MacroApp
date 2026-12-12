import React, { useState } from 'react'
import { BookOpen, CheckCircle2, XCircle, RotateCcw, ArrowRight, FileSpreadsheet } from 'lucide-react'
import { KpiCard } from '../../components/layout/KpiCard'
import { ExplainerBox } from '../../components/layout/ExplainerBox'
import { SliderControl } from '../../components/layout/SliderControl'
import { formatSk } from '../../components/charts/chartUtils'

type BopTab = 'simulator' | 'exercise-table' | 'classifier'

type AccountBucket = 'bu-zbozi' | 'bu-prim' | 'bu-sek' | 'ku' | 'fu' | 'rezervy'

interface BopCard {
  id: string
  item: string
  answer: AccountBucket
  explanation: string
}

const BOP_CLASSIFIER_CARDS: BopCard[] = [
  {
    id: 'b1',
    item: 'Vývoz a dovoz hmotného tovaru (obchodná bilancia)',
    answer: 'bu-zbozi',
    explanation: 'Obchodná bilancia (bilancia zboží) je podúčtom Běžného účtu (výkonová bilance).',
  },
  {
    id: 'b2',
    item: 'Dividendy z investícií a mzdy (náhrady zamestnancom) zo/do zahraničia',
    answer: 'bu-prim',
    explanation: 'Výnosy z výrobných faktorov (práca a kapitál — mzdy, dividendy, úroky) patria na Běžný účet → Bilance prvotních (primárních) důchodů.',
  },
  {
    id: 'b3',
    item: 'Jednostranné bežné transfery medzi rezidentmi a nerezidentmi (napr. remitencie, príspevky)',
    answer: 'bu-sek',
    explanation: 'Bežné transfery bez protihodnoty patria na Běžný účet → Bilance druhotných (sekundárních) důchodů.',
  },
  {
    id: 'b4',
    item: 'Nákup emisných povoleniek, licencií, akvizície a kapitálové transfery (odpustenie dlhu)',
    answer: 'ku',
    explanation: 'Nevyrábané nefinančné aktíva, akvizície a kapitálové transfery sa účtujú na Kapitálovém účtu.',
  },
  {
    id: 'b5',
    item: 'Nákup akcií s viac než 10 % podielom na hlasovacích právach (PZI) alebo vládnych dlhopisov',
    answer: 'fu',
    explanation: 'Medzinárodný pohyb finančného kapitálu (PZI ≥ 10 %, portfoliové investice, deriváty, ostatné investice) sa zachytáva na Finančním účtu.',
  },
  {
    id: 'b6',
    item: 'Zmeny devízových rezerv vo vlastníctve a správe centrálnej banky (ČNB)',
    answer: 'rezervy',
    explanation: 'Zmeny devízových rezerv centrálnej banky sa účtujú na osobitnej položke Rezervní aktiva (súčasť Finančného účtu).',
  },
  {
    id: 'b7',
    item: 'Vláda vyplatí zahraničným investorom hodnotu splatných vládnych dlhopisov',
    answer: 'fu',
    explanation: 'Z cvičenia 2.9: Ide o portfoliový účet (Finanční účet) ako úbytok pasív (odliv kapitálu).',
  },
]

interface ExRow {
  buku: number
  fu: number
  correctErrors: number
  correctEquilibrium: boolean
  correctFx: 'apreciace' | 'depreciace' | 'neutral'
  note: string
}

// Exact 6 rows from Exercise 2, task 10!
const EXERCISE_2_10_ROWS: ExRow[] = [
  { buku: 45, fu: 50, correctErrors: 5, correctEquilibrium: false, correctFx: 'depreciace', note: 'Čistý vývozca kapitálu (FU > 0), nie je vo vonkajšej rovnováhe, prevláda odliv kapitálu → depreciace.' },
  { buku: -200, fu: -200, correctErrors: 0, correctEquilibrium: true, correctFx: 'neutral', note: 'Čistý dovozca kapitálu (FU < 0), BU+KU = FU → vonkajšia rovnováha (Chyby = 0), kurz stabilný!' },
  { buku: -10, fu: 0, correctErrors: 10, correctEquilibrium: false, correctFx: 'depreciace', note: 'Nie je ani čistým vývozcom ani dovozcom kapitálu (FU = 0), deficit BU+KU tlačí na depreciaci.' },
  { buku: 68, fu: 65, correctErrors: -3, correctEquilibrium: false, correctFx: 'apreciace', note: 'Čistý vývozca kapitálu, prebytok BU+KU prevyšuje FU → tlak na apreciaci.' },
  { buku: 43, fu: -45, correctErrors: -88, correctEquilibrium: false, correctFx: 'apreciace', note: 'Prebytok BU+KU aj príliv kapitálu (FU < 0) — veľmi nepravdepodobná situácia, silný tlak na apreciaci.' },
  { buku: -63, fu: 50, correctErrors: 113, correctEquilibrium: false, correctFx: 'depreciace', note: 'Deficit BU+KU aj odliv kapitálu (FU > 0) — veľmi nepravdepodobná situácia, silný tlak na depreciaci.' },
]

export const BalanceOfPaymentsModule: React.FC = () => {
  const [tab, setTab] = useState<BopTab>('simulator')

  // Interactive BoP builder (in mld. CZK)
  const [goods, setGoods] = useState(418)
  const [services, setServices] = useState(105)
  const [primaryInc, setPrimaryInc] = useState(-343)
  const [secondaryInc, setSecondaryInc] = useState(-39)
  const [capitalAcc, setCapitalAcc] = useState(140)
  const [financialAcc, setFinancialAcc] = useState(206)

  const currentAccount = goods + services + primaryInc + secondaryInc
  const buPlusKu = currentAccount + capitalAcc
  // Course convention (Lecture 2 & Ex 2): Errors & Omissions = FU - (BU + KU) so that (BU + KU) - FU + Errors = 0
  const errorsOmissions = financialAcc - buPlusKu
  const isExternalEq = Math.abs(errorsOmissions) <= 2

  const fxPressure =
    isExternalEq
      ? 'Neutrálny (vonkajšia rovnováha)'
      : buPlusKu > financialAcc
      ? 'Tlak na APRECIÁCIU domácej meny'
      : 'Tlak na DEPRECIÁCIU domácej meny'

  // Exercise 2.10 interactive checker
  const [rowIdx, setRowIdx] = useState(0)
  const [errInput, setErrInput] = useState('')
  const [eqPick, setEqPick] = useState<'yes' | 'no' | null>(null)
  const [fxPick, setFxPick] = useState<'apreciace' | 'depreciace' | 'neutral' | null>(null)
  const [rowFeedback, setRowFeedback] = useState<{ ok: boolean; msg: string } | null>(null)

  const activeRow = EXERCISE_2_10_ROWS[rowIdx]

  const checkRow = () => {
    const parsed = Number(errInput.replace(',', '.'))
    const errOk = !Number.isNaN(parsed) && Math.abs(parsed - activeRow.correctErrors) < 0.1
    const eqOk = (eqPick === 'yes') === activeRow.correctEquilibrium
    const fxOk = fxPick === activeRow.correctFx
    if (errOk && eqOk && fxOk) {
      setRowFeedback({ ok: true, msg: `Správne! ${activeRow.note}` })
    } else {
      setRowFeedback({
        ok: false,
        msg: `Skontroluj: Chyby a opomenutí = FU − (BU + KU) = ${activeRow.fu} − (${activeRow.buku}) = ${activeRow.correctErrors}. ${activeRow.note}`,
      })
    }
  }

  // Classifier game
  const [cIdx, setCIdx] = useState(0)
  const [cPick, setCPick] = useState<AccountBucket | null>(null)
  const [cScore, setCScore] = useState(0)
  const card = BOP_CLASSIFIER_CARDS[cIdx]

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-violet-100 text-violet-700">
            Makro 2 · Prednáška 2 & Cvičenie 2
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Platební bilance & Vonkajšia rovnováha
          </h1>
        </div>
        <p className="text-sm text-slate-600 mt-1">
          Zostavenie účtov platební bilance podľa metodiky ČNB, čisté chyby a opomenutia, vonkajšia rovnováha a triedenie transakcií.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/70 rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setTab('simulator')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'simulator' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          1. Simulátor účtov PB (ČR 2024)
        </button>
        <button
          type="button"
          onClick={() => setTab('exercise-table')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'exercise-table' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          2. Cvičenie 2.10 (Salda & Kurz)
        </button>
        <button
          type="button"
          onClick={() => setTab('classifier')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
            tab === 'classifier' ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          3. Triedička transakcií (7 kariet)
        </button>
      </div>

      {/* TAB 1: SIMULATOR */}
      {tab === 'simulator' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setGoods(418)
                setServices(105)
                setPrimaryInc(-343)
                setSecondaryInc(-39)
                setCapitalAcc(140)
                setFinancialAcc(206)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100"
            >
              Načítať dáta ČR 2024 (Cvičenie 2.1)
            </button>
            <button
              type="button"
              onClick={() => {
                setGoods(150)
                setServices(50)
                setPrimaryInc(-80)
                setSecondaryInc(-20)
                setCapitalAcc(50)
                setFinancialAcc(150)
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
            >
              Dokonalá vonkajšia rovnováha (BU+KU = FU)
            </button>
          </div>

          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
            <KpiCard
              label="1. Běžný účet (BU)"
              value={`${currentAccount >= 0 ? '+' : ''}${currentAccount} mld.`}
              tone={currentAccount >= 0 ? 'positive' : 'negative'}
              subtext={`Obchodná bilancia: ${goods >= 0 ? '+' : ''}${goods}`}
            />
            <KpiCard
              label="BU + Kapitálový účet"
              value={`${buPlusKu >= 0 ? '+' : ''}${buPlusKu} mld.`}
              tone="indigo"
              subtext={`KU = ${capitalAcc >= 0 ? '+' : ''}${capitalAcc} mld.`}
            />
            <KpiCard
              label="3. Finanční účet (FU)"
              value={`${financialAcc >= 0 ? '+' : ''}${financialAcc} mld.`}
              tone={financialAcc > 0 ? 'indigo' : financialAcc < 0 ? 'warning' : 'neutral'}
              subtext={financialAcc > 0 ? 'Čistý vývozca kapitálu' : financialAcc < 0 ? 'Čistý dovozca kapitálu' : 'Vyrovnaný'}
            />
            <KpiCard
              label="4. Chyby a opomenutí"
              value={`${errorsOmissions >= 0 ? '+' : ''}${errorsOmissions} mld.`}
              delta={isExternalEq ? 'Rovnováha' : 'Nerovnováha'}
              tone={isExternalEq ? 'positive' : 'warning'}
              subtext="FU − (BU + KU)"
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <div className="xl:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                Zložky platební bilance (v mld. CZK)
              </h3>
              <SliderControl label="Zboží (Obchodní bilance)" symbol="BU" value={goods} min={-400} max={500} step={5} unit=" mld." accentColor="blue" onChange={setGoods} />
              <SliderControl label="Služby" symbol="BU" value={services} min={-200} max={250} step={5} unit=" mld." accentColor="blue" onChange={setServices} />
              <SliderControl label="Prvotní důchody (mzdy, dividendy)" symbol="BU" value={primaryInc} min={-450} max={200} step={5} unit=" mld." accentColor="rose" onChange={setPrimaryInc} />
              <SliderControl label="Druhotní důchody (běžné transfery)" symbol="BU" value={secondaryInc} min={-150} max={150} step={5} unit=" mld." accentColor="amber" onChange={setSecondaryInc} />
              <SliderControl label="2. Kapitálový účet (povolenky, kap. transfery)" symbol="KU" value={capitalAcc} min={-150} max={250} step={5} unit=" mld." accentColor="violet" onChange={setCapitalAcc} />
              <SliderControl label="3. Finanční účet (PZI, portfolio, rezervy)" symbol="FU" value={financialAcc} min={-400} max={450} step={5} unit=" mld." accentColor="emerald" hint="V metodike ČNB/BPM6: kladné FU = čistý odliv/vývoz kapitálu, záporné FU = čistý príliv/dovoz kapitálu." onChange={setFinancialAcc} />
            </div>

            <div className="xl:col-span-5 space-y-4">
              <ExplainerBox
                title={fxPressure}
                variant={isExternalEq ? 'success' : 'warning'}
                badge={isExternalEq ? 'Vonkajšia rovnováha' : 'Nerovnováha'}
              >
                <p>
                  <strong>Podmienka vonkajšej rovnováhy:</strong> <code>BU + KU = FU</code> (vtedy je saldo <em>Čistých chyb a opomenutí</em> rovné 0).
                </p>
                <p>
                  Ak <code>BU + KU &gt; FU</code>, príliv devíz z obchodu a transferov prevyšuje odliv kapitálu → <strong>tlak na apreciáciu</strong>. Ak <code>BU + KU &lt; FU</code> → <strong>tlak na depreciáciu</strong>.
                </p>
              </ExplainerBox>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-slate-900">4 účty platební bilance (Otázka #8 na skúške!):</div>
                <ol className="list-decimal pl-5 space-y-1">
                  <li><strong>Běžný účet</strong> (zboží, služby, prvotní důchody, druhotné důchody)</li>
                  <li><strong>Kapitálový účet</strong> (nevyráběná nefinanční aktiva, kapitálové transfery)</li>
                  <li><strong>Finanční účet</strong> (PZI ≥ 10 %, portfoliové, deriváty, ostatní, rezervní aktiva ČNB)</li>
                  <li><strong>Čisté chyby a opomenutí</strong> (vyrovnávacia položka, celkové saldo PB = 0)</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXERCISE 2.10 INTERACTIVE TABLE */}
      {tab === 'exercise-table' && (
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap gap-2">
            {EXERCISE_2_10_ROWS.map((r, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setRowIdx(i)
                  setErrInput('')
                  setEqPick(null)
                  setFxPick(null)
                  setRowFeedback(null)
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  rowIdx === i ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Prípad {i + 1}: ({r.buku}; {r.fu})
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono">
              <div>
                <div className="text-xs font-sans font-semibold text-slate-500">Běžný + Kapitálový účet</div>
                <div className="text-2xl font-extrabold text-indigo-700">{activeRow.buku} mld.</div>
              </div>
              <div>
                <div className="text-xs font-sans font-semibold text-slate-500">Finanční účet (FU)</div>
                <div className="text-2xl font-extrabold text-emerald-700">{activeRow.fu} mld.</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  1. Vypočítaj saldo účtu „Čisté chyby a opomenutí“ = FU − (BU + KU):
                </label>
                <input
                  type="text"
                  value={errInput}
                  onChange={(e) => setErrInput(e.target.value)}
                  placeholder="napr. 5 alebo -3"
                  className="w-full sm:w-56 px-3.5 py-2 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-700 mb-1.5">2. Je štát vo vonkajšej rovnováhe?</div>
                <div className="flex gap-2">
                  {[
                    { id: 'yes', label: 'Áno (BU + KU = FU)' },
                    { id: 'no', label: 'Nie (nerovnováha)' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setEqPick(o.id as 'yes' | 'no')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                        eqPick === o.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-700 mb-1.5">3. Aký je výsledný tlak na domácu menu?</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'apreciace', label: 'Apreciace (posilní)' },
                    { id: 'depreciace', label: 'Depreciace (oslabí)' },
                    { id: 'neutral', label: 'Ani apreciace, ani depreciace' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setFxPick(o.id as 'apreciace' | 'depreciace' | 'neutral')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                        fxPick === o.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={checkRow}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Skontrolovať odpoveď
              </button>

              {rowFeedback && (
                <div className={`p-4 rounded-xl border text-sm font-medium ${rowFeedback.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'}`}>
                  {rowFeedback.msg}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CLASSIFIER GAME */}
      {tab === 'classifier' && (
        <div className="max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
              Transakcia {cIdx + 1} / {BOP_CLASSIFIER_CARDS.length}
            </span>
            <span className="text-xs font-mono font-bold text-slate-600">
              Skóre: {cScore}/{BOP_CLASSIFIER_CARDS.length}
            </span>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{card.item}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(
              [
                { id: 'bu-zbozi', label: 'Běžný účet — Zboží / služby' },
                { id: 'bu-prim', label: 'Běžný účet — Prvotní důchody' },
                { id: 'bu-sek', label: 'Běžný účet — Druhotné důchody' },
                { id: 'ku', label: 'Kapitálový účet' },
                { id: 'fu', label: 'Finanční účet (PZI / portfolio)' },
                { id: 'rezervy', label: 'Rezervní aktiva ČNB' },
              ] as const
            ).map((opt) => {
              const picked = cPick === opt.id
              const right = card.answer === opt.id
              let cls = 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800'
              if (cPick) {
                if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950'
                else if (picked) cls = 'bg-rose-50 border-rose-500 text-rose-950'
                else cls = 'bg-slate-50 border-slate-200 text-slate-400'
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={cPick !== null}
                  onClick={() => {
                    setCPick(opt.id)
                    if (opt.id === card.answer) setCScore((s) => s + 1)
                  }}
                  className={`p-3.5 rounded-xl border-2 text-left text-xs sm:text-sm font-bold flex items-center justify-between ${cls}`}
                >
                  <span>{opt.label}</span>
                  {cPick && right && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  {cPick && picked && !right && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              )
            })}
          </div>

          {cPick && (
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-3">
              <p className="text-sm text-indigo-950">{card.explanation}</p>
              <div className="flex gap-2">
                {cIdx < BOP_CLASSIFIER_CARDS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCIdx((i) => i + 1)
                      setCPick(null)
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Ďalšia transakcia <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setCIdx(0)
                      setCPick(null)
                      setCScore(0)
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Začať znova ({formatSk((cScore / BOP_CLASSIFIER_CARDS.length) * 100, 0)} %)
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
