# MakroSim v2 – Produktová a technická špecifikácia (Handoff pre Antigravity)

## 1. Prehľad projektu
**MakroSim** je interaktívna vzdelávacia webová aplikácia určená na pochopenie a precvičovanie základných modelov z predmetu **Makroekonómia 1**. Cieľom verzie **v2** je rozšíriť existujúci prototyp (`makrosim.html`) tak, aby pokrýval všetkých **8 povinných skúškových okruhov**:

1. Model AS–AD *(hotové vo v1)*
2. Fiškálna politika *(hotové vo v1)*
3. Monetárna politika *(hotové vo v1)*
4. **Měření výkonnosti ekonomiky (HDP, HNP, deflátor)** *(nový modul)*
5. **Inflace (CPI, druhy inflácie, dezinflácia vs. deflácia)** *(nový modul)*
6. **Nezaměstnanost (Trh práce, prirodzená miera, Phillipsova krivka)** *(nový modul)*
7. **Hospodářský cyklus (fázy cyklu + vhodná stabilizačná politika)** *(nový modul)*
8. **Směnné kurzy (CZK/EUR, apreciácia, depreciácia, devalvácia, revalvácia)** *(nový modul)*

---

## 2. Aktuálny stav (v1 – `makrosim.html`)
- **Stack:** Single-file HTML5 + Tailwind CSS (CDN) + Vanilla JavaScript + čisté responzívne SVG grafy (`viewBox="0 0 560 420"`).
- **Existujúce moduly:**
  - **Model AS–AD:** Posuvníky pre $G, T, r$, výrobné náklady a produktivitu; rýchle scenáre; simulácia dlhodobého prispôsobenia (posun SRAS k LRAS); KPI karty a dynamické textové vysvetlenie.
  - **Model IS–LM:** Posuvníky pre $G, T, M, P$; automatická detekcia efektu vytláčania (*crowding-out*); vplyv na investície a kurz.
  - **Tréning & Výzvy:** 5 interaktívnych grafických úloh s automatickým vyhodnotením.
- **Kľúčová grafická utilita:** Funkcia `clipLineToBox(m, b, minX, maxX, minY, maxY)` zabezpečuje, že priamky v SVG nikdy nepretečú mimo osí grafu.

---

## 3. Odporúčaná architektúra pre v2 (v Antigravity)
Pre lepšiu udržateľnosť v Antigravity odporúčam refaktorovať aplikáciu na modulárny projekt:
- **Stack:** React + Vite + TypeScript + Tailwind CSS + `lucide-react` (ikony).
- **Štruktúra priečinkov:**
  ```text
  src/
  ├── components/
  │   ├── layout/ (Navbar, Sidebar, KpiCard, ExplainerBox)
  │   └── charts/ (BaseSvgChart, clipLineToBox utilita)
  ├── modules/
  │   ├── AsAdModule/
  │   ├── IsLmModule/
  │   ├── GdpLabModule/          # Nové: Měření výkonnosti
  │   ├── InflationLaborModule/  # Nové: Inflace & Nezaměstnanost
  │   ├── BusinessCycleModule/   # Nové: Hospodářský cyklus
  │   ├── ExchangeRateModule/    # Nové: Směnné kurzy
  │   └── ExamTrainerModule/     # Rozšírené: Výzvy + Rýchly kvíz
  └── data/
      └── examQuestions.ts       # Databáza otázok a chytákov
  ```

---

## 4. Špecifikácia nových modulov (v2)

### Modul A: Měření výkonnosti ekonomiky (HDP Laboratórium)
- **Časť 1 – Výdavková metóda HDP:**
  - Posuvníky pre $C$ (spotreba domácností), $I$ (investície), $G$ (vládne výdavky), $X$ (export) a $M$ (import).
  - Živý výpočet: $HDP = C + I + G + (X - M)$ a zobrazenie štruktúry (stacked bar chart).
  - Indikátor obchodnej bilancie: prebytok ($X > M$) vs. schodok ($X < M$).
- **Časť 2 – Nominálne vs. Reálne HDP a Deflátor:**
  - Jednoduchá 2-produktová ekonomika (napr. autá a chlieb) pre Rok 1 (základný) a Rok 2 (bežný).
  - Používateľ mení ceny a množstvá v Roku 2; aplikácia okamžite počíta:
    - Nominálne HDP, Reálne HDP a $\text{Deflátor HDP} = \frac{\text{Nominálne HDP}}{\text{Reálne HDP}} \times 100$.
- **Časť 3 – Mini-hra: HDP vs. HNP:**
  - Kartičky s reálnymi príkladmi (napr. *„Výroba nemeckej automobilky v Česku“*, *„Práca českého programátora v USA“*). Používateľ kliká, či transakcia patrí do **HDP** (územný princíp) alebo **HNP** (národný princíp), s okamžitou spätnou väzbou.

### Modul B: Inflace a Nezaměstnanost
- **Časť 1 – Trh práce (SVG graf):**
  - Osi: $X$ = množstvo práce ($L$), $Y$ = reálna mzda ($W/P$).
  - Krivky: Dopyt po práci ($D_L$ – zamestnávatelia) a Ponuka práce ($S_L$ – ekonomicky aktívne obyvateľstvo).
  - **Interaktívny prvok:** Posuvník pre **minimálnu mzdu** ($W_{min}$). Ak $W_{min} > W_E$, graf zvýrazní prebytok ponuky práce = **nedobrovoľná nezamestnanosť**.
  - Vysvetlenie pojmov: rovnovážna mzda, prirodzená miera nezamestnanosti (frikčná + štrukturálna).
- **Časť 2 – Inflácia & Spotrebný kôš (CPI):**
  - Posuvníky pre zmenu cien 4 kategórií (Potraviny, Bývanie/Energie, Doprava, Služby) s váhami.
  - Výpočet indexu CPI a miery inflácie.
  - Vizuálne porovnanie pojmov: **Inflácia** (ceny rastú rýchlejšie), **Dezinflácia** (ceny rastú pomalšie), **Deflácia** (ceny klesajú).
- **Časť 3 – Krátkodobá Phillipsova krivka (SVG):**
  - Interaktívny bod na krivke (vzťah medzi mierou inflácie $\pi$ a nezamestnanosťou $u$) prepojený s dopytovým šokom.

### Modul C: Hospodářský cyklus
- **Interaktívny SVG graf cyklu:**
  - Sínusoida okolo rastúceho trendu (potenciálny produkt $Y^*$).
  - Posuvník v čase ($t$), ktorým sa bod pohybuje po 4 fázach: **Expanzia → Vrchol → Recesia → Dno**.
- **Dynamický panel pre aktuálnu fázu:**
  - Automatické zobrazenie stavu: HDP ($Y$ vs. $Y^*$), nezamestnanosť, inflačné tlaky.
  - Zvýraznenie technickej definície recesie (*pokles reálneho HDP 2 po sebe idúce štvrťroky*).
  - **Odporúčaná hospodárska politika:** Jasné určenie, či je vhodné použiť expanzívnu politiku (v recesii), reštriktívnu (na vrchole / pri prehriatí) alebo nezasahovať (keď sa ekonomika už odrazila od dna).

### Modul D: Směnné kurzy (CZK / EUR simulátor)
- **Prepínač kurzového režimu:**
  - **Plávajúci kurz (Floating)** → terminológia: *Apreciácia* / *Depreciácia*.
  - **Fixný kurz (Fixed)** → terminológia: *Revalvácia* / *Devalvácia*.
- **Interaktívny posuvník kurzu:**
  - Napr. od `22.00 CZK/EUR` po `28.00 CZK/EUR` (východiskový bod `25.00`).
  - Okamžitý indikátor zmeny (napr. `25,05 → 24,98 CZK/EUR` = **CZK posilnila / apreciovala**, lebo za 1 EUR treba menej korún).
- **Dopad na ekonomické subjekty (živé karty):**
  - **Český exportér** (predáva za EUR): pri posilnení CZK stráca konkurencieschopnosť.
  - **Český importér / Dovolenkár** (nakupuje v EUR): pri posilnení CZK nakupuje lacnejšie.
- **Prepojenie na úrokovú mieru:** Tlačidlá *„ČNB zvýši úroky“* (prílev kapitálu → apreciácia) a *„ČNB zníži úroky“* (odliv kapitálu → depreciácia).

### Modul E: Rozšírený skúškový trenažér
- **Režim 1 – Grafické výzvy:** Pôvodných 5 úloh (AS–AD, IS–LM) + 3 nové (nastavenie minimálnej mzdy, reakcia na fázu cyklu, obrana kurzu).
- **Režim 2 – Rýchlovky (Skúškové chytáky):**
  - 15–20 otázok typu *multiple-choice* zameraných presne na časté chyby (pohyb po krivke vs. posun krivky, HDP vs. HNP, apreciácia vs. depreciácia, ciele magického štvoruholníka, nástroje fiškálnej vs. monetárnej politiky).
  - Okamžité vysvetlenie po každej odpovedi a celkové skóre.

---

## 5. UX/UI a pedagogické zásady
- **Jazyk:** Slovenčina alebo čeština (zachovať konzistentné odborné termíny z prednášok: *apreciace, depreciace, devalvace, revalvace, HDP, HNP, LRAS, SRAS*).
- **Farebné kódovanie:**
  - Dopytové krivky (`AD`, `IS`, `D_L`): modrá / indigo (`#2563eb`, `#4f46e5`).
  - Ponukové krivky (`SRAS`, `LM`, `S_L`): smaragdová / jantárová (`#059669`, `#d97706`).
  - Potenciál / dlhé obdobie (`LRAS`, `FE`, `Y*`): fialová / sivá prerušovaná (`#7c3aed`, `#64748b`).
  - Pôvodný stav (`E₀`): vždy viditeľný ako prerušovaný „ghost“ pre jasné porovnanie pred a po zásahu.

---

## 6. Fázový plán pre vývoj v Antigravity
Pri práci v Antigravity postupuj po jednotlivých krokoch (každý krok ako samostatný task pre agenta):

1. **Fáza 1 (Setup & Migrácia):** Inicializovať React + Vite + Tailwind projekt, preniesť existujúce moduly **AS–AD** a **IS–LM** z `makrosim.html` do samostatných komponentov a zdieľanej SVG utility.
2. **Fáza 2 (Kurzy & Cyklus):** Implementovať **Modul D (Směnné kurzy)** a **Modul C (Hospodářský cyklus)** – najvyšší prínos pre rýchle pochopenie skúškových chytákov.
3. **Fáza 3 (HDP, Inflácia & Trh práce):** Implementovať **Modul A (HDP Lab)** a **Modul B (Trh práce + CPI + Phillipsova krivka)**.
4. **Fáza 4 (Trenažér & Polish):** Pridať **Modul E (Rýchlovky + nové výzvy)**, uložiť progres do `localStorage` a doladiť mobilnú responzivitu.