export interface SampleExamItem {
  id: string
  part: 'part1' | 'fill' | 'tf' | 'graph'
  points: number
  prompt: string
  kind: 'choice' | 'number' | 'tf'
  options?: string[]
  correctIndex?: number
  correctNumber?: number
  tolerance?: number
  unit?: string
  correctTf?: 'P' | 'N'
  modelAnswer: string
}

/**
 * Interaktivní verze "ukázková zkouška.pdf" (Zkouška Makroekonomie 2)
 * Část 1: 5 základních otázek z Makro 1 (5 b.)
 * Část 2 (celkem 30 bodů, minimum 15 b.):
 *   - 10 doplňovacích / výpočtových otázek (11 b.)
 *   - 5 tvrzení Pravda/Nepravda P/N (5 b.)
 *   - 4 graficko-analytické úlohy #16–#19 (14 b.)
 */
export const MAKRO2_SAMPLE_EXAM: SampleExamItem[] = [
  // PART 1: Makro 1 basics (5 pts)
  {
    id: 'm2-p1-1',
    part: 'part1',
    points: 1,
    prompt: '1. Hlavní příčinou (dlouhodobé) inflace v monetaristickém/makroekonomickém pojetí je:',
    kind: 'choice',
    options: [
      'rychlejší růst peněžní zásoby než růst reálného produktu (převis AD nad AS)',
      'pokles cen surovin a růst produktivity práce',
      'vyrovnaný státní rozpočet a nízká nezaměstnanost',
      'pokles spotřeby domácností v recesi',
    ],
    correctIndex: 0,
    modelAnswer:
      'Rychlejší růst množství peněz v oběhu než růst reálného produktu (resp. dlouhodobý převis agregátní poptávky nad nabídkou nebo nákladové šoky).',
  },
  {
    id: 'm2-p1-2',
    part: 'part1',
    points: 1,
    prompt: '2. Čím se od sebe liší nominální a reálný HDP?',
    kind: 'choice',
    options: [
      'Nominální HDP je měřen v běžných cenách daného roku, reálný ve stálých cenách základního roku (očištěný o inflaci).',
      'Nominální HDP zahrnuje pouze zboží, reálný zahrnuje zboží i služby.',
      'Nominální HDP měří produkci občanů v zahraničí, reálný produkci na území státu.',
      'Nominální HDP je vždy nižší než reálný HDP.',
    ],
    correctIndex: 0,
    modelAnswer:
      'Liší se zahrnutím cenových změn (inflace): nominální HDP se měří v běžných cenách, reálný HDP ve stálých cenách základního období.',
  },
  {
    id: 'm2-p1-3',
    part: 'part1',
    points: 1,
    prompt: '3. Kdo tvoří nabídku a kdo poptávku na trhu práce?',
    kind: 'choice',
    options: [
      'Nabídku tvoří firmy (zaměstnavatelé), poptávku domácnosti.',
      'Nabídku tvoří ekonomicky aktivní obyvatelstvo (domácnosti), poptávku zaměstnavatelé (firmy a stát).',
      'Nabídku tvoří úřad práce, poptávku odbory.',
      'Nabídku tvoří pouze nezaměstnaní, poptávku pouze soukromé firmy.',
    ],
    correctIndex: 1,
    modelAnswer:
      'Nabídku na trhu práce tvoří ekonomicky aktivní obyvatelstvo (pracovní síla), poptávku tvoří zaměstnavatelé (firmy a stát).',
  },
  {
    id: 'm2-p1-4',
    part: 'part1',
    points: 1,
    prompt: '4. Z kterých dvou skupin se skládá ekonomicky aktivní obyvatelstvo (pracovní síla)?',
    kind: 'choice',
    options: [
      'Zaměstnaní + studenti a důchodci',
      'Zaměstnaní + dobrovolně nezaměstnaní',
      'Zaměstnaní + nezaměstnaní (aktivně hledající práci)',
      'Veškeré obyvatelstvo starší 15 let',
    ],
    correctIndex: 2,
    modelAnswer:
      'Ekonomicky aktivní obyvatelstvo = zaměstnaní + nezaměstnaní (kteří jsou schopni pracovat a aktivně práci hledají).',
  },
  {
    id: 'm2-p1-5',
    part: 'part1',
    points: 1,
    prompt: '5. Jak působí na křivku nabídky a poptávky cenový faktor a jak necenové faktory?',
    kind: 'choice',
    options: [
      'Cenový faktor posouvá celou křivku, necenové způsobují pohyb po křivce.',
      'Cenový faktor způsobuje pohyb PO křivce, necenové faktory způsobují POSUN celé křivky.',
      'Oba faktory pouze posouvají křivku doprava.',
      'Cenový faktor mění jen poptávku, necenové jen nabídku.',
    ],
    correctIndex: 1,
    modelAnswer:
      'Cenový faktor způsobí pohyb PO křivce, necenové faktory způsobují POSUN celé křivky (doprava/do růstu nebo doleva/do poklesu).',
  },

  // PART 2A: Doplňte (11 points total)
  {
    id: 'm2-f1',
    part: 'fill',
    points: 1,
    prompt:
      '1. [Výpočet] Pokud míra ztráty práce (s) ve státě je 2 % a míra nalezení práce (f) je 30 %, potom přirozená míra nezaměstnanosti (u*) se rovná kolika procentům?',
    kind: 'number',
    correctNumber: 6.25,
    tolerance: 0.08,
    unit: '%',
    modelAnswer: 'u* = s / (s + f) = 2 / (2 + 30) = 2 / 32 = 0,0625 = 6,25 %.',
  },
  {
    id: 'm2-f2',
    part: 'fill',
    points: 1,
    prompt:
      '2. Pokud saldo finančního účtu (FU) je záporné a je na úrovni kladného salda běžného účtu (např. BU = +50, FU = −50), potom:',
    kind: 'choice',
    options: [
      'stát je v dokonalé vnější rovnováze (chyby a opomenutí = 0)',
      'stát NENÍ ve vnější rovnováze (příliv kapitálu i přebytek BU současně vytvářejí silný tlak na apreciaci a vysoké saldo chyb a opomenutí)',
      'měna státu bude silně depreciovat',
      'obchodní bilance je v hlubokém schodku',
    ],
    correctIndex: 1,
    modelAnswer:
      'V metodice ČNB/BPM6 platí vnější rovnováha při BU + KU = FU (tedy se stejným znaménkem). Kladné BU a záporné FU znamená příliv deviz z obchodu i příliv kapitálu současně → nerovnováha a tlak na apreciaci.',
  },
  {
    id: 'm2-f3',
    part: 'fill',
    points: 1,
    prompt:
      '3. Za podmínky neutrality peněz se zvýšení peněžní zásoby projeví jako _______ výdajů, což bude mít přímý vliv pouze na _______:',
    kind: 'choice',
    options: [
      'zvýšení (nominálních) výdajů → cenovou hladinu (inflaci)',
      'pokles výdajů → reálný HDP',
      'zvýšení reálných výdajů → pokles nezaměstnanosti natrvalo',
      'nezměněná úroveň výdajů → světovou úrokovou míru',
    ],
    correctIndex: 0,
    modelAnswer:
      'Zvýšení nominálních výdajů (AD) s přímým dlouhodobým vlivem pouze na cenovou hladinu (inflaci), nikoli na reálný produkt.',
  },
  {
    id: 'm2-f4',
    part: 'fill',
    points: 1.5,
    prompt: '4. Poptávka po peněžních zůstatcích představuje poptávku po _______ a je závislá na _______:',
    kind: 'choice',
    options: [
      'zlatých rezervách; pouze na měnovém kurzu',
      'peněžním agregátu M1 (oběživu a vkladech na běžných účtech / likviditě); na reálném důchodu Y (+) a nominální úrokové míře r (−)',
      'dlouhodobých vládních dluhopisech; na sazbě DPH',
      'pouze na bankovkách a mincích; na míře úspor s',
    ],
    correctIndex: 1,
    modelAnswer:
      'Poptávka po reálných peněžních zůstatcích (agregát M1 = oběživo + vklady na běžných účtech) závisí přímo na důchodu Y (+) a nepřímo na úrokové míře r (−): L = k·Y − h·r.',
  },
  {
    id: 'm2-f5',
    part: 'fill',
    points: 1.5,
    prompt: '5. Vztah (cr + 1) / (cr + rr) představuje _______, kde cr vyjadřuje _______ a rr _______:',
    kind: 'choice',
    options: [
      'výdajový multiplikátor; mezní sklon ke spotřebě; daňovou sazbu',
      'peněžní multiplikátor (mm); podíl oběživa na vkladech (Cr/D); míru bankovních rezerv (R/D, resp. PMR)',
      'deflátor HDP; běžné ceny; stálé ceny',
      'reálný měnový kurz; nominální kurz; inflaci',
    ],
    correctIndex: 1,
    modelAnswer:
      'Peněžní multiplikátor mm = (cr + 1)/(cr + rr), kde cr = Cr/D (podíl oběživa na bankovních vkladech) a rr = R/D (míra povinných bankovních rezerv).',
  },
  {
    id: 'm2-f6',
    part: 'fill',
    points: 1,
    prompt: '6. Mezní sklon ke spotřebě (c / MPC) vyjadřuje, o kolik:',
    kind: 'choice',
    options: [
      'vzroste spotřeba, když disponibilní důchod vzroste o 1 peněžní jednotku (ΔC / ΔYD)',
      'vzrostou investice při poklesu úrokové sazby o 1 p.b.',
      'klesne HDP při zvýšení daní o 1 %',
      'vzroste cenová hladina při růstu mezd',
    ],
    correctIndex: 0,
    modelAnswer:
      'Vyjadřuje, o kolik jednotek se zvýší spotřeba domácností, vzroste-li jejich disponibilní důchod o 1 jednotku (c = ΔC / ΔYD, leží mezi 0 a 1).',
  },
  {
    id: 'm2-f7',
    part: 'fill',
    points: 1,
    prompt:
      '7. U země, jejíž domácí úroková míra je NIŽŠÍ než světová (r_D < r_W), je rozdíl mezi úsporami a investicemi (S > I) vyplněn:',
    kind: 'choice',
    options: [
      'čistým dovozem kapitálu (přílivem zahraničních investic)',
      'čistým vývozem kapitálu (odlivem domácích úspor do zahraničí)',
      'povinnými minimálními rezervami',
      'zavedením cel na dovoz',
    ],
    correctIndex: 1,
    modelAnswer:
      'Při r_D < r_W převažují domácí úspory nad investicemi (S > I) a přebytek úspor odchází za vyšším výnosem do zahraničí → čistý vývoz kapitálu.',
  },
  {
    id: 'm2-f8',
    part: 'fill',
    points: 1,
    prompt: '8. Platební bilance se skládá z těchto 4 hlavních účtů:',
    kind: 'choice',
    options: [
      'Obchodní účet, daňový účet, rozpočtový účet, devizový účet',
      'Běžný účet, Kapitálový účet, Finanční účet, Čisté chyby a opomenutí',
      'Spotřeba, Investice, Vládní výdaje, Čistý export',
      'M1, M2, M3 a Rezervní aktiva',
    ],
    correctIndex: 1,
    modelAnswer:
      'Běžný účet, Kapitálový účet, Finanční účet (včetně rezervních aktiv) a účet Čisté chyby a opomenutí.',
  },
  {
    id: 'm2-f9',
    part: 'fill',
    points: 1,
    prompt: '9. Model IS–LM je modelem _______ ekonomiky v _______ období:',
    kind: 'choice',
    options: [
      'uzavřené (příp. malé otevřené) ekonomiky v KRÁTKÉM období (při strnulé cenové hladině P)',
      'pouze světové ekonomiky v DLOUHÉM období (s pružnými cenami)',
      'ekonomického růstu v dlouhém období',
      'dokonalé konkurence na trhu práce',
    ],
    correctIndex: 0,
    modelAnswer:
      'Model IS–LM je modelem makroekonomické rovnováhy (trhu zboží a peněz) v KRÁTKÉM období (při fixní cenové hladině P).',
  },
  {
    id: 'm2-f10',
    part: 'fill',
    points: 1,
    prompt: '10. Stálý stav (steady state) v Solowově modelu představuje situaci, kdy:',
    kind: 'choice',
    options: [
      'inflace je 0 % a nezaměstnanost je 0 %',
      'investice na pracovníka se právě rovnají opotřebení kapitálu na pracovníka (čisté investice = 0, kapitál K/L ani produkt Y/L dále nerostou)',
      'státní rozpočet je vyrovnaný a obchodní bilance je v přebytku',
      'ekonomika roste konstantním tempem bez ohledu na úspory',
    ],
    correctIndex: 1,
    modelAnswer:
      'Stálý stav je dlouhodobá rovnováha v Solowově modelu, kdy s·(Y*/L) = (d+n+g)·(K*/L), tedy hrubé investice pokrývají pouze opotřebení kapitálu a K*/L se nemění.',
  },

  // PART 2B: True / False (5 points total — EXACT 5 statements from ukázková zkouška!)
  {
    id: 'm2-tf11',
    part: 'tf',
    points: 1,
    prompt: '11. Disponibilní důchod se dělí na spotřebu, úspory a investice.',
    kind: 'tf',
    correctTf: 'N',
    modelAnswer: 'NEPRAVDA (N): Disponibilní důchod domácností (YD = Y − T) se dělí pouze na spotřebu a úspory (YD = C + S).',
  },
  {
    id: 'm2-tf12',
    part: 'tf',
    points: 1,
    prompt:
      '12. Pokud elasticita vývozu státu A je 0,7 a dovozu 0,3, potom depreciace domácí měny způsobí růst čistého vývozu zboží a služeb tohoto státu.',
    kind: 'tf',
    correctTf: 'N',
    modelAnswer:
      'NEPRAVDA (N) — KLASICKÝ CHYTÁK! Marshall-Lernerova podmínka vyžaduje, aby součet elasticit byl OSTŘE VĚTŠÍ než 1 (ε_X + ε_M > 1). Zde je 0,7 + 0,3 = 1,0, takže čistý vývoz se nezvýší.',
  },
  {
    id: 'm2-tf13',
    part: 'tf',
    points: 1,
    prompt:
      '13. Při kvantitativním uvolňování centrální banka nakupuje velké objemy cenných papírů, čímž zvyšuje peněžní zásobu státu.',
    kind: 'tf',
    correctTf: 'P',
    modelAnswer:
      'PRAVDA (P): Kvantitativní uvolňování (QE) je nekonvenční expanzivní monetární nástroj — CB emituje nové peníze a nakupuje za ně dluhopisy/aktiva, čímž zvyšuje M.',
  },
  {
    id: 'm2-tf14',
    part: 'tf',
    points: 1,
    prompt: '14. Množství peněžních zůstatků vyjadřuje množství bankovek a mincí v ekonomice.',
    kind: 'tf',
    correctTf: 'N',
    modelAnswer:
      'NEPRAVDA (N): Peněžní zůstatky odpovídají peněžnímu agregátu M1, který zahrnuje nejen oběživo (bankovky a mince), ale také vklady na běžných účtech!',
  },
  {
    id: 'm2-tf15',
    part: 'tf',
    points: 1,
    prompt:
      '15. Stálý stav je situací v neoklasickém modelu růstu v Solowově rozpracování, kdy investice na pracovníka se právě rovnají opotřebení kapitálu na pracovníka.',
    kind: 'tf',
    correctTf: 'P',
    modelAnswer: 'PRAVDA (P): Přesná definice stálého stavu v Solowově modelu.',
  },

  // PART 2C: Graphical & Analytical Exam Tasks #16–#19 (14 points total)
  {
    id: 'm2-g16',
    part: 'graph',
    points: 3,
    prompt:
      '16. [3 b.] V modelu IS–LM pro malou otevřenou ekonomiku (plovoucí kurz) provede CB restriktivní monetární politiku (např. prodej dluhopisů / zvýšení repo sazby). Jaký je přesný sled událostí?',
    kind: 'choice',
    options: [
      'LM se posune doleva → tlak na růst r > r_W → příliv kapitálu → APRECIACE měny → pokles čistého vývozu NX → posun IS doleva → výrazný pokles Y při návratu r = r_W.',
      'LM se posune doprava → pokles r → depreciace měny → růst Y.',
      'IS se posune doprava → růst Y a růst úrokové míry r nad r_W natrvalo.',
      'Monetární restrikce v plovoucím kurzu nemá na produkt Y žádný vliv.',
    ],
    correctIndex: 0,
    modelAnswer:
      'Nástroj: např. zvýšení repo sazby, zvýšení PMR nebo prodej cenných papírů. LM vlevo → tlak na r > r_W → příliv kapitálu → apreciace měny → pokles NX → IS vlevo → pokles Y (vyzkoušej si přímo v modulu IS–LM tlačítkem „Skúška #16“!).',
  },
  {
    id: 'm2-g17',
    part: 'graph',
    points: 4,
    prompt:
      '17. [4 b.] Na trhu zapůjčitelných fondů a v grafu funkce čistého vývozu NX(ER): jak se projeví deficit státního rozpočtu krytý prodejem vládních dluhopisů do zahraničí?',
    kind: 'choice',
    options: [
      'Křivka S se posune doprava → pokles r_D → odliv kapitálu → depreciace a růst NX.',
      'Křivka S se posune doleva (záporné veřejné úspory) → tlak na růst r_D > r_W → dovoz kapitálu ze zahraničí → reálná APRECIACE měny (pokles ER) → pokles čistého vývozu NX.',
      'Křivka I se posune doleva → pokles r_D → bez vlivu na NX.',
      'Deficit nemá na trh zapůjčitelných fondů v otevřené ekonomice žádný vliv.',
    ],
    correctIndex: 1,
    modelAnswer:
      'Deficit snižuje národní úspory (S vlevo) → r_D > r_W → zahraniční investoři kupují domácí dluhopisy (příliv kapitálu) → měna reálně apreciuje (ER klesá) → pokles čistého vývozu NX (dvojitý deficit).',
  },
  {
    id: 'm2-g18',
    part: 'graph',
    points: 4,
    prompt:
      '18. [4 b.] Popište 1. a 2. fázi transmisního mechanismu po zvýšení peněžní zásoby (+M) na trhu peněz a dluhopisů:',
    kind: 'choice',
    options: [
      '1. fáze: nedostatek peněz a prodej dluhopisů; 2. fáze: pokles cen dluhopisů a růst úrokové míry.',
      '1. fáze: přebytek skutečných peněžních zůstatků nad Md → nákup dluhopisů; 2. fáze: růst cen dluhopisů (P_B↑) → pokles jejich výnosnosti (r_E = R_E/P_B) a pokles úrokové míry r_N.',
      '1. fáze: okamžitý růst cenové hladiny P; 2. fáze: pokles mezd.',
      '1. fáze: posun LRAS doprava; 2. fáze: zvýšení daní vládou.',
    ],
    correctIndex: 1,
    modelAnswer:
      'Fáze 1: M₁/P > Md → přebytek peněžních zůstatků jde na nákup dluhopisů. Fáze 2: roste poptávka po dluhopisech a jejich cena P_B → klesá výnos r_E = R_E/P_B → klesá nominální úroková míra r_N.',
  },
  {
    id: 'm2-g19',
    part: 'graph',
    points: 3,
    prompt:
      '19. [3 b.] Pokud země disponuje převážně FYZICKÝM kapitálem (klesající výnosy z kapitálu), podle kterého modelu se chová její ekonomický růst a co pro něj platí?',
    kind: 'choice',
    options: [
      'Model endogenního růstu (Y = a·K) — stálý stav neexistuje.',
      'Neoklasický model růstu v Solowově rozpracování — projevují se klesající výnosy z fyzického kapitálu a ekonomika směřuje ke stálému stavu K*/L.',
      'Model IS–LM — produkt roste jen díky zvyšování vládních výdavků G.',
      'Marshall-Lernerův model — růst závisí výhradně na elasticitě dovozu.',
    ],
    correctIndex: 1,
    modelAnswer:
      'Neoklasický model růstu (Solowovo rozpracování): fyzický kapitál má klesající mezní výnosy → konkávní produkční funkce Y/L = f(K/L) a existence stálého stavu, kde s·(Y*/L) = (d+n)·(K*/L).',
  },
]
