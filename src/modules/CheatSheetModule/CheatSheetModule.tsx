import React from 'react'
import { Printer, AlertTriangle, Calculator, Globe, TrendingUp, BookOpen } from 'lucide-react'

export const CheatSheetModule: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto print:space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 print:hidden">
              Ťahák pred skúškou
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Rýchly prehľad vzorcov, matíc a chytákov (Makro 1 + 2)
            </h1>
          </div>
          <p className="text-sm text-slate-600 mt-1">
            Všetko najdôležitejšie z prednášok 1–5 a skúškových variant A, B, D, F, G na jednom mieste. Optimalizované pre tlač / uloženie do PDF.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs"
        >
          <Printer className="w-4 h-4" />
          Vytlačiť / Uložiť ako PDF
        </button>
      </div>

      {/* 1. ALL FORMULAS */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 break-inside-avoid">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-indigo-600" />
          <h2 className="text-base font-extrabold text-slate-900">1. Kľúčové vzorce na výpočty</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {[
            {
              title: 'Prirodzená miera nezamestnanosti (Skúška #1)',
              formula: 'u* = s / (s + f)',
              note: 's = miera straty práce, f = miera nájdenia práce. Príklad: 2 / (2 + 30) = 6,25 %.',
            },
            {
              title: 'Peňažný multiplikátor & báza (Skúška #5)',
              formula: 'mm = (cr + 1) / (cr + rr)   |   ΔM = mm · ΔMB',
              note: 'M = Cr + D, MB = Cr + R, cr = Cr/D, rr = R/D (PMR). Vyššie PMR znižuje mm!',
            },
            {
              title: 'Výdajový multiplikátor (2 / 3 / 4 sektory)',
              formula: 'α₂ = 1/(1−c)  |  α₃ = 1/[1−c(1−t)]  |  α₄ = 1/[1−c(1−t)+m]',
              note: 'Platí α₂ > α₃ > α₄. Daňový multiplikátor = −c·α₃, transferový = +c·α₃.',
            },
            {
              title: 'Rovnováha IS–LM (3-sektorová)',
              formula: 'IS: Y* = α·(C_A − c·T_A + c·TR + I + G)   |   LM: M/P = k·Y − h·r',
              note: 'C_A = C_AA − b(CA)·r, I = I_A − b(I)·r. Z LM: Y = (M/P + h·r) / k.',
            },
            {
              title: 'Reálny menový kurz & PPP (Prednáška 2)',
              formula: 'ER = E · (P_f / P_d)   |   E_PPP = P_d / P_f',
              note: 'ER > 1 → domáca mena podhodnotená (podporuje export); ER < 1 → nadhodnotená.',
            },
            {
              title: 'Marshall-Lernerova podmienka (Skúška #12)',
              formula: 'ε_X + ε_M > 1  ⇒  depreciácia zvyšuje NX',
              note: 'POZOR: musí byť OSTRE > 1! Pri 0,7 + 0,3 = 1,0 čistý export NERASTIE!',
            },
            {
              title: 'Fisherova rovnica (Varianta F #3)',
              formula: 'r = i − π   (resp. i = r + π)',
              note: 'Reálna úroková miera = nominálna úroková miera mínus miera inflácie.',
            },
            {
              title: 'Solowov stály stav vs. Endogénny rast',
              formula: 'Solow: s·(Y*/L) = (d + n + g)·(K*/L)   |   AK: Y = a·K',
              note: 'Solow: fyzický kapitál (klesajúce výnosy → stály stav). AK: znalostný kapitál → bez stáleho stavu.',
            },
            {
              title: 'Platební bilance (metodika ČNB / BPM6)',
              formula: 'Chyby a opomenutí = FU − (BU + KU)',
              note: 'Vonkajšia rovnováha: BU + KU = FU (Chyby = 0). PZI od ≥ 10 % hlasovacích práv.',
            },
            {
              title: 'HDP & Deflátor HDP',
              formula: 'HDP = C + I + G + (X − M)   |   Deflátor = (Nom. / Reál.) × 100',
              note: 'HDP = územný princíp (KDE); HNP = národný princíp (KTO). Transfery nepatria do G!',
            },
          ].map((f) => (
            <div key={f.title} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-900">{f.title}</div>
              <div className="font-mono font-bold text-indigo-700 text-[11px] sm:text-xs">{f.formula}</div>
              <div className="text-slate-600 leading-snug">{f.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. MUNDELL-FLEMING MATRIX (2x3) */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3 break-inside-avoid">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-violet-600" />
          <h2 className="text-base font-extrabold text-slate-900">
            2. Mundell–Flemingova matica účinnosti (Úloha 8 · 10 bodov!)
          </h2>
        </div>
        <p className="text-xs text-slate-500">
          Predpoklady: malá otvorená ekonomika, krátke obdobie (fixná cenová hladina P), dokonalá mobilita kapitálu (r = r*).
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200 text-slate-600">
                <th className="py-2 pr-3 font-bold">Politika</th>
                <th className="py-2 px-3 font-bold bg-indigo-50/70 text-indigo-900">Flexibilný (plávajúci) kurz</th>
                <th className="py-2 pl-3 font-bold bg-emerald-50/70 text-emerald-900">Fixný (pevný) kurz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2.5 pr-3 font-bold text-slate-900">Fiškálna expanzia (+G, −T)</td>
                <td className="py-2.5 px-3 bg-indigo-50/30">
                  <span className="font-bold text-rose-700">NEÚČINNÁ</span> · Y —, Apreciácia, NX ↓
                  <div className="text-[11px] text-slate-500">IS doprava → apreciácia vytlačí NX</div>
                </td>
                <td className="py-2.5 pl-3 bg-emerald-50/30">
                  <span className="font-bold text-emerald-700">ÚČINNÁ (Var A)</span> · Y ↑, kurz —, NX —
                  <div className="text-[11px] text-slate-500">IS doprava → CB nakupuje devízy (+M → LM doprava)</div>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-bold text-slate-900">Monetárna expanzia (+M)</td>
                <td className="py-2.5 px-3 bg-indigo-50/30">
                  <span className="font-bold text-emerald-700">ÚČINNÁ (Var B)</span> · Y ↑, Depreciácia, NX ↑
                  <div className="text-[11px] text-slate-500">LM doprava → odliv kap. → depreciácia → NX ↑</div>
                </td>
                <td className="py-2.5 pl-3 bg-emerald-50/30">
                  <span className="font-bold text-rose-700">NEÚČINNÁ (Var D)</span> · Y —, kurz —, NX —
                  <div className="text-[11px] text-slate-500">CB musí brániť kurz predajom devíz (LM späť)</div>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-bold text-slate-900">Monetárna reštrikcia (−M)</td>
                <td className="py-2.5 px-3 bg-indigo-50/30">
                  <span className="font-bold text-emerald-700">ÚČINNÁ (Var F / Sk. #16)</span> · Y ↓, Apreciácia, NX ↓
                  <div className="text-[11px] text-slate-500">LM doľava → príliv kap. → apreciácia → NX ↓</div>
                </td>
                <td className="py-2.5 pl-3 bg-emerald-50/30">
                  <span className="font-bold text-rose-700">NEÚČINNÁ</span> · Y —, kurz —, NX —
                  <div className="text-[11px] text-slate-500">CB musí dokupovať devízy (+M → LM späť)</div>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-bold text-slate-900">Protekcionizmus (cla, kvóty)</td>
                <td className="py-2.5 px-3 bg-indigo-50/30">
                  <span className="font-bold text-rose-700">NEÚČINNÁ</span> · Y —, Apreciácia, NX —
                  <div className="text-[11px] text-slate-500">Apreciácia zmaže obmedzenie dovozu</div>
                </td>
                <td className="py-2.5 pl-3 bg-emerald-50/30">
                  <span className="font-bold text-emerald-700">ÚČINNÁ (Var G)</span> · Y ↑, kurz —, NX ↑
                  <div className="text-[11px] text-slate-500">IS doprava → CB +M (LM doprava) → Y ↑ aj NX ↑</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. SOLOW + LOANABLE FUNDS MATRICES SIDE BY SIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3 break-inside-avoid">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h2 className="text-base font-extrabold text-slate-900">3. Solowov model (Úloha 6 · 10 b.)</h2>
          </div>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1.5 pr-2">Šok</th>
                <th className="py-1.5 px-2">k* a y*</th>
                <th className="py-1.5 px-2">Prechod. tempo</th>
                <th className="py-1.5 pl-2">Dlhod. tempo y*</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="py-2 pr-2 font-bold">Úspory s ↑ (Var A)</td>
                <td className="py-2 px-2 text-emerald-700 font-bold">Rastú ↑</td>
                <td className="py-2 px-2 text-emerald-700">Dočasne ↑</td>
                <td className="py-2 pl-2 text-slate-600">Nemení sa (= g)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Úspory s ↓ (Var G)</td>
                <td className="py-2 px-2 text-rose-700 font-bold">Klesajú ↓</td>
                <td className="py-2 px-2 text-rose-700">Dočasne ↓</td>
                <td className="py-2 pl-2 text-slate-600">Nemení sa (= g)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Populácia n ↑ (Var B)</td>
                <td className="py-2 px-2 text-rose-700 font-bold">Klesajú ↓</td>
                <td className="py-2 px-2 text-rose-700">Dočasne ↓</td>
                <td className="py-2 pl-2 text-indigo-700">Celkové HDP ↑ (n+g)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Opotrebovanie d ↑ (Var D, F)</td>
                <td className="py-2 px-2 text-rose-700 font-bold">Klesajú ↓</td>
                <td className="py-2 px-2 text-rose-700">Dočasne ↓</td>
                <td className="py-2 pl-2 text-slate-600">Nemení sa (= g)</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Tech. pokrok g ↑</td>
                <td className="py-2 px-2 text-emerald-700 font-bold">Rastú trvalo ↑</td>
                <td className="py-2 px-2 text-emerald-700">Trvalo ↑</td>
                <td className="py-2 pl-2 text-emerald-700 font-bold">Trvalo rastie ↑</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3 break-inside-avoid">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-extrabold text-slate-900">4. Zapožičateľné fondy (Úloha 5 · 8 b.)</h2>
          </div>
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-1.5 pr-2">Šok (malá otv. ek.)</th>
                <th className="py-1.5 px-2">r = r*</th>
                <th className="py-1.5 px-2">Odliv (S−I)</th>
                <th className="py-1.5 pl-2">NX</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              <tr>
                <td className="py-2 pr-2 font-bold">Domáca fišk. expanzia (Var A)</td>
                <td className="py-2 px-2 text-slate-600">—</td>
                <td className="py-2 px-2 text-rose-700 font-bold">Klesá ↓ (dovoz kap.)</td>
                <td className="py-2 pl-2 text-rose-700 font-bold">Klesá ↓</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Domáca fišk. reštrikcia (Var D, G)</td>
                <td className="py-2 px-2 text-slate-600">—</td>
                <td className="py-2 px-2 text-emerald-700 font-bold">Rastie ↑</td>
                <td className="py-2 pl-2 text-emerald-700 font-bold">Rastie ↑</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Zahraničná fišk. expanzia (Var B, F)</td>
                <td className="py-2 px-2 text-amber-700 font-bold">Rastie ↑</td>
                <td className="py-2 px-2 text-emerald-700 font-bold">Rastie ↑ (I↓)</td>
                <td className="py-2 pl-2 text-emerald-700 font-bold">Rastie ↑</td>
              </tr>
              <tr>
                <td className="py-2 pr-2 font-bold">Rast domácich investícií (+I)</td>
                <td className="py-2 px-2 text-slate-600">—</td>
                <td className="py-2 px-2 text-rose-700 font-bold">Klesá ↓ (dovoz kap.)</td>
                <td className="py-2 pl-2 text-rose-700 font-bold">Klesá ↓</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

      {/* 5. TOP EXAM TRAPS */}
      <section className="bg-amber-50/80 rounded-2xl border-2 border-amber-200 p-5 space-y-2.5 break-inside-avoid">
        <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
          <AlertTriangle className="w-5 h-5 text-amber-600" />
          <span>TOP 8 najčastejších skúškových chytákov (na ktorých študenti strácajú body)</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 list-disc pl-5 text-xs text-amber-950 leading-relaxed">
          <li><strong>25,05 → 24,98 CZK/EUR:</strong> číslo kleslo, ale koruna <strong>POSILNILA (apreciovala)</strong>!</li>
          <li><strong>Dezinflácia ≠ Deflácia:</strong> pri dezinflácii ceny STÁLE rastú, len pomalšie.</li>
          <li><strong>Peňažné zostatky = M1:</strong> nie iba bankovky a mince, ale aj <strong>vklady na bežných účtoch</strong>!</li>
          <li><strong>Efektívnostné mzdy:</strong> <strong>zvyšujú strnulosť</strong> miezd smerom nadol (nie pružnosť!).</li>
          <li><strong>Marshall-Lerner:</strong> 0,7 + 0,3 = 1,0 <strong>NESTAČÍ</strong> — musí byť ostro &gt; 1!</li>
          <li><strong>Prirodzená miera u*:</strong> v krátkodobej expanzii klesá cyklická, <strong>nie prirodzená</strong> u*!</li>
          <li><strong>Rast investícií (+I) v AS–AD:</strong> posúva v krátkom období <strong>AD doprava</strong> (P↑), nie SRAS!</li>
          <li><strong>Expanzia po odraze od dna:</strong> nevhodná kvôli časovým oneskoreniam (otázka #20 Prověrky M1 → e!).</li>
        </ul>
      </section>
    </div>
  )
}
