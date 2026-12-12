export interface ExamQuestion {
  id: string
  topic: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  isTrap?: boolean
}

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q1',
    topic: 'AS–AD',
    question:
      'Čo sa stane s krivkou agregátneho dopytu (AD), ak vzrastie cenová hladina P (ostatné veličiny sa nemenia)?',
    options: [
      'Krivka AD sa posunie doľava.',
      'Krivka AD sa posunie doprava.',
      'Nastane iba pohyb PO krivke AD nahor/doľava (krivka sa neposúva).',
      'Krivka AD sa stane zvislou.',
    ],
    correctIndex: 2,
    explanation:
      'Klasický chyták! Zmena premennej na osi (cenová hladina P) nikdy neposúva krivku — spôsobuje len pohyb PO existujúcej krivke AD. Krivku AD posúvajú zmeny G, T, M, r alebo očakávaní.',
    isTrap: true,
  },
  {
    id: 'q2',
    topic: 'Výmenné kurzy',
    question:
      'Kurz českej koruny v plávajúcom režime sa zmenil z 25,05 CZK/EUR na 24,98 CZK/EUR. Čo sa stalo s korunou?',
    options: [
      'Koruna depreciovala (oslabila).',
      'Koruna apreciovala (posilnila).',
      'Koruna bola devalvovaná.',
      'Koruna bola revalvovaná.',
    ],
    correctIndex: 1,
    explanation:
      'Za 1 EUR dnes treba zaplatiť menej korún (24,98 namiesto 25,05), teda koruna POSILNILA. Keďže ide o plávajúci režim, správny pojem je apreciace.',
    isTrap: true,
  },
  {
    id: 'q3',
    topic: 'Výmenné kurzy',
    question:
      'Ktorý pojem označuje úradné oslabenie domácej meny rozhodnutím centrálnej banky v systéme FIXNÉHO menového kurzu?',
    options: ['Depreciace', 'Devalvace', 'Deflácia', 'Revalvace'],
    correctIndex: 1,
    explanation:
      'Vo fixnom kurzovom režime používame pojmy devalvace (úradné oslabenie) a revalvace (úradné posilnenie). Depreciace a apreciace patria do plávajúceho režimu.',
  },
  {
    id: 'q4',
    topic: 'HDP a HNP',
    question:
      'Výroba nemeckej automobilky v závode na území Českej republiky sa započítava do:',
    options: [
      'Českého HDP (územný princíp).',
      'Nemeckého HDP.',
      'Českého HNP (národný princíp).',
      'Nezapočítava sa do žiadneho ukazovateľa.',
    ],
    correctIndex: 0,
    explanation:
      'HDP (Hrubý domáci produkt) sa riadi územným princípom — meria všetko vyrobené na území štátu bez ohľadu na vlastníka. Zisky nemeckých vlastníkov však vstupujú do nemeckého HNP.',
    isTrap: true,
  },
  {
    id: 'q5',
    topic: 'HDP a HNP',
    question:
      'Mzda českého programátora, ktorý pracuje pre firmu v USA na americkom území, vstupuje do:',
    options: [
      'Českého HDP a amerického HNP.',
      'Amerického HDP a českého HNP.',
      'Len do českého HDP.',
      'Iba do obchodnej bilancie.',
    ],
    correctIndex: 1,
    explanation:
      'Výroba prebehla na území USA (americké HDP), ale realizoval ju český výrobný faktor (české HNP podľa národného princípu).',
  },
  {
    id: 'q6',
    topic: 'Inflácia',
    question:
      'Medziročná miera inflácie klesla z 9 % na 3 %. Ako nazývame tento jav a čo sa deje s cenami v obchodoch?',
    options: [
      'Deflácia — ceny v obchodoch klesajú o 6 %.',
      'Dezinflácia — ceny v obchodoch stále rastú, len pomalším tempom.',
      'Stagflácia — ceny stagnujú a produkt klesá.',
      'Hyperinflácia — ceny rastú nekontrolovane.',
    ],
    correctIndex: 1,
    explanation:
      'Veľmi častý skúškový chyták! Dezinflácia znamená spomalenie tempa inflácie (π je stále kladné, napr. +3 %, takže ceny naďalej rastú). Ceny klesajú až pri deflácii (π < 0 %).',
    isTrap: true,
  },
  {
    id: 'q7',
    topic: 'Nezamestnanosť',
    question: 'Z ktorých dvoch zložiek sa skladá prirodzená miera nezamestnanosti (u*)?',
    options: [
      'Cyklická + sezónna nezamestnanosť',
      'Frikčná + cyklická nezamestnanosť',
      'Frikčná + štrukturálna nezamestnanosť',
      'Dobrovoľná + cyklická nezamestnanosť',
    ],
    correctIndex: 2,
    explanation:
      'Prirodzená miera nezamestnanosti u* je súčtom frikčnej (zmena zamestnania) a štrukturálnej (nesúlad zručností) nezamestnanosti. Cyklická nezamestnanosť je pri Y = Y* nulová.',
  },
  {
    id: 'q8',
    topic: 'Hospodársky cyklus',
    question: 'Aká je štandardná technická definícia hospodárskej recesie?',
    options: [
      'Spomalenie tempa rastu reálneho HDP pod 2 % ročne.',
      'Pokles reálneho HDP najmenej 2 po sebe idúce štvrťroky.',
      'Rast miery nezamestnanosti nad 10 %.',
      'Pokles nominálneho HDP za jeden mesiac.',
    ],
    correctIndex: 1,
    explanation:
      'Technická recesia nastáva pri poklese reálneho HDP najmenej dva po sebe nasledujúce kvartály (medzikvartálne). Spomalenie kladného rastu ešte nie je recesia.',
  },
  {
    id: 'q9',
    topic: 'Fiškálna & Monetárna',
    question: 'Ktoré z nasledujúcich tvrdení obsahuje výhradne nástroje MONETÁRNEJ politiky?',
    options: [
      'Vládne výdavky (G), sadzby DPH a rozpočtový deficit.',
      'Operácie na voľnom trhu, základná úroková sadzba (repo) a povinné minimálne rezervy (PMR).',
      'Dane z príjmu, sociálne transfery a clo.',
      'Vládne investície do infraštruktúry a minimálna mzda.',
    ],
    correctIndex: 1,
    explanation:
      'Monetárnu politiku vykonáva nezávislá centrálna banka (ČNB, ECB) cez úrokové sadzby, operácie na voľnom trhu a PMR. Dane a vládne výdavky (G, T) patria do fiškálnej politiky vlády.',
  },
  {
    id: 'q10',
    topic: 'IS–LM',
    question: 'Čo je podstatou efektu vytláčania (crowding-out) v modeli IS–LM?',
    options: [
      'Zníženie úrokov centrálnou bankou vytláča vládne výdavky.',
      'Fiškálna expanzia (+G) posúva IS doprava, čím zvyšuje úrokovú mieru r a tlmí súkromné investície I.',
      'Rast exportu vytláča domácu spotrebu domácností.',
      'Minimálna mzda vytláča zahraničných pracovníkov.',
    ],
    correctIndex: 1,
    explanation:
      'Pri fiškálnej expanzii bez podpory centrálnej banky rastie dopyt po peniazoch a úroková miera r, čo zdražuje úvery pre firmy a čiastočne vytláča súkromné investície I.',
  },
  {
    id: 'q11',
    topic: 'Magický štvoruholník',
    question: 'Ktoré 4 ciele tvoria tzv. magický štvoruholník hospodárskej politiky?',
    options: [
      'Rast HDP, nízka nezamestnanosť, cenová stabilita (nízka inflácia), vyrovnaná obchodná bilancia.',
      'Rast miezd, vysoký export, nízke dane, silná mena.',
      'Vyrovnaný štátny rozpočet, nízke úroky, vysoké investície, rast populácie.',
      'Rast nominálneho HDP, nulová inflácia, nulová nezamestnanosť, vysoký štátny dlh.',
    ],
    correctIndex: 0,
    explanation:
      'Magický štvoruholník zachytáva 4 základné makroekonomické ciele: primeraný rast reálneho HDP, nízku nezamestnanosť, stabilitu cenovej hladiny a vonkajšiu rovnováhu (bilancia). „Magický“ je preto, že dosiahnuť všetky naraz je takmer nemožné.',
  },
  {
    id: 'q12',
    topic: 'AS–AD',
    question: 'Čo vyvolá v krátkom období negatívny ponukový šok (napr. prudký rast cien ropy a energií)?',
    options: [
      'Posun AD doprava → rast Y aj rast P.',
      'Posun SRAS nahor/doľava → pokles Y a rast P (stagflácia).',
      'Posun SRAS doprava → rast Y a pokles P.',
      'Posun LRAS doprava bez zmeny cien.',
    ],
    correctIndex: 1,
    explanation:
      'Rast výrobných nákladov posúva krátkodobú agregátnu ponuku SRAS nahor/doľava. Výsledkom je stagflácia — kombinácia rastúcej inflácie (P↑) a klesajúceho produktu/rastúcej nezamestnanosti (Y↓).',
  },
  {
    id: 'q13',
    topic: 'HDP a HNP',
    question:
      'Ak bolo Nominálne HDP v Roku 2 rovné 660 mld. € a Reálne HDP rovné 600 mld. €, aký je Deflátor HDP?',
    options: ['90,9', '106,0', '110,0', '160,0'],
    correctIndex: 2,
    explanation:
      'Deflátor HDP = (Nominálne HDP / Reálne HDP) × 100 = (660 / 600) × 100 = 110,0. To znamená 10 % nárast cenovej hladiny oproti základnému roku.',
  },
  {
    id: 'q14',
    topic: 'Výmenné kurzy',
    question: 'Kto najviac ZÍSKAVA pri silnejšej domácej mene (apreciácii CZK voči EUR)?',
    options: [
      'Český exportér predávajúci stroje do Nemecka za eurá.',
      'Český importér a český dovolenkár cestujúci do eurozóny.',
      'Nemecký turista nakupujúci v Prahe.',
      'Nikto, apreciácia poškodzuje exportérov aj importérov rovnako.',
    ],
    correctIndex: 1,
    explanation:
      'Silnejšia koruna zlacňuje nákupy v eurách (import tovarov, energií, zahraničné dovolenky). Naopak český exportér dostane po prepočte z EUR menej korún a stráca cenovú konkurencieschopnosť.',
  },
  {
    id: 'q15',
    topic: 'Výmenné kurzy',
    question:
      'Ak ČNB výrazne zvýši základné úrokové sadzby oproti ECB, aký tlak to spravidla vytvorí na kurz CZK/EUR?',
    options: [
      'Prílev zahraničného kapitálu → tlak na apreciáciu CZK (kurz CZK/EUR klesá).',
      'Odliv kapitálu → tlak na depreciáciu CZK (kurz CZK/EUR rastie).',
      'Kurz sa zmení na fixný.',
      'Úrokové sadzby nemajú na devízový trh žiadny vplyv.',
    ],
    correctIndex: 0,
    explanation:
      'Vyššie domáce úroky zvyšujú atraktivitu korunových aktív pre investorov → prílev kapitálu a vyšší dopyt po CZK → koruna má tendenciu posilňovať (apreciovať).',
  },
  {
    id: 'q16',
    topic: 'Nezamestnanosť',
    question:
      'Aký je tvar dlhodobej Phillipsovej krivky (LRPC) v štandardnom makroekonomickom modeli?',
    options: [
      'Klesajúca priamka — dlhodobý trade-off medzi infláciou a nezamestnanosťou.',
      'Horizontálna priamka na úrovni 2 % inflácie.',
      'Vertikálna priamka na úrovni prirodzenej miery nezamestnanosti u*.',
      'Rastúca krivka.',
    ],
    correctIndex: 2,
    explanation:
      'V dlhom období sa inflačné očakávania prispôsobia skutočnej inflácii a nezamestnanosť sa vždy vracia na svoju prirodzenú mieru u* — dlhodobý trade-off medzi π a u neexistuje.',
  },
  {
    id: 'q17',
    topic: 'Hospodársky cyklus',
    question:
      'Ekonomika sa nachádza na VRCHOLE cyklu, silne sa prehrieva (Y > Y*) a zrýchľuje inflácia. Aká politika je vhodná?',
    options: [
      'Expanzívna fiškálna politika (+G, −T).',
      'Reštriktívna politika (+r, −G, +T) na schladenie dopytu.',
      'Zníženie úrokových sadzieb centrálnou bankou.',
      'Masívne tlačenie peňazí na podporu spotreby.',
    ],
    correctIndex: 1,
    explanation:
      'Proticyklická stabilizačná politika v čase prehriatia vyžaduje reštrikciu — centrálna banka zvyšuje úroky a vláda tlmí deficit, aby skrotila infláciu.',
  },
  {
    id: 'q18',
    topic: 'AS–AD',
    question:
      'Čo sa stane v dlhom období po expanzívnej dopytovej politike (posun AD doprava), ak ekonomika začínala v rovnováhe na LRAS?',
    options: [
      'Produkt Y trvalo vzrastie nad Y* a ceny zostanú rovnaké.',
      'Krivka SRAS sa postupne posunie nahor (rast miezd), produkt Y sa vráti na Y*, ale cenová hladina P zostane trvalo vyššia.',
      'Krivka LRAS sa automaticky posunie doprava k novej AD.',
      'Cenová hladina P klesne pod pôvodnú úroveň.',
    ],
    correctIndex: 1,
    explanation:
      'V dlhom období je reálny produkt určený potenciálom LRAS (Y*). Čistý dopytový stimul pri plnom využití zdrojov vedie v dlhom období iba k vyššej cenovej hladine P.',
  },
  {
    id: 'q19',
    topic: 'HDP a HNP',
    question:
      'Ktorá z nasledujúcich položiek sa NEZAPOČÍTAVA do výdavkovej metódy HDP = C + I + G + (X − M)?',
    options: [
      'Nákup nového firemného nákladného auta.',
      'Výdavky štátu na výstavbu novej diaľnice.',
      'Štátny starobný dôchodok (sociálny transfer) vyplatený dôchodcovi.',
      'Nákup čerstvého pečiva domácnosťou v pekárni.',
    ],
    correctIndex: 2,
    explanation:
      'Transferové platby (dôchodky, prídavky, podpora v nezamestnanosti) len prerozdeľujú dôchodok bez priamej protihodnoty novo vyrobeného statku — do zložky G preto nepatria (prejavia sa až v C, keď ich dôchodca minie).',
    isTrap: true,
  },
  {
    id: 'q20',
    topic: 'Nezamestnanosť',
    question:
      'Čo nastane na konkurenčnom trhu práce, ak štát stanoví minimálnu mzdu (W_min) VÝRAZNE NAD rovnovážnou mzdou (W_E)?',
    options: [
      'Vznikne nedostatok pracovnej sily (prebytok dopytu D_L > S_L).',
      'Vznikne prebytok ponuky práce (S_L > D_L) = nedobrovoľná nezamestnanosť.',
      'Na trhu sa nič nezmení, pretože minimálna mzda je nezáväzná.',
      'Krivka dopytu po práci D_L sa okamžite posunie doprava.',
    ],
    correctIndex: 1,
    explanation:
      'Záväzná minimálna mzda (W_min > W_E) zvyšuje počet ľudí ochotných pracovať (S_L), ale znižuje počet miest, ktoré sú firmy ochotné zaplatiť (D_L). Rozdiel S_L − D_L tvorí nedobrovoľnú nezamestnanosť.',
  },
  // --- Makroekonomie 2 (Prednášky 1–5) ---
  {
    id: 'q21',
    topic: 'Zapožičateľné fondy',
    question:
      'Ak je domáca rovnovážna úroková miera r_D VYŠŠIA než svetová úroková miera r_W (r_D > r_W), otvorená ekonomika sa stáva:',
    options: [
      'Čistým vývozcom kapitálu (odliv kapitálu a depreciácia meny).',
      'Čistým dovozcom kapitálu (prílev zahraničného kapitálu a apreciácia meny).',
      'Uzavretou ekonomikou bez zahraničného obchodu.',
      'Ekonomikou v stálom stave.',
    ],
    correctIndex: 1,
    explanation:
      'Vyšší domáci úrok láka zahraničný kapitál → domáce investície I prevyšujú úspory S → štát sa stáva čistým dovozcom kapitálu, čo tlačí na apreciáciu domácej meny.',
  },
  {
    id: 'q22',
    topic: 'Zapožičateľné fondy',
    question:
      'Ako sa na trhu zapožičateľných fondov prejaví deficit štátneho rozpočtu (G > T)?',
    options: [
      'Zvýšia sa verejné úspory → krivka národných úspor S sa posunie doprava.',
      'Verejné úspory sú záporné → krivka národných úspor S sa posunie doľava a domáca úroková miera r_D rastie.',
      'Krivka investícií I sa posunie doľava a úroková miera klesne.',
      'Deficit nemá na národné úspory žiadny vplyv.',
    ],
    correctIndex: 1,
    explanation:
      'Národné úspory = súkromné úspory + verejné úspory (T − G). Deficit rozpočtu znamená záporné verejné úspory → pokles S (posun vľavo) → rast domácej úrokovej miery r_D.',
  },
  {
    id: 'q23',
    topic: 'Platební bilance',
    question:
      'Kam sa v platební bilanci účtujú dividendy z investícií a mzdy (náhrady zamestnancom) plynúce zo/do zahraničia?',
    options: [
      'Na finančný účet (portfoliové investice).',
      'Na běžný účet do bilance prvotních (primárních) důchodů.',
      'Na běžný účet do bilance druhotních (sekundárních) důchodů.',
      'Na kapitálový účet.',
    ],
    correctIndex: 1,
    explanation:
      'Výnosy z výrobných faktorov práca a kapitál (mzdy, dividendy, úroky) patria do bilance prvotních důchodů na běžném účtu. Běžné transfery patria do druhotních důchodů.',
    isTrap: true,
  },
  {
    id: 'q24',
    topic: 'Platební bilance',
    question:
      'Aký minimálny podiel na hlasovacích právach firmy rozlišuje Přímou zahraniční investici (PZI) od portfoliové investice?',
    options: ['1 %', '5 %', '10 %', '50 %'],
    correctIndex: 2,
    explanation:
      'Podľa metodiky ČNB (2. prednáška) ide o PZI (přímou zahraniční investici) od 10 % podielu na hlasovacích právach; nižší podiel je portfoliová investice.',
  },
  {
    id: 'q25',
    topic: 'Reálny kurz & PPP',
    question:
      'Cenová hladina v ČR je 25× vyššia než v eurozóne a nominálny kurz je E = 26,8 CZK/EUR. Aký je reálny kurz ER = E·(P_f/P_d) a ako je na tom CZK podľa PPP?',
    options: [
      'ER = 1,072 → koruna je podľa PPP podhodnotená (lacná).',
      'ER = 1,072 → koruna je podľa PPP nadhodnotená.',
      'ER = 0,933 → koruna je nadhodnotená.',
      'ER = 1,000 → koruna je presne v parite kúpnej sily.',
    ],
    correctIndex: 0,
    explanation:
      'ER = 26,8 / 25 = 1,072 > 1. V konvencii z prednášky znamená ER > 1 podhodnotenú domácu menu (kurz PPP by bol 25,00 CZK/EUR).',
  },
  {
    id: 'q26',
    topic: 'Reálny kurz & PPP',
    question:
      'Marshall-Lernerova podmienka pre zlepšenie čistého exportu po depreciácii meny znie:',
    options: [
      'ε_X + ε_M < 1',
      'ε_X + ε_M = 1',
      'ε_X + ε_M > 1',
      'ε_X − ε_M = 0',
    ],
    correctIndex: 2,
    explanation:
      'Súčet cenových elasticít vývozu a dovozu musí byť OSTRE VÄČŠÍ než 1 (ε_X + ε_M > 1). Pri rovnosti = 1 sa čistý vývoz nezmení!',
    isTrap: true,
  },
  {
    id: 'q27',
    topic: 'Trh peňazí & Transmisia',
    question:
      'Čo presne vyjadruje pojem „peněžní zůstatky“ v modeli trhu peňazí?',
    options: [
      'Iba papierové bankovky a mince (obeživo Cr).',
      'Peněžní agregát M1 = oběživo + vklady na běžných účtech.',
      'Zlato a devizové rezervy centrálnej banky.',
      'Štátne dlhopisy držané domácnosťami.',
    ],
    correctIndex: 1,
    explanation:
      'Skúškový chyták #14! Peněžní zůstatky = agregát M1 (oběživo + okamžite likvidné vklady na běžných účtech), nie iba bankovky a mince.',
    isTrap: true,
  },
  {
    id: 'q28',
    topic: 'Trh peňazí & Transmisia',
    question:
      'V 2. fáze transmisného mechanizmu po expanzii (+M) ľudia nakupujú dlhopisy, čím rastie ich trhová cena P_B. Čo sa stane s úrokovou mierou (výnosom r_E = R_E / P_B)?',
    options: [
      'Úroková miera rastie spolu s cenou dlhopisov.',
      'Úroková miera klesá (cena a výnos dlhopisu sa pohybujú opačne).',
      'Úroková miera sa nemení.',
      'Dlhopisy prestanú byť obchodovateľné.',
    ],
    correctIndex: 1,
    explanation:
      'Kľúčový vzťah z 3. prednášky: r_E = R_E / P_B. Vyššia nákupná cena dlhopisu P_B pri pevnom výnose R_E znižuje efektívnu úrokovú mieru.',
  },
  {
    id: 'q29',
    topic: 'IS–LM (otvorená)',
    question:
      'V malej otvorenej ekonomike s PLÁVAJÚCIM kurzom a dokonalou mobilitou kapitálu (IS–LM–BP) je najúčinnejšia:',
    options: [
      'Fiškálna politika (monetárna je neúčinná).',
      'Monetárna politika (pôsobí cez zmenu kurzu a NX; fiškálna je vytlačená apreciáciou).',
      'Obe politiky sú úplne neúčinné.',
      'Iba zavedenie dovozných ciel.',
    ],
    correctIndex: 1,
    explanation:
      'Mundell–Fleming (4. prednáška): v plávajúcom kurze je vysoko účinná monetárna politika (cez depreciáciu a NX), zatiaľ čo fiškálnu vytlačí apreciácia. Vo fixnom kurze je to presne naopak!',
    isTrap: true,
  },
  {
    id: 'q30',
    topic: 'Modely rastu',
    question:
      'Čo platí pre stály stav (steady state) v modeli ENDOGÉNNEHO rastu (Y = a·K, prevaha znalostného kapitálu)?',
    options: [
      'Nastáva presne pri k* = 9.',
      'Stály stav neexistuje — ekonomika môže rásť trvalo vďaka pozitívnym externalitám znalostí.',
      'Klesajúce výnosy zastavia rast hneď po prvom roku.',
      'Závisí iba od miery rastu populácie n.',
    ],
    correctIndex: 1,
    explanation:
      'Znalostný kapitál má pozitívne externality a nevykazuje klesajúce výnosy → produkčná aj investičná funkcia sú lineárne, nepretnú priamku opotrebovania a stály stav neexistuje.',
  },
  {
    id: 'q31',
    topic: 'Nezamestnanosť',
    question:
      'Ak miera straty práce s = 2 % a miera nájdenia práce f = 30 %, aká je prirodzená miera nezamestnanosti u*?',
    options: ['2,0 %', '6,25 %', '6,67 %', '15,0 %'],
    correctIndex: 1,
    explanation:
      'u* = s / (s + f) = 2 / (2 + 30) = 2 / 32 = 0,0625 = 6,25 %. Pozor — v menovateli je (s + f), nie iba f!',
    isTrap: true,
  },
  {
    id: 'q32',
    topic: 'Trh peňazí & Transmisia',
    question:
      'Ako sa zmení peňažný multiplikátor mm = (cr + 1) / (cr + rr), ak centrálna banka ZVÝŠI povinnú mieru rezerv (PMR = rr)?',
    options: [
      'Multiplikátor vzrastie.',
      'Multiplikátor klesne (banky môžu požičať menšiu časť vkladov).',
      'Multiplikátor zostane rovnaký.',
      'Multiplikátor sa stane záporným.',
    ],
    correctIndex: 1,
    explanation:
      'Vyššie rr zväčšuje menovateľ zlomku (cr + 1)/(cr + rr) → multiplikátor mm klesá (reštriktívny monetárny nástroj).',
  },
  // --- Ostré chytáky z FP VUT Variant A, B, D, F, G ---
  {
    id: 'q33',
    topic: 'Nezamestnanosť',
    question:
      'Prispievajú tzv. efektívnostné mzdy (efficiency wages) k pružnosti miezd a zníženiu ich strnulosti? (Varianta F)',
    options: [
      'ÁNO — firmy pri recesii mzdy okamžite znižujú.',
      'NIE — efektívnostné mzdy (dobrovoľne nad rovnováhou) naopak zvyšujú strnulosť miezd smerom nadol a vytvárajú štrukturálnu nezamestnanosť.',
      'ÁNO — platia len v uzavretej ekonomike.',
      'Nemajú na trh práce žiadny vplyv.',
    ],
    correctIndex: 1,
    explanation:
      'Chyták z Varianty F! Firmy držia mzdy nad rovnováhou, aby udržali produktivitu a nižšiu fluktuáciu pracovníkov — tým bránia poklesu miezd (zvyšujú strnulosť!).',
    isTrap: true,
  },
  {
    id: 'q34',
    topic: 'Trh peňazí & Transmisia',
    question: 'Čo vyjadruje Fisherova rovnica / Fisherov efekt v modeli trhu peňazí? (Varianta F)',
    options: [
      'Reálna úroková miera = nominálna úroková miera − miera inflácie (r = i − π).',
      'Nominálna úroková miera = reálna úroková miera − miera inflácie.',
      'Reálna miera inflácie = nominálna inflácia − r.',
      'Žiadna z odpovedí nie je správna.',
    ],
    correctIndex: 0,
    explanation:
      'Fisherova rovnica znie i = r + π, teda reálna úroková miera r = i − π. Rast očakávanej inflácie o 1 p.b. zvyšuje v dlhom období nominálnu úrokovú mieru o 1 p.b.',
    isTrap: true,
  },
  {
    id: 'q35',
    topic: 'Modely rastu',
    question:
      'Čo sa stane v Solowovom modeli s úrovňou y* a s DLHODOBÝM tempom rastu y* v novom stálom stave po ZVÝŠENÍ miery úspor s? (Varianta A)',
    options: [
      'Úroveň y* aj dlhodobé tempo rastu v novom stálom stave trvalo vzrastú.',
      'Úroveň y* trvalo vzrastie, tempo rastu vzrastie len DOČASNE počas prechodu, ale v novom stálom stave sa dlhodobé tempo rastu vráti na pôvodnú úroveň (0 bez tech. pokroku).',
      'Úroveň y* klesne a miera opotrebovania d vzrastie.',
      'Nič sa nezmení.',
    ],
    correctIndex: 1,
    explanation:
      'Kľúčový záver Solowovho modelu: vyššie úspory s zvyšujú ÚROVEŇ bohatstva (k*, y*), ale trvalé TEMPO rastu produktu na obyvateľa určuje iba technologický pokrok g!',
    isTrap: true,
  },
  {
    id: 'q36',
    topic: 'Zapožičateľné fondy',
    question:
      'Ako ovplyvní fiškálna expanzia vo VEĽKEJ ZAHRANIČNEJ ekonomike (napr. eurozóna) malú otvorenú domácu ekonomiku v dlhom období? (Varianta B & F)',
    options: [
      'Svetová úroková miera r* klesne, domáce investície vzrastú a čistý export klesne.',
      'Svetová aj domáca úroková miera r* vzrastie → domáce investície klesnú → rastie čistý odliv kapitálu (S − I) → mena depreciuje a čistý export NX RASTIE.',
      'Domáca úroková miera sa nezmení.',
      'Čistý export NX zostane nulový.',
    ],
    correctIndex: 1,
    explanation:
      'Veľká zahraničná ekonomika svojím deficitom znižuje svetové úspory a dvíha svetovú r*. V malej ekonomike rastie r = r*, klesajú investície I, rastie (S − I) a rastie čistý export NX.',
  },
  {
    id: 'q37',
    topic: 'IS–LM (otvorená)',
    question:
      'Aký je dopad protekcionistickej obchodnej politiky (zavedenie ciel alebo kvót) v Mundell–Flemingovom modeli v režime FIXNÝCH kurzov? (Varianta G)',
    options: [
      'Je neúčinná — apreciácia úplne vynuluje rast NX.',
      'Je ÚČINNÁ — IS* sa posunie doprava, CB musí nakupovať devízy (+M → LM* doprava), takže rastie čistý export NX aj rovnovážny produkt Y pri nemennom kurze!',
      'Klesá produkt Y aj čistý export NX.',
      'Kurz musí devalvovať.',
    ],
    correctIndex: 1,
    explanation:
      'Pozor na rozdiel režimov! V plávajúcom kurze protekcionizmus len vyvolá apreciáciu a Y sa nezmení; vo FIXNOM kurze ale centrálna banka rozšíri M (LM* doprava), takže NX aj Y rastú!',
    isTrap: true,
  },
  {
    id: 'q38',
    topic: 'IS–LM (otvorená)',
    question:
      'Ktorá politika je v Mundell–Flemingovom modeli (malá otvorená ek., dokonalá mobilita kapitálu) ÚČINNÁ pri FIXNÝCH kurzoch a ktorá pri FLEXIBILNÝCH kurzoch? (Varianty A, B, D, F)',
    options: [
      'Pri fixných: monetárna; pri flexibilných: fiškálna.',
      'Pri fixných: FIŠKÁLNA (a obchodná); pri flexibilných: MONETÁRNA.',
      'V oboch režimoch sú účinné obe politiky.',
      'V oboch režimoch nie je účinná žiadna politika.',
    ],
    correctIndex: 1,
    explanation:
      'Zlaté pravidlo Mundell–Fleminga: Fixný kurz → fiškálna a protekcionistická politika sú účinné, monetárna je NEÚČINNÁ. Flexibilný kurz → monetárna je vysoko účinná, fiškálna je neúčinná!',
  },
  {
    id: 'q39',
    topic: 'Keynesiánsky kríž',
    question:
      'Čo platí pre hypotézu životného cyklu (Franco Modigliani)? (Varianta D)',
    options: [
      'Spotrebiteľ sa snaží vyhladzovať svoju spotrebu počas celého života na základe celoživotného dôchodku a bohatstva.',
      'Jedinec zvyšuje spotrebu s každým rastom úrokovej sadzby.',
      'Spotreba závisí výhradne od včerajšej mzdy.',
      'Jedinec nikdy nesporí na dôchodok.',
    ],
    correctIndex: 0,
    explanation:
      'Modiglianiho hypotéza životního cyklu vysvetľuje, že domácnosti v produktívnom veku sporia a v starobe čerpajú bohatstvo, aby udržali stabilnú úroveň spotreby po celý život.',
  },
  {
    id: 'q40',
    topic: 'AS–AD',
    question:
      'Ktorý z nasledujúcich javov sa stane v uzavretej ekonomike pri exogénnom ZVÝŠENÍ súkromných investícií (+I) v krátkom období? (Varianta F #7)',
    options: [
      'Krivka SRAS sa posunie doprava → ceny P klesnú a Y vzrastie.',
      'V Keynesiánskom kříži AD nahor, v IS–LM posun IS doprava (Y↑, r↑), na trhu fondov I doprava (r↑) a v AS–AD posun AD DOPRAVA (Y↑, P↑)!',
      'Krivka LM sa posunie doprava a r klesne.',
      'Úroková miera r aj cenová hladina P klesnú.',
    ],
    correctIndex: 1,
    explanation:
      'Rast investičných výdavkov (+I) je v krátkom období dopytový impulz — v AS–AD posúva AD (NIE SRAS!) doprava, takže rastie Y aj P.',
    isTrap: true,
  },
]

