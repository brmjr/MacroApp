# MakroSim v2 — Interaktívna Makroekonómia 2

> **Online verzia (GitHub Pages):** https://brmjr.github.io/MacroApp/

Interaktívna vzdelávacia webová aplikácia na pochopenie a precvičovanie predmetu **Makroekonómia 2** (vrátane opakovania kľúčových základov z Makroekonómie 1) prostredníctvom živých SVG grafov, posuvníkov, scenárov, výpočtového trenažéra a ukážkových skúšok.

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
| **Skúškový trenažér** | Všetky okruhy (Makro 1 + 2) | **5 ostrých variant FP VUT (A, B, D, F, G po 50 b.)**, **Náhodný 50-bodový mix + Opraviť moje chyby**, **Ukážková skúška Makro 2** (30 b.), **Prověrka Makro 1** (20 otázok), **nekonečný výpočtový trenažér**, **8 grafických výziev** a **40 rýchloviek**. |
| **Rýchly ťahák (PDF)** | Tlač na A4 | Všetky vzorce Makro 1 + 2, **Mundell–Flemingova 2×3 matica**, **Solowova matica šokov**, Zapožičateľné fondy a TOP 8 skúškových chytákov s tlačidlom tlače/PDF. |
| **Kaskáda 4 grafov** | FP VUT · Úloha 7 (12 b.) | Synchronizovaný pohyb 4 grafov naraz (*Keynesiánsky kríž → Trh peňazí → IS–LM s multiplikačným, vytláčacím a celkovým efektom → Fondy / AS–AD*). |
| **Odvodenie AD & SRAS** | Makro 2 · Cvičenie 5 | 3-grafové odvodenie krivky **AD z IS–LM a trhu peňazí** (Príklad 9) a konštrukcia **SRAS z trhu práce a produkčnej funkcie** pri 2 % deflácii (Príklad 10). |
| **Zapožičateľné fondy & PPP** | Makro 2 · Prednáška 1 & 2 | Trh zapožičateľných fondov (uzavretá/otvorená ek.), deficit rozpočtu, svetová sadzba $r_W + \psi$, prepojenie na $NX(ER)$, reálny kurz $ER = E \cdot P_f/P_d$, PPP a **Marshall-Lernerova podmienka**. |
| **Platební bilance** | Makro 2 · Prednáška 2 | Simulátor účtov PB (BU, KU, FU, Čisté chyby a opomenutí) s dátami ČR 2024, interaktívne cvičenie 2.10 (6 prípadov sald a kurzu) a triedička transakcií. |
| **Peniaze & Transmisia** | Makro 2 · Prednáška 3 | Krokovateľné **4 fázy transmisného mechanizmu** (3 prepojené SVG grafy: Trh peňazí, Dlhopisy, AS–AD + neutralita peňazí), peňažný multiplikátor $mm = \frac{cr+1}{cr+rr}$, fiškálne multiplikátory a algebraický konštruktor IS–LM. |
| **Keynesiánsky kríž** | Makro 2 · Prednáška 3 & 4 | Interaktívny Keynesiánsky kríž ($Y = AD$) s prepínačom pre **2-, 3- a 4-sektorovú ekonomiku**, porovnanie sklonov a multiplikátorov ($\alpha_2 > \alpha_3 > \alpha_4$), neplánované zásoby a scenár Cvičenie 4.1. |
| **Modely rastu (Solow)** | Makro 2 · Prednáška 5 | Neoklasický **Solowov model** (stály stav $(d+n+g)\cdot k^* = s \cdot y^*$) vs. **Model endogénneho rastu** ($Y = a \cdot K$, bez stáleho stavu). |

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
