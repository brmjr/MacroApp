export type VariantId = 'A' | 'B' | 'D' | 'F' | 'G'

export type MatrixOption = 'up' | 'down' | 'same' | 'yes' | 'no'

export interface MatrixRow {
  id: string
  variable: string
  kind: 'direction' | 'yesno'
  correct: MatrixOption
  note?: string
}

export interface VutExamVariant {
  id: VariantId
  title: string
  dateLabel: string
  subtitle: string
  // Q1 & Q2: ANO / NE (2 pts each = 4 pts)
  ynQuestions: Array<{
    number: 1 | 2
    points: number
    statement: string
    correct: 'ANO' | 'NE'
    explanation: string
    pdfWarning?: string
  }>
  // Q3 & Q4: Multiple choice a-e (3 pts each = 6 pts)
  mcQuestions: Array<{
    number: 3 | 4
    points: number
    question: string
    options: [string, string, string, string, string]
    correctIndex: number
    explanation: string
    pdfWarning?: string
  }>
  // Q5 (8b), Q6 (10b), Q7 (12b), Q8 (10b) = 40 pts -> total 50 pts!
  analyticalTasks: Array<{
    number: 5 | 6 | 7 | 8
    points: number
    topic: string
    scenario: string
    graphChecklist: string[]
    theoryQuestion?: {
      prompt: string
      options: string[]
      correctIndex: number
      explanation: string
    }
    matrixTitle: string
    matrixRows: MatrixRow[]
    summaryExplanation: string
    pdfWarning?: string
  }>
}

export const VUT_EXAM_VARIANTS: VutExamVariant[] = [
  // ===================== VARIANTA A =====================
  {
    id: 'A',
    title: 'Varianta A',
    dateLabel: '19. 12. 2023 · FP VUT',
    subtitle: 'Domácí fiskální expanze (ZF), Solow (+úspory), IS–LM (fisk. exp.), M–F fixní kurz',
    ynQuestions: [
      {
        number: 1,
        points: 2,
        statement: 'Pokud je ekonomika na úrovni potenciálního produktu, pak je cyklická nezaměstnanost nulová.',
        correct: 'ANO',
        explanation:
          'Při potenciálním produktu Y* je nezaměstnanost na své přirozené míře (frikční + strukturální), takže cyklická nezaměstnanost je přesně 0.',
      },
      {
        number: 2,
        points: 2,
        statement: 'Pro keynesiánství je typický liberalismus.',
        correct: 'NE',
        explanation:
          'Keynesiánství naopak zdůrazňuje státní intervencionismus (stabilizační fiskální a monetární politiku). Liberalismus je typický pro klasickou/neoklasickou ekonomii.',
      },
    ],
    mcQuestions: [
      {
        number: 3,
        points: 3,
        question: 'V rámci modelu trhu peněz v dlouhém období závisí poptávka po reálných peněžních zůstatcích na:',
        options: [
          'Reálném důchodu a reálné úrokové míře.',
          'Nominálním důchodu a reálné úrokové míře.',
          'Nominálním důchodu a nominální úrokové míře.',
          'Reálném důchodu a nominální úrokové míře.',
          'Žádná z výše uvedených odpovědí není správná.',
        ],
        correctIndex: 3,
        explanation:
          'Poptávka po reálných peněžních zůstatcích (M/P)^d = L(i, Y) závisí na reálném důchodu Y (+) a nominální úrokové míře i (−), která je nákladem obětované příležitosti držby peněz.',
      },
      {
        number: 4,
        points: 3,
        question: 'Mezi předpoklady Modelu mylného vnímání cenové hladiny pracovníky (Model AS) NEPATŘÍ:',
        options: [
          'Ceny a mzdy jsou pružné.',
          'Ekonomika se nachází v recesní mezeře při správných očekáváních.',
          'Ekonomické subjekty tvoří adaptivní očekávání.',
          'Pracovníci mohou trpět peněžní iluzí.',
          'Zaměstnavatelé peněžní iluzí netrpí.',
        ],
        correctIndex: 1,
        explanation:
          'Při správných očekáváních (P = P^e) nedochází k mylnému vnímání a ekonomika pracuje přesně na úrovni potenciálního produktu Y* (bez recesní mezery)! Všechny ostatní body (pružné ceny/mzdy, peněžní iluze pracovníků vs. informovanost firem) k modelu patří.',
        pdfWarning:
          'V obíhajícím studentském PDF bylo zakroužkováno C), ale správně je B) — při správných očekáváních není recesní mezera!',
      },
    ],
    analyticalTasks: [
      {
        number: 5,
        points: 8,
        topic: 'Trh zapůjčitelných fondů (malá otevřená ek., dlouhé období)',
        scenario:
          'Výchozí stav: domácí r = r* (S = I, země není vývozcem ani dovozcem kapitálu). Vláda provede DOMÁCÍ FISKÁLNÍ EXPANZI (+G nebo −T). Urči dopady:',
        graphChecklist: [
          'Osy: vodorovně S, I; svisle reálná úroková míra r; horizontální přímka r = r*.',
          'Výchozí bod: průsečík svislé/rostoucí S₀ a klesající I leží přesně na r*.',
          'Domácí fiskální expanze snižuje veřejné úspory → křivka S se posouvá DOLEVA (S₀ → S₁).',
          'Při nezměněné světové r* vzniká mezera I > S₁ (čistý dovoz kapitálu / záporné S−I) → reálná apreciace → pokles NX.',
        ],
        matrixTitle: 'Dopady domácí fiskální expanze v malé otevřené ekonomice:',
        matrixRows: [
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'down' },
          { id: 'nco', variable: 'Čistý kapitálový odliv (S − I)', kind: 'direction', correct: 'down', note: 'S kleslo, I stejné → S−I klesá do záporu (příliv kapitálu roste!)' },
          { id: 'rd', variable: 'Domácí úroková sazba (r = r*)', kind: 'direction', correct: 'same' },
          { id: 'rw', variable: 'Zahraniční (světová) úroková sazba r*', kind: 'direction', correct: 'same' },
        ],
        summaryExplanation:
          'V malé otevřené ekonomice je r pevně ukotveno na r*. Pokles národních úspor S (posun vlevo) způsobí, že S − I klesne pod nulu (země dováží kapitál), domácí měna reálně apreciuje a čistý export NX klesá.',
      },
      {
        number: 6,
        points: 10,
        topic: 'Solowův model dlouhodobého ekonomického růstu',
        scenario:
          'Země je ve stálém stavu. Dojde ke ZVÝŠENÍ MÍRY ÚSPOR (s₀ → s₁). Urči dopady v novém stálém stavu (a na tempo růstu při přechodu vs. v dlouhém období):',
        graphChecklist: [
          'Osy: vodorovně k = K/L, svisle y = Y/L. Konkávní y = f(k), nižší s₀·f(k), přímka opotřebení (d + n)·k.',
          'Vyšší míra úspor otočí/posune investiční křivku NAHORU (s₀·f(k) → s₁·f(k)).',
          'Nový průsečík s (d + n)·k leží více vpravo → vyšší k₁* > k₀* i vyšší y₁* > y₀*.',
        ],
        matrixTitle: 'Dopady zvýšení míry úspor (s↑) v Solowově modelu:',
        matrixRows: [
          { id: 'y', variable: 'HDP na obyvatele ve stálém stavu (y*)', kind: 'direction', correct: 'up' },
          { id: 'k', variable: 'Kapitálová zásoba na obyvatele (k*)', kind: 'direction', correct: 'up' },
          { id: 'g', variable: 'Dlouhodobé tempo růstu HDP/ob. v novém stálém stavu', kind: 'direction', correct: 'same', note: 'Během přechodu tempo dočasně vzroste, ale v novém stálém stavu se vrátí na 0 (resp. g)!' },
          { id: 'd', variable: 'Míra opotřebení (depreciace) kapitálu d', kind: 'direction', correct: 'same' },
        ],
        summaryExplanation:
          'Vyšší míra úspor trvale zvyšuje úroveň k* a y*. Tempo růstu se zvýší jen DOČASNĚ během přechodu do nového stálého stavu — v novém stálém stavu je dlouhodobé tempo růstu y* opět nezměněno (0 bez tech. pokroku).',
        pdfWarning:
          'Pozor na nuance v PDF: v přechodném období tempo růstu dočasně roste, ale v samotném stálém stavu se dlouhodobé tempo růstu nemění!',
      },
      {
        number: 7,
        points: 12,
        topic: 'Uzavřená ekonomika v krátkém období (Keynesiánský kříž + Trh peněz + IS–LM)',
        scenario:
          'V uzavřené ekonomice vláda provede FISKÁLNÍ EXPANZI (+G). Zakresli 3 grafy (Keynesiánský kříž, trh peněz, IS–LM včetně multiplikačního, vytěsňovacího a celkového efektu) a urči dopady:',
        graphChecklist: [
          'Keynesiánský kříž: AD se posune nahor o ΔG → potenciální růst produktu o α·ΔG (multiplikační efekt).',
          'Trh peněz: růst Y posune poptávku L(r, Y) doprava → při fixní M/P roste úroková sazba r.',
          'IS–LM: IS doprava → r roste → částečné vytěsnění investic I(r) → výsledný celkový efekt ΔY je menší než čistý multiplikační efekt.',
        ],
        matrixTitle: 'Dopady fiskální expanze v uzavřené ekonomice (IS–LM):',
        matrixRows: [
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'up' },
          { id: 'u', variable: 'Míra nezaměstnanosti (u)', kind: 'direction', correct: 'down' },
          { id: 'r', variable: 'Úroková sazba (r)', kind: 'direction', correct: 'up' },
        ],
        summaryExplanation:
          'Fiskální expanze posouvá IS doprava: produkt Y roste (cyklická nezaměstnanost klesá), ale současně roste úroková sazba r, což částečně vytěsňuje soukromé investice.',
      },
      {
        number: 8,
        points: 10,
        topic: 'Mundell–Flemingův model (fixní měnové kurzy)',
        scenario:
          'Malá otevřená ekonomika v krátkém období v režimu FIXNÍCH měnových kurzů. Vláda provede FISKÁLNÍ EXPANZI (+G).',
        graphChecklist: [
          'Osy M–F (Mankiw): vodorovně Y, svisle měnový kurz e; svislá LM* a klesající IS*.',
          'Fiskální expanze posune IS* DOPRAVA → vzniká tlak na apreciaci kurzu (r > r*).',
          'Centrální banka musí bránit fixní kurz nákupem deviz (zvyšuje M) → LM* se posune DOPRAVA → produkt Y silně roste!',
        ],
        theoryQuestion: {
          prompt: 'Která dvojice patří mezi hlavní předpoklady Mundell–Flemingova modelu?',
          options: [
            'Fixní cenová hladina (krátké období) a dokonalá mobilita kapitálu (r = r*).',
            'Pružné ceny a uzavřená ekonomika bez zahraničního obchodu.',
            'Rostoucí výnosy z kapitálu a nulová nezaměstnanost.',
            'Absence centrální banky a stálý stav kapitálu.',
          ],
          correctIndex: 0,
          explanation:
            'Mundell–Fleming je krátkodobý model malé otevřené ekonomiky s fixní cenovou hladinou P a dokonalou kapitálovou mobilitou (r = r*).',
        },
        matrixTitle: 'Dopady fiskální expanze v režimu FIXNÍCH kurzů:',
        matrixRows: [
          { id: 'er', variable: 'Reálný měnový kurz', kind: 'direction', correct: 'same' },
          { id: 'nx', variable: 'Čistý export (NX(e))', kind: 'direction', correct: 'same', note: 'Kurz e se nezměnil, proto v základním M–F modelu zůstává NX(e) nezměněno (v rozšířeném modelu s M(Y) mírně klesne).' },
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'up' },
          { id: 'eff', variable: 'Je fiskální politika ve fixním kurzu účinná?', kind: 'yesno', correct: 'yes' },
        ],
        summaryExplanation:
          'V režimu FIXNÍCH kurzů je fiskální politika VYSOCE ÚČINNÁ — centrální banka musí měnově akomodovat (posun LM* doprava), aby udržela kurz, čímž posílí růst Y bez vytěsnění.',
        pdfWarning:
          'V studentském PDF bylo u NX napsáno „Zvýší se“, což je chyba — kurz se nemění, takže v základním M–F modelu NX zůstává nezměněno!',
      },
    ],
  },

  // ===================== VARIANTA B =====================
  {
    id: 'B',
    title: 'Varianta B',
    dateLabel: '2. 1. 2024 · FP VUT',
    subtitle: 'Zahraniční fiskální expanze (ZF), Solow (+populace), IS–LM, M–F monetární exp. (flex.)',
    ynQuestions: [
      {
        number: 1,
        points: 2,
        statement: 'Pokud je ekonomika pod úrovní potenciálního produktu, pak je cyklická nezaměstnanost nulová.',
        correct: 'NE',
        explanation:
          'Pod úrovní potenciálního produktu (Y < Y*, recesní mezera) je skutečná nezaměstnanost VYŠŠÍ než přirozená → cyklická nezaměstnanost je KLADNÁ (nenulová).',
      },
      {
        number: 2,
        points: 2,
        statement: 'Pro neoklasickou ekonomii je typický intervencionismus.',
        correct: 'NE',
        explanation:
          'Neoklasická ekonomie věří v samoregulaci trhů (pružné ceny a mzdy) a ekonomický liberalismus, nikoli státní intervencionismus.',
      },
    ],
    mcQuestions: [
      {
        number: 3,
        points: 3,
        question: 'Při negativním nabídkovém šoku dochází k:',
        options: [
          'Růstu cenové hladiny a růstu produktu.',
          'Růstu cenové hladiny a poklesu produktu.',
          'Poklesu cenové hladiny a růstu produktu.',
          'Poklesu cenové hladiny a poklesu produktu.',
          'Ani jedna z výše uvedených odpovědí není správná.',
        ],
        correctIndex: 1,
        explanation:
          'Negativní nabídkový šok (např. zdražení energií) posouvá SRAS nahoru/doleva → roste cenová hladina P a klesá produkt Y (stagflace).',
      },
      {
        number: 4,
        points: 3,
        question: 'Krátkodobá Phillipsova křivka znázorňuje:',
        options: [
          'Negativní vztah mezi mírou nezaměstnanosti a mírou inflace.',
          'Pozitivní vztah mezi mírou nezaměstnanosti a mírou inflace.',
          'Neutrální vztah mezi mírou nezaměstnanosti a mírou inflace.',
          'Pozitivní i negativní vztah mezi mírou nezaměstnanosti a mírou inflace dle fáze cyklu.',
          'Ani jedna z výše uvedených odpovědí není správná.',
        ],
        correctIndex: 0,
        explanation:
          'V krátkém období existuje nepřímý (negativní) vztah / trade-off: nižší nezaměstnanost je vykoupena vyšší inflací.',
      },
    ],
    analyticalTasks: [
      {
        number: 5,
        points: 8,
        topic: 'Trh zapůjčitelných fondů (fiskální expanze v zahraničí)',
        scenario:
          'Výchozí stav: r = r* (S = I). Dojde k FISKÁLNÍ EXPANZI V ZAHRANIČÍ (ve velké světové ekonomice), což ZVÝŠÍ světovou úrokovou sazbu r₀* → r₁*. Urči dopady na malou domácí ekonomiku:',
        graphChecklist: [
          'Výchozí bod: průsečík S a I leží přesně na horizontální r₀*.',
          'Fiskální expanze v zahraničí snižuje světové úspory → světová úroková míra roste (posun přímky r₀* NAHORU na r₁*).',
          'Při vyšší r₁* domácí investice klesají (pohyb po I doleva), takže S > I₁ → čistý odliv kapitálu (S − I) roste, měna depreciuje a NX roste!',
        ],
        matrixTitle: 'Dopady zahraniční fiskální expanze (r*↑):',
        matrixRows: [
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'up' },
          { id: 'nco', variable: 'Čistý kapitálový příliv (I − S)', kind: 'direction', correct: 'down', note: 'Země se stává vývozcem kapitálu (odliv S−I roste, příliv I−S klesá).' },
          { id: 'rd', variable: 'Domácí úroková sazba (r = r*)', kind: 'direction', correct: 'up' },
          { id: 'rw', variable: 'Zahraniční úroková sazba r*', kind: 'direction', correct: 'up' },
        ],
        summaryExplanation:
          'Fiskální expanze ve velké zahraniční ekonomice zvedá světovou i domácí úrokovou sazbu (r = r* roste). Vyšší sazba utlumí domácí investice I → S > I → odliv kapitálu, depreciace domácí měny a růst čistého exportu NX.',
      },
      {
        number: 6,
        points: 10,
        topic: 'Solowův model — Růst populace (n↑)',
        scenario:
          'Ekonomika ve stálém stavu zaznamená ZVÝŠENÍ TEMPA RŮSTU POPULACE (n₀ → n₁). Urči dopady:',
        graphChecklist: [
          'Přímka opotřebení/ředění kapitálu (d + n)·k se otočí NAHORU (strmější sklon díky vyššímu n₁).',
          'Nový průsečík s investiční křivkou s·f(k) leží více DOLEVA → klesá k* (kapitál/obyv.) i y* (HDP/obyv.).',
          'Pozor: celkové HDP (Y = y*·L) roste v novém stálém stavu RYCHLEJI (tempem n₁ > n₀), ale HDP na obyvatele (y*) je NIŽŠÍ!',
        ],
        matrixTitle: 'Dopady zvýšení tempa růstu populace (n↑) v Solowově modelu:',
        matrixRows: [
          { id: 'y', variable: 'HDP na obyvatele ve stálém stavu (y*)', kind: 'direction', correct: 'down' },
          { id: 'k', variable: 'Kapitálová zásoba na obyvatele (k*)', kind: 'direction', correct: 'down' },
          { id: 'g', variable: 'Tempo růstu celkového HDP ve stálém stavu (= n + g)', kind: 'direction', correct: 'up', note: 'Celkové HDP roste tempem n (takže roste rychleji!), zatímco y* během přechodu klesá.' },
          { id: 'd', variable: 'Míra opotřebení kapitálu (samotné d)', kind: 'direction', correct: 'same', note: 'Roste sklon (d + n), samotná míra depreciace d se nemění.' },
        ],
        summaryExplanation:
          'Vyšší růst populace n „ředí“ kapitál mezi více pracovníků → k* i y* klesají. Celkové HDP však v novém stálém stavu roste rychlejším tempem n₁.',
        pdfWarning:
          'V studentském PDF bylo zaměněno tempo růstu HDP (klesá jen přechodně na obyvatele; celkové HDP roste tempem n!) a míra depreciace d (zvyšuje se součet d+n, ne samotné d).',
      },
      {
        number: 7,
        points: 12,
        topic: 'Uzavřená ekonomika v krátkém období (Fiskální expanze v IS–LM)',
        scenario:
          'Uzavřená ekonomika v krátkém období: vláda provede FISKÁLNÍ EXPANZI (+G). Zakresli Keynesiánský kříž, trh peněz a IS–LM (včetně multiplikačního, vytěsňovacího a celkového efektu).',
        graphChecklist: [
          'Keynesiánský kříž: AD nahoru o ΔG.',
          'Trh peněz: Md doprava → úroková míra r roste.',
          'IS–LM: IS doprava → rovnovážný Y roste, r roste, nezaměstnanost klesá; vyznačit rozdíl mezi α·ΔG a skutečným ΔY (vytěsnění).',
        ],
        matrixTitle: 'Dopady fiskální expanze v uzavřené ekonomice:',
        matrixRows: [
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'up' },
          { id: 'u', variable: 'Míra nezaměstnanosti', kind: 'direction', correct: 'down' },
          { id: 'r', variable: 'Úroková sazba (r)', kind: 'direction', correct: 'up' },
        ],
        summaryExplanation:
          'Stejný klíčový mechanismus jako u Varianty A: posun IS doprava zvyšuje produkt Y i úrokovou sazbu r a snižuje nezaměstnanost.',
      },
      {
        number: 8,
        points: 10,
        topic: 'Mundell–Flemingův model — Monetární expanze (flexibilní kurzy)',
        scenario:
          'Malá otevřená ekonomika v režimu FLEXIBILNÍCH (plovoucích) měnových kurzů. Centrální banka provede MONETÁRNÍ EXPANZI (+M).',
        graphChecklist: [
          'Svislá křivka LM* se posune DOPRAVA (LM₀* → LM₁*).',
          'Tlak na pokles r < r* → odliv kapitálu → DEPRECIACE měny → roste čistý export NX → rovnovážný důchod Y roste!',
        ],
        matrixTitle: 'Dopady monetární expanze v režimu FLEXIBILNÍCH kurzů (M–F):',
        matrixRows: [
          { id: 'er', variable: 'Reálný měnový kurz (Mankiw: depreciace = pokles)', kind: 'direction', correct: 'down', note: 'Domácí měna reálně depreciuje (oslabí).' },
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'up' },
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'up' },
          { id: 'eff', variable: 'Je monetární politika ve flexibilním kurzu účinná?', kind: 'yesno', correct: 'yes' },
        ],
        summaryExplanation:
          'Ve flexibilních kurzech je monetární expanze VYSOCE ÚČINNÁ — působí nikoli přes pokles r (to je dáno r*), ale přes depreciaci domácí měny a růst čistého exportu NX.',
      },
    ],
  },

  // ===================== VARIANTA D =====================
  {
    id: 'D',
    title: 'Varianta D',
    dateLabel: '13. 1. 2023 · FP VUT',
    subtitle: 'Domácí fiskální restrikce (ZF), Solow (+depreciace d), IS–LM, M–F mon. exp. (fixní)',
    ynQuestions: [
      {
        number: 1,
        points: 2,
        statement: 'Předpokladem modelů ekonomické rovnováhy v dlouhém období jsou pružné ceny a mzdy.',
        correct: 'ANO',
        explanation:
          'V dlouhém období jsou ceny i mzdy pružné, trhy se vyčistí a produkt leží na potenciálu Y* (LRAS je vertikální).',
      },
      {
        number: 2,
        points: 2,
        statement: 'Pokud se dostává ekonomika v krátkém období do expanze, přirozená míra nezaměstnanosti klesá.',
        correct: 'NE',
        explanation:
          'CHYTÁK! V krátkodobé expanzi klesá CYKLICKÁ (a celková) nezaměstnanost, nikoli PŘIROZENÁ míra nezaměstnanosti u* — ta závisí na strukturálních faktorech trhu práce.',
      },
    ],
    mcQuestions: [
      {
        number: 3,
        points: 3,
        question: 'Jsou-li splněny podmínky teorie parity kupní síly (PPP), pak platí:',
        options: [
          'reálný měnový kurz je roven nule',
          'země musí udržovat fixní měnový kurz',
          'jednotka domácí měny má stejnou kupní sílu doma i v zahraničí',
          'země má aktivní saldo obchodní bilance',
          'ani jedna z výše uvedených odpovědí není správná',
        ],
        correctIndex: 2,
        explanation:
          'Parita kupní síly (PPP) znamená, že reálný měnový kurz = 1 (ne 0!) a za stejnou jednotku měny koupíš stejný spotřební koš doma i v zahraničí.',
      },
      {
        number: 4,
        points: 3,
        question: 'Pro hypotézu životního cyklu (dle F. Modiglianiho) NEPLATÍ:',
        options: [
          'jednotlivec je schopen předvídat svůj celoživotní důchod',
          'jednotlivec se snaží o dosažení stejné úrovně spotřeby během celého života',
          'spotřeba závisí na důchodu a bohatství jedince',
          'jedinec zvyšuje spotřebu s růstem úrokové sazby',
          'na konci života jedinec umře (a nespotřebuje více, než celoživotně vydělal)',
        ],
        correctIndex: 3,
        explanation:
          'Modiglianiho hypotéza životního cyklu říká, že spotřebitel vyhlazuje spotřebu během života podle bohatství a celoživotního důchodu (ve stáří čerpá úspory) — nepředpokládá, že růst úrokové sazby zvyšuje spotřebu.',
      },
    ],
    analyticalTasks: [
      {
        number: 5,
        points: 8,
        topic: 'Trh zapůjčitelných fondů — Domácí fiskální restrikce',
        scenario:
          'Výchozí stav: r = r* (S = I). Vláda provede DOMÁCÍ FISKÁLNÍ RESTRIKCI (−G nebo +T). Urči dopady:',
        graphChecklist: [
          'Fiskální restrikce zvyšuje veřejné úspory (T − G) → křivka národních úspor S se posouvá DOPRAVA (S₀ → S₁).',
          'Při nezměněné světové r* převyšují úspory investice (S₁ > I) → roste čistý odliv kapitálu (S − I) → depreciace → roste čistý export NX!',
        ],
        matrixTitle: 'Dopady domácí fiskální restrikce (malá otevřená ekonomika):',
        matrixRows: [
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'up' },
          { id: 'nco', variable: 'Čistý kapitálový odliv (S − I)', kind: 'direction', correct: 'up', note: 'Odliv S−I roste (příliv I−S klesá).' },
          { id: 'rd', variable: 'Domácí úroková sazba (r = r*)', kind: 'direction', correct: 'same' },
          { id: 'rw', variable: 'Zahraniční úroková sazba r*', kind: 'direction', correct: 'same' },
        ],
        summaryExplanation:
          'Vyšší národní úspory (S doprava) při dané r* znamenají přebytek úspor nad investicemi → odliv kapitálu do zahraničí, reálnou depreciaci měny a nárůst čistého exportu NX.',
      },
      {
        number: 6,
        points: 10,
        topic: 'Solowův model — Zvýšení míry opotřebení kapitálu (d↑)',
        scenario:
          'V Solowově modelu dojde ke ZVÝŠENÍ MÍRY OPOTŘEBENÍ (depreciace) kapitálu (d₀ → d₁). Urči dopady:',
        graphChecklist: [
          'Přímka opotřebení (d + n)·k se otočí NAHORU (strmější sklon).',
          'Nový stálý stav leží více DOLEVA → nižší k* i nižší y*.',
        ],
        matrixTitle: 'Dopady zvýšení míry opotřebení kapitálu (d↑):',
        matrixRows: [
          { id: 'y', variable: 'HDP na obyvatele ve stálém stavu (y*)', kind: 'direction', correct: 'down' },
          { id: 'k', variable: 'Kapitálová zásoba na obyvatele (k*)', kind: 'direction', correct: 'down' },
          { id: 'g', variable: 'Dlouhodobé tempo růstu HDP/ob. v novém stálém stavu', kind: 'direction', correct: 'same', note: 'Během přechodu na nižší y* je tempo dočasně záporné, v novém stálém stavu opět 0 (resp. g).' },
          { id: 'd', variable: 'Míra opotřebení (depreciace) kapitálu d', kind: 'direction', correct: 'up' },
        ],
        summaryExplanation:
          'Rychlejší opotřebení kapitálu nutí ekonomiku dávat větší část investic jen na obnovu starých strojů → klesá rovnovážná zásoba kapitálu k* i HDP na obyvatele y*.',
      },
      {
        number: 7,
        points: 12,
        topic: 'Uzavřená ekonomika — Propojení Keynesiánského kříže, IS–LM a Zapůjčitelných fondů',
        scenario:
          'Fiskální expanze (+G) v uzavřené ekonomice: v Keynesiánském kříži vyznač ΔG a ΔY, v IS–LM vyznač multiplikační, vytěsňovací a celkový efekt, a v trhu zapůjčitelných fondů ukaž dopad na r.',
        graphChecklist: [
          'Předpoklady krátkodobých modelů (Keynesiánský kříž, IS–LM): strnulé/fixní ceny P (v IS–LM), fixní zásoba peněz M (v LM), u kříže navíc fixní úroková sazba r.',
          'Keynesiánský kříž: AD nahoru o ΔG → ΔY = α·ΔG.',
          'IS–LM: IS doprava → r roste → vytěsnění investic → celkový ΔY < α·ΔG.',
          'Trh zapůjčitelných fondů: S doleva → r roste, I klesá.',
        ],
        matrixTitle: 'Dopady fiskální expanze (+G) napříč 3 modely uzavřené ekonomiky:',
        matrixRows: [
          { id: 'y', variable: 'Rovnovážný produkt Y (Keynesiánský kříž & IS–LM)', kind: 'direction', correct: 'up' },
          { id: 'r', variable: 'Úroková sazba r (IS–LM & Zapůjčitelné fondy)', kind: 'direction', correct: 'up' },
          { id: 'i', variable: 'Soukromé investice I (efekt vytěsňování)', kind: 'direction', correct: 'down' },
        ],
        summaryExplanation:
          'Všechny 3 modely jsou konzistentní: fiskální expanze zvyšuje Y (krátkodobě), snižuje veřejné úspory a zvyšuje úrokovou sazbu r, čímž vytěsňuje soukromé investice.',
      },
      {
        number: 8,
        points: 10,
        topic: 'Mundell–Flemingův model — Monetární expanze (FIXNÍ kurzy)',
        scenario:
          'Malá otevřená ekonomika v režimu FIXNÍCH měnových kurzů. Centrální banka se pokusí provést MONETÁRNÍ EXPANZI (+M).',
        graphChecklist: [
          'LM* se nejprve posune DOPRAVA → vzniká tlak na odliv kapitálu a DEPRECIACI kurzu.',
          'Aby CB udržela slíbený fixní kurz, musí prodávat devizové rezervy a stahovat domácí měnu zpět (−M) → LM* se vrací přesně do výchozí polohy!',
        ],
        matrixTitle: 'Dopady pokusu o monetární expanzi v režimu FIXNÍCH kurzů:',
        matrixRows: [
          { id: 'er', variable: 'Reálný měnový kurz', kind: 'direction', correct: 'same' },
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'same' },
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'same' },
          { id: 'eff', variable: 'Je monetární politika ve fixním kurzu účinná?', kind: 'yesno', correct: 'no' },
        ],
        summaryExplanation:
          'Klasický závěr Mundell–Fleminga (neslučitelná trojice): při fixním kurzu a dokonalé mobilitě kapitálu ztrácí centrální banka autonomii — monetární politika je ZCELA NEÚČINNÁ!',
      },
    ],
  },

  // ===================== VARIANTA F =====================
  {
    id: 'F',
    title: 'Varianta F',
    dateLabel: '17. 1. 2023 · FP VUT',
    subtitle: 'Efektivnostní mzdy, Fisherův efekt, Zahr. expanze (ZF), +I ve 4 modelech, M–F mon. restrikce',
    ynQuestions: [
      {
        number: 1,
        points: 2,
        statement: 'Efektivnostní mzdy přispívají k jejich pružnosti a ke snížení jejich strnulosti.',
        correct: 'NE',
        explanation:
          'OPRAVA STUDENTSKÉHO PDF! Efektivnostní mzdy (firmy dobrovolně platí mzdu NAD tržní rovnováhou kvůli motivaci a produktivitě) naopak ZPŮSOBUJÍ STRNULOST MEZD směrem dolů a přirozenou nezaměstnanost!',
        pdfWarning: 'V studentském PDF bylo chybně napsáno ANO — správná odpověď je jednoznačně NE!',
      },
      {
        number: 2,
        points: 2,
        statement: 'Národní důchod je přerozdělován mezi poskytovatele výrobních faktorů dle jejich mezních produktivit.',
        correct: 'ANO',
        explanation:
          'V neoklasické teorii rozdělování (při dokonalé konkurenci a konstantních výnosech z rozsahu) dostává práce reálnou mzdu W/P = MPL a kapitál reálný výnos R/P = MPK.',
      },
    ],
    mcQuestions: [
      {
        number: 3,
        points: 3,
        question: 'Z Fisherova efektu v modelu trhu peněz vyplývá:',
        options: [
          'reálná míra inflace je rovna rozdílu mezi nominální mírou inflace a reálnou úrokovou mírou',
          'nominální míra inflace je rovna rozdílu mezi reálnou mírou inflace a reálnou úrokovou mírou',
          'reálná úroková míra je rovna rozdílu mezi nominální úrokovou mírou a mírou inflace',
          'nominální úroková míra je rovna rozdílu mezi reálnou úrokovou mírou a mírou inflace',
          'žádná z výše uvedených odpovědí není správná',
        ],
        correctIndex: 2,
        explanation:
          'Fisherova rovnice: i = r + π  ⇒  r = i − π (reálná úroková míra = nominální úroková míra minus míra inflace).',
        pdfWarning: 'V studentském PDF bylo chybně vybráno E), ale C) je doslovná Fisherova rovnice r = i − π!',
      },
      {
        number: 4,
        points: 3,
        question: 'Mezi předpoklady Solowova neoklasického modelu dlouhodobého ekonomického růstu NEPATŘÍ:',
        options: [
          'produkční funkce je charakteristická konstantními výnosy z rozsahu',
          'produkční funkce je charakteristická klesajícími výnosy z kapitálu',
          'produkční mezera v ekonomice je nulová',
          'mzdy a ceny jsou strnulé',
          'vše výše uvedené platí, tj. vše patří mezi předpoklady modelu',
        ],
        correctIndex: 3,
        explanation:
          'Solowův model je model DLOUHÉHO OBDOBÍ — ceny a mzdy jsou v něm pružné (ne strnulé!), ekonomika pracuje bez produkční mezery.',
        pdfWarning: 'V studentském PDF bylo chybně E), správně je D) — strnulé ceny patří do krátkého období!',
      },
    ],
    analyticalTasks: [
      {
        number: 5,
        points: 8,
        topic: 'Trh zapůjčitelných fondů — Čistý dovozce kapitálu + Zahraniční fiskální expanze',
        scenario:
          'Výchozí stav: domácí ekonomika je ČISTÝM DOVOZCEM KAPITÁLU (r₀* pod domácí rovnováhou, I₀ > S). Ve velké zahraniční ekonomice (eurozóna) proběhne FISKÁLNÍ EXPANZE → světová úroková míra r* ROSTE.',
        graphChecklist: [
          'Výchozí přímka r₀* leží POD průsečíkem S a I (I₀ > S → dovoz kapitálu).',
          'Fiskální expanze v eurozóně posune světovou r* NAHORU (r₀* → r₁*).',
          'Domácí úroková sazba roste (r = r*), investice I klesají → potřeba dovozu kapitálu se ZMENŠUJE (S − I roste k nule nebo nad nulu) → měna depreciuje → čistý export NX ROSTE!',
        ],
        matrixTitle: 'Dopady fiskální expanze v eurozóně na malou ekonomiku (čistého dovozce kapitálu):',
        matrixRows: [
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'up' },
          { id: 'nco', variable: 'Čistý kapitálový odliv (S − I)', kind: 'direction', correct: 'up', note: 'Dovoz kapitálu (I−S) klesá → čistý odliv (S−I) roste.' },
          { id: 'rd', variable: 'Domácí úroková sazba (r = r*)', kind: 'direction', correct: 'up' },
          { id: 'rw', variable: 'Zahraniční úroková sazba r*', kind: 'direction', correct: 'up' },
        ],
        summaryExplanation:
          'Růst světové r* utlumí domácí investice I → klesá dovoz kapitálu (S − I se zvyšuje), což vede k reálné depreciaci a růstu čistého exportu NX (obchodní schodek se zmenšuje nebo mění v přebytek).',
        pdfWarning: 'V studentském PDF bylo u NX napsáno „0 nezmění se“ — to je chyba, pokles dovozu kapitálu (růst S−I) zvedá NX!',
      },
      {
        number: 6,
        points: 10,
        topic: 'Solowův model (+depreciace d) & Endogenní růst',
        scenario:
          'V Solowově modelu vzroste míra opotřebení kapitálu (d↑) a následně porovnej tvar produkční a investiční funkce s modelem endogenního růstu (Y = a·K).',
        graphChecklist: [
          'Solow: přímka (d + n)·k se otočí nahoru → k* i y* klesají.',
          'Endogenní růst: lineární přímka Y = a·K a lineární I = s·a·K (konstantní výnosy z kapitálu → žádný stálý stav!).',
        ],
        matrixTitle: 'Dopady zvýšení míry opotřebení kapitálu (d↑) v Solowově modelu:',
        matrixRows: [
          { id: 'y', variable: 'HDP na obyvatele (y*)', kind: 'direction', correct: 'down' },
          { id: 'k', variable: 'Kapitál na obyvatele (k*)', kind: 'direction', correct: 'down' },
          { id: 'g', variable: 'Dlouhodobé tempo růstu HDP/ob. ve stálém stavu', kind: 'direction', correct: 'same' },
        ],
        summaryExplanation:
          'Vyšší opotřebení snižuje rovnovážné k* i y*. V endogenním modelu (Y = a·K) jsou výnosy z kapitálu konstantní a při s·a > d ekonomika roste trvale.',
      },
      {
        number: 7,
        points: 12,
        topic: 'Zvýšení soukromých investic (+I) ve 4 modelech uzavřené ekonomiky',
        scenario:
          'V uzavřené ekonomice dojde k exogennímu ZVÝŠENÍ SOUKROMÝCH INVESTIČNÍCH VÝDAJŮ (+I). Sleduj dopad v Keynesiánském kříži, IS–LM, Trhu zapůjčitelných fondů a AS–AD!',
        graphChecklist: [
          'Keynesiánský kříž: AD se posune NAHORU o ΔI → rovnovážný produkt Y roste.',
          'IS–LM: křivka IS se posune DOPRAVA → roste Y i úroková sazba r.',
          'Trh zapůjčitelných fondů: poptávka po fondech I se posune DOPRAVA → roste úroková sazba r i rovnovážný objem S = I (pokud je S rostoucí).',
          'Model AS–AD: roste agregátní POPTÁVKA AD (posun AD DOPRAVA!) → v krátkém období roste Y i cenová hladina P!',
        ],
        matrixTitle: 'Dopady zvýšení soukromých investic (+I) v krátkém období:',
        matrixRows: [
          { id: 'y', variable: 'Rovnovážný produkt Y (Kříž, IS–LM, AS–AD)', kind: 'direction', correct: 'up' },
          { id: 'r', variable: 'Úroková sazba r (IS–LM & Zapůjčitelné fondy)', kind: 'direction', correct: 'up' },
          { id: 'p', variable: 'Cenová hladina P (AS–AD, krátké období)', kind: 'direction', correct: 'up' },
        ],
        summaryExplanation:
          'Vyšší investice jsou dopytovým šokem: posouvají nahoru AD v kříži, doprava IS v IS–LM, doprava I na trhu zapůjčitelných fondů a doprava AD (NIKOLI AS!) v modelu AS–AD.',
        pdfWarning:
          'V ručně kreslené fotce Var F student v 7d omylem posunul křivku AS doprava a dostal pokles P! Vyšší investiční výdaje v krátkém období posouvají AD doprava → P roste!',
      },
      {
        number: 8,
        points: 10,
        topic: 'Mundell–Fleming — Monetární restrikce (flexibilní kurzy)',
        scenario:
          'Malá otevřená ekonomika v režimu FLEXIBILNÍCH měnových kurzů. Centrální banka provede MONETÁRNÍ RESTRIKCI (−M, např. zvýšení repo sazby, zvýšení PMR nebo prodej dluhopisů).',
        graphChecklist: [
          'Svislá LM* se posune DOLEVA (LM₀* → LM₁*).',
          'Tlak na r > r* → příliv kapitálu → APRECIACE domácí měny → pokles čistého exportu NX → pokles rovnovážného produktu Y.',
        ],
        matrixTitle: 'Dopady monetární restrikce ve FLEXIBILNÍM kurzu (M–F):',
        matrixRows: [
          { id: 'er', variable: 'Reálný měnový kurz (Mankiw: apreciace = růst)', kind: 'direction', correct: 'up', note: 'Domácí měna reálně apreciuje (posiluje).' },
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'down' },
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'down' },
          { id: 'eff', variable: 'Je monetární restrikce ve flexibilním kurzu účinná?', kind: 'yesno', correct: 'yes' },
        ],
        summaryExplanation:
          'Přesný opak Varianty B: pokles M posune LM* doleva → apreciace měny tlumí čistý export NX a výrazně snižuje rovnovážný produkt Y.',
      },
    ],
  },

  // ===================== VARIANTA G =====================
  {
    id: 'G',
    title: 'Varianta G',
    dateLabel: 'FP VUT · Makro II',
    subtitle: 'Přirozená nezam., Domácí restrikce (ZF), Solow (−úspory), M–F protekcionismus (fixní)',
    ynQuestions: [
      {
        number: 1,
        points: 2,
        statement: 'V uzavřené ekonomice v modelu zapůjčitelných fondů dochází při monetární expanzi k růstu národních úspor.',
        correct: 'NE',
        explanation:
          'Trh zapůjčitelných fondů je dlouhodobý REÁLNÝ model (neutralita peněz). Monetární expanze mění jen cenovou hladinu, nikoli národní úspory S = Y* − C − G.',
      },
      {
        number: 2,
        points: 2,
        statement: 'Dlouhodobá Phillipsova křivka je vertikálou, kde je míra inflace nezávislá na míře nezaměstnanosti.',
        correct: 'ANO',
        explanation:
          'V dlouhém období je nezaměstnanost vždy na přirozené míře u* bez ohledu na míru inflace (vertikální LRPC).',
      },
    ],
    mcQuestions: [
      {
        number: 3,
        points: 3,
        question: 'Pro model zapůjčitelných fondů v uzavřené ekonomice (ceteris paribus) platí:',
        options: [
          'růst národních úspor zvyšuje úrokovou sazbu',
          'růst soukromých úspor zvyšuje úrokovou sazbu',
          'fiskální expanze zvyšuje úrokovou sazbu',
          'fiskální restrikce zvyšuje úrokovou sazbu',
          'ani jedna z výše uvedených odpovědí není správná, tj. nic neplatí',
        ],
        correctIndex: 2,
        explanation:
          'Fiskální expanze (+G nebo −T) snižuje veřejné i národní úspory (S doleva) → při stejné poptávce I roste rovnovážná reálná úroková sazba r.',
      },
      {
        number: 4,
        points: 3,
        question: 'Pro vymezení přirozené míry nezaměstnanosti platí:',
        options: [
          'přirozená míra nezaměstnanosti je dosažena při potenciálním produktu',
          'přirozená míra nezaměstnanosti se nemůže zvyšovat ani snižovat',
          'přirozená míra nezaměstnanosti obsahuje frikční, strukturální a cyklickou nezaměstnanost',
          'přirozenou míru nezaměstnanosti lze snížit fiskální expanzí',
          'nic z výše uvedeného neplatí',
        ],
        correctIndex: 0,
        explanation:
          'Přirozená míra nezaměstnanosti u* odpovídá potenciálnímu produktu Y* (cyklická = 0). V dlouhém období se u* může měnit (např. strukturálními reformami), ale nelze ji snížit krátkodobou fiskální expanzí.',
        pdfWarning: 'V studentském PDF bylo chybně vybráno E), správná odpověď je jednoznačně A)!',
      },
    ],
    analyticalTasks: [
      {
        number: 5,
        points: 8,
        topic: 'Trh zapůjčitelných fondů — Čistý dovozce kapitálu + Domácí fiskální restrikce',
        scenario:
          'Výchozí stav: domácí ekonomika je ČISTÝM DOVOZCEM KAPITÁLU (I > S₀ při světové r*). Vláda provede DOMÁCÍ FISKÁLNÍ RESTRIKCI (−G nebo +T).',
        graphChecklist: [
          'Výchozí přímka r* leží pod průsečíkem S₀ a I (I > S₀ → dovoz kapitálu).',
          'Domácí fiskální restrikce posouvá S DOPRAVA (S₀ → S₁).',
          'Při nezměněné r = r* se mezera (I − S) ZMENŠUJE (čistý odliv S − I roste) → domácí měna depreciuje → čistý export NX ROSTE!',
        ],
        matrixTitle: 'Dopady domácí fiskální restrikce u čistého dovozce kapitálu:',
        matrixRows: [
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'up' },
          { id: 'nco', variable: 'Čistý kapitálový odliv (S − I)', kind: 'direction', correct: 'up', note: 'Dovoz kapitálu klesá → čistý odliv S−I roste (směrem k 0 či do kladných hodnot).' },
          { id: 'rd', variable: 'Domácí úroková sazba (r = r*)', kind: 'direction', correct: 'same' },
          { id: 'rw', variable: 'Zahraniční úroková sazba r*', kind: 'direction', correct: 'same' },
        ],
        summaryExplanation:
          'Vyšší domácí úspory S₁ snižují potřebu financovat domácí investice ze zahraničí → klesá dovoz kapitálu, měna reálně depreciuje a čistý export NX roste.',
        pdfWarning: 'V studentském PDF bylo u NX chybně „0 nemění se“ — snížení dovozu kapitálu zvyšuje NX (zmenšuje obchodní deficit)!',
      },
      {
        number: 6,
        points: 10,
        topic: 'Solowův model (−úspory) vs. Model endogenního růstu',
        scenario:
          'V Solowově modelu dojde k POKLESU MÍRY ÚSPOR (s₀ → s₁). Urči dopady a uveď rozdíly oproti endogennímu modelu růstu.',
        graphChecklist: [
          'Investiční křivka s·f(k) se posune DOLŮ (s₀·f(k) → s₁·f(k)).',
          'Nový průsečík s (d + n)·k leží více DOLEVA → nižší k* i nižší y*.',
          '3 rozdíly vs. endogenní model: (1) klesající vs. konstantní výnosy z kapitálu, (2) existence stálého stavu vs. nekonečný trvalý růst bez stálého stavu, (3) exogenní tech. pokrok vs. endogenní znalostní/lidský kapitál s pozitivními externalitami.',
        ],
        matrixTitle: 'Dopady poklesu míry úspor (s↓) v Solowově modelu:',
        matrixRows: [
          { id: 'y', variable: 'HDP na obyvatele ve stálém stavu (y*)', kind: 'direction', correct: 'down' },
          { id: 'k', variable: 'Kapitálová zásoba na obyvatele (k*)', kind: 'direction', correct: 'down' },
          { id: 'g', variable: 'Dlouhodobé tempo růstu HDP/ob. v novém stálém stavu', kind: 'direction', correct: 'same' },
          { id: 'd', variable: 'Míra opotřebení kapitálu d', kind: 'direction', correct: 'same' },
        ],
        summaryExplanation:
          'Pokles míry úspor trvale snižuje k* a y* (během přechodu tempo dočasně klesá), v novém stálém stavu je dlouhodobé tempo růstu y* opět 0 (resp. g).',
      },
      {
        number: 7,
        points: 12,
        topic: 'Fiskální expanze ve 4 modelech uzavřené ekonomiky',
        scenario:
          'Uzavřená ekonomika v krátkém období: fiskální expanze (+G) zobrazená v Keynesiánském kříži, Trhu peněz, IS–LM a Modelu zapůjčitelných fondů.',
        graphChecklist: [
          'Keynesiánský kříž: AD nahoru → Y roste.',
          'Trh peněz: vyšší Y posouvá Md doprava → úroková míra r roste.',
          'IS–LM: IS doprava → Y roste i r roste.',
          'Zapůjčitelné fondy: S doleva (záporné veřejné úspory) → r roste, I klesá (vytěsnění).',
        ],
        matrixTitle: 'Dopady fiskální expanze (+G) v uzavřené ekonomice:',
        matrixRows: [
          { id: 'y', variable: 'Rovnovážný produkt Y', kind: 'direction', correct: 'up' },
          { id: 'r', variable: 'Úroková sazba r', kind: 'direction', correct: 'up' },
          { id: 'i', variable: 'Soukromé investice I', kind: 'direction', correct: 'down' },
        ],
        summaryExplanation:
          'Fiskální expanze zvyšuje Y i r a přes vyšší úroky částečně vytěsňuje soukromé investice I.',
      },
      {
        number: 8,
        points: 10,
        topic: 'Mundell–Fleming — Protekcionistická politika (FIXNÍ kurzy)',
        scenario:
          'Malá otevřená ekonomika v režimu FIXNÍCH měnových kurzů zavede PROTEKCIONISTICKOU OBCHODNÍ POLITIKU (např. dovozní cla, kvóty nebo exportní dotace).',
        graphChecklist: [
          'Cla/kvóty omezí dovoz → při každém kurzu roste čistý export NX → křivka IS* se posune DOPRAVA!',
          'Vzniká tlak na APRECIACI kurzu → centrální banka musí ve fixním režimu nakupovat devizy (+M) → LM* se posune DOPRAVA!',
          'Pozor na rozdíl: ve FLEXIBILNÍM kurzu by apreciace NX plně vrátila zpět a Y by nevzrostlo; ve FIXNÍM kurzu ale NX i Y ROSTOU (politika je účinná)!',
        ],
        theoryQuestion: {
          prompt: 'Které nástroje patří do protekcionistické mezinárodně-obchodní politiky státu?',
          options: [
            'Dovozní cla, dovozní kvóty a vývozní dotace (subvence).',
            'Povinné minimální rezervy a repo sazba ČNB.',
            'Snížení sazby DPH na potraviny.',
            'Kvantitativní uvolňování a helikoptérové peníze.',
          ],
          correctIndex: 0,
          explanation:
            'Klasické nástroje obchodního protekcionismu jsou cla (tarifní bariéry), kvóty (netarifní omezení množství) a exportní dotace.',
        },
        matrixTitle: 'Dopady zavedení cel / kvót v režimu FIXNÍCH kurzů:',
        matrixRows: [
          { id: 'er', variable: 'Reálný měnový kurz', kind: 'direction', correct: 'same' },
          { id: 'nx', variable: 'Čistý export (NX)', kind: 'direction', correct: 'up' },
          { id: 'y', variable: 'Rovnovážný důchod (produkt Y)', kind: 'direction', correct: 'up' },
          { id: 'eff', variable: 'Je protekcionistická politika ve fixním kurzu účinná?', kind: 'yesno', correct: 'yes' },
        ],
        summaryExplanation:
          'Ve FIXNÍM kurzu protekcionismus posune IS* doprava a nucená intervence CB (+M) posune LM* doprava → kurz se nezmění, ale čistý export NX i produkt Y rostou (na rozdíl od plovoucího kurzu, kde by ji neutralizovala apreciace!).',
      },
    ],
  },
]
