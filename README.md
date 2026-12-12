# MakroSim v2 — Interaktívna Makroekonómia 1

> **Online verzia (GitHub Pages):** https://brmjr.github.io/MacroApp/

Interaktívna vzdelávacia webová aplikácia na pochopenie a precvičovanie základných makroekonomických modelov. Pokrýva všetkých **8 povinných skúškových okruhov** z predmetu **Makroekonómia 1** prostredníctvom živých SVG grafov, posuvníkov, scenárov a skúškového trenažéra.

---

## Pokryté skúškové okruhy a moduly

| Modul | Skúškové okruhy | Čo si precvičíš |
| :--- | :--- | :--- |
| **Model AS–AD** | 1. Model AS–AD<br>2. Fiškálna politika<br>3. Monetárna politika | Posuvníky pre $G, T, r$, výrobné náklady a produktivitu; rýchle scenáre (expanzia, reštrikcia, stagflácia, technologický pokrok); detekcia inflačnej/recesnej medzery; simulácia dlhodobého prispôsobenia (`SRAS → LRAS`). |
| **Model IS–LM** | 2. Fiškálna politika<br>3. Monetárna politika | Rovnováha trhu statkov (`IS`) a peňazí (`LM`); automatická detekcia a vizualizácia **efektu vytláčania (*crowding-out*)**; koordinovaný policy mix (`+G, +M`); dopad na súkromné investície $I$ a tlak na menový kurz. |
| **HDP Laboratórium** | 4. Meranie výkonnosti ekonomiky | Výdavková metóda $HDP = C + I + G + (X - M)$ so štruktúrou a obchodnou bilanciou; 2-produktová ekonomika pre **Nominálne vs. Reálne HDP a Deflátor HDP**; 10-kartičková mini-hra **HDP vs. HNP** (územný vs. národný princíp). |
| **Inflácia & Trh práce** | 5. Inflácia<br>6. Nezamestnanosť | SVG graf trhu práce ($D_L, S_L$) s posuvníkom **minimálnej mzdy** ($W_{min}$) a zvýraznením nedobrovoľnej nezamestnanosti; vážený spotrebný kôš **CPI** + porovnanie *inflácia vs. dezinflácia vs. deflácia*; **Phillipsova krivka** (`SRPC` + vertikálna `LRPC`). |
| **Hospodársky cyklus** | 7. Hospodársky cyklus | Animovaná krivka HDP okolo trendu potenciálneho produktu $Y^*$ v 4 fázach (**Expanzia → Vrchol → Recesia → Dno**), technická definícia recesie a odporúčaná proticyklická stabilizačná politika. |
| **Výmenné kurzy** | 8. Výmenné kurzy | Simulátor `CZK / EUR` s prepínačom režimu **Plávajúci** (*apreciace / depreciace*) vs. **Fixný** (*revalvace / devalvace*), devízový trh (`D_EUR`, `S_EUR`), živé prepočty pre exportéra a importéra/dovolenkára a zásahy ČNB (`+r / −r`). |
| **Skúškový trenažér** | Všetkých 8 okruhov | **8 interaktívnych grafických výziev** s automatickým vyhodnotením + **20 rýchloviek** na najčastejšie skúškové chytáky. Progres sa automaticky ukladá do `localStorage`. |

---

## Technológie

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **lucide-react** (ikony)
- Vlastné responzívne **SVG grafy** s presným orezávaním priamok (`clipLineToBox`) a porovnaním pôvodného stavu $E_0$ vs. nového stavu $E_1$

---

## Štruktúra projektu

```text
src/
├── components/
│   ├── charts/        # BaseSvgChart, clipLineToBox a súradnicové utility
│   └── layout/        # Navbar, Sidebar, KpiCard, ExplainerBox, SliderControl
├── data/
│   └── examQuestions.ts  # Databáza 20 skúškových otázok a chytákov
├── hooks/
│   └── useLocalStorage.ts
└── modules/
    ├── AsAdModule/
    ├── IsLmModule/
    ├── GdpLabModule/
    ├── InflationLaborModule/
    ├── BusinessCycleModule/
    ├── ExchangeRateModule/
    └── ExamTrainerModule/
```

---

## Lokálne spustenie

Vyžaduje **Node.js 20+**.

```bash
# 1. Inštalácia závislostí
npm install

# 2. Spustenie vývojového servera (http://localhost:5173)
npm run dev

# 3. Produkčný build (TypeScript kontrola + Vite bundle)
npm run build

# 4. Náhľad produkčného buildu
npm run preview
```

---

## Farebné kódovanie v grafoch

- **Modrá / Indigo (`#2563eb`, `#4f46e5`)** — dopytové krivky (`AD`, `IS`, `D_L`, `D_EUR`)
- **Smaragdová / Jantárová (`#059669`, `#d97706`)** — ponukové krivky (`SRAS`, `LM`, `S_L`, `S_EUR`)
- **Fialová prerušovaná (`#7c3aed`)** — potenciálny produkt a dlhé obdobie (`LRAS`, `Y*`, `LRPC`)
- **Sivá / bledá prerušovaná** — pôvodný stav $E_0$ pre okamžité porovnanie pred a po zásahu
