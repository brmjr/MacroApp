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
  // --- Ďalších 20 otázok priamo z prednášok 1–5 a cvičení ---
  {
    id: 'q41',
    topic: 'Základy & Metódy',
    question: 'Aký je rozdiel medzi pozitívnou a normatívnou ekonómiou? (Prednáška 1)',
    options: [
      'Pozitívna ekonómia rieši len rast HDP, normatívna rieši recesiu.',
      'Pozitívna ekonómia popisuje a analyzuje realitu takú, aká je; normatívna dáva hodnotové odporúčania, čo by sa malo urobiť.',
      'Normatívna ekonómia je založená na matematike, pozitívna na politike.',
      'Medzi nimi nie je žiadny rozdiel.',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 1 (slajdy 7–8): Pozitívna = „ako to je“ (testovateľné tvrdenia); Normatívna = „ako by to malo byť“ (hodnotové súdy a odporúčania).',
  },
  {
    id: 'q42',
    topic: 'Základy & Metódy',
    question: 'Čo hovorí Walrasov zákon v modeli všeobecnej rovnováhy trhov? (Prednáška 1)',
    options: [
      'Ak vzrastie cena, klesne dopytované množstvo.',
      'Ak je v sústave n trhov vyčistených (n − 1) trhov, potom je nutne vyčistený aj n-tý trh.',
      'Množstvo peňazí vždy určuje úroveň HDP.',
      'Rovnováha nastáva len pri nulovej inflácii.',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 1 (slajd 13): Vďaka Walrasovmu zákonu stačí v makroekonomickom modeli riešiť (n − 1) trhov — rovnováha na poslednom trhu vyplýva automaticky.',
  },
  {
    id: 'q43',
    topic: 'Základy & Metódy',
    question: 'Čo je podstatou Popperovej teórie falzifikácie vo vede a ekonómii? (Prednáška 1)',
    options: [
      'Každú ekonomickú teóriu možno definitívne dokázať ako 100 % pravdivú.',
      'Žiadna teória nie je nikdy definitívne potvrdená — platí len dovtedy, kým nebola platne vyvrátená (falzifikovaná).',
      'Ekonomické modely nemusia súhlasiť s realitou.',
      'Teória platí len v uzavretej ekonomike.',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 1 (slajd 9): Karl Popper — vedecká teória musí byť vyvrátiteľná (falzifikovateľná) a platí, kým nie je vyvrátená empirickými faktami.',
  },
  {
    id: 'q44',
    topic: 'Trh peňazí & Transmisia',
    question: 'Čo opisuje tzv. „pasca likvidity“ (preference likvidity)? (Prednáška 3)',
    options: [
      'Pri veľmi nízkej úrokovej miere ľudia očakávajú jej budúci rast (pád cien dlhopisov), držia hotovosť a ďalší rast M už neznižuje úroky.',
      'Banky majú príliš vysoké povinné rezervy.',
      'Vláda nemôže vyberať dane v hotovosti.',
      'Domácnosti investujú 100 % príjmov do akcií.',
    ],
    correctIndex: 0,
    explanation:
      'Prednáška 3 (slajd 68): V pasci likvidity nepomôže ani masívne vháňanie peňazí do obehu — monetárna politika stráca účinok cez úrokový kanál.',
    isTrap: true,
  },
  {
    id: 'q45',
    topic: 'Trh peňazí & Transmisia',
    question: 'Čo vyjadruje Cambridgeská rovnica peňazí M = k · P · Q? (Prednáška 3)',
    options: [
      'Poptávku po peniazoch ako podiel k z nominálneho národného dôchodu (P·Q), pričom k = 1/V.',
      'Rovnováhu obchodnej bilancie.',
      'Vzťah medzi nezamestnanosťou a infláciou.',
      'Výpočet stálého stavu v Solowovom modeli.',
    ],
    correctIndex: 0,
    explanation:
      'Prednáška 3 (slajd 46) & Cvičenie 5: Koeficient k (cambridgeský koeficient) je prevrátenou hodnotou rýchlosti obratu peňazí V (k = 1/V) a vyjadruje citlivosť dopytu po peniazoch na dôchodok.',
  },
  {
    id: 'q46',
    topic: 'Trh peňazí & Transmisia',
    question: 'Čo je podstatou „Cantillonovho efektu“? (Prednáška 3)',
    options: [
      'Nové peniaze rovnomerne zvýšia všetky ceny v tú istú sekundu.',
      'Vplyv nových peňazí na ceny a reálnu ekonomiku závisí od toho, do čích rúk sa dostanú ako prvé.',
      'Vyššie dane vždy zvyšujú spotrebu.',
      'Zníženie PMR znižuje peňažnú zásobu.',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 3 (slajd 42): Richard Cantillon ukázal, že peňažná emisia mení relatívne ceny podľa toho, kto nové peníze míňa ako prvý.',
  },
  {
    id: 'q47',
    topic: 'Trh peňazí & Transmisia',
    question: 'Ktorý pojem označuje radikálny monetárny krok (M. Friedman, 1969) na priame naštartovanie inflácie a dopytu „rozdávaním“ novovytlačených peňazí? (Prednáška 4)',
    options: [
      'Efekt vytláčania',
      'Helikoptérový efekt (helikoptérové peniaze)',
      'Walrasov zákon',
      'Parita kúpnej sily',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 4 (slajd 55): Milton Friedman popularizoval myšlienku „helikoptérových peňazí“ ako extrémny spôsob podpory agregátneho dopytu a cenovej hladiny.',
  },
  {
    id: 'q48',
    topic: 'Trh peňazí & Transmisia',
    question: 'Ktoré 3 hlavné kanály monetárnej transmisie uvádza 4. prednáška?',
    options: [
      'Daňový, rozpočtový a colný kanál.',
      'Kanál úrokových sadzieb, kanál menových kurzov a úverový kanál.',
      'Frikčný, štrukturálny a cyklický kanál.',
      'Produkčný, dovozný a populačný kanál.',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 4 (slajd 46): Centrálna banka pôsobí na ekonomiku cez kanál úrokových sadzieb, kanál menových kurzov a úverový kanál.',
  },
  {
    id: 'q49',
    topic: 'IS–LM',
    question: 'Kde v grafe IS–LM leží bod, v ktorom je trh peňazí v rovnováhe, ale na trhu statkov je PREBYTOK PONUKY nad dopytom? (Cvičenie 5.3 — Bod A)',
    options: [
      'Priamo na krivke LM, VPRAVO (nad) krivkou IS.',
      'Priamo na krivke LM, VĽAVO (pod) krivkou IS.',
      'Priamo na krivke IS, nad krivkou LM.',
      'V priesečníku IS a LM.',
    ],
    correctIndex: 0,
    explanation:
      'Cvičenie 5.3: Na krivke LM je trh peňazí v rovnováhe. Napravo/nad krivkou IS je produkt Y príliš vysoký (alebo úrok r príliš vysoký) → prebytok ponuky statkov nad dopytom!',
    isTrap: true,
  },
  {
    id: 'q50',
    topic: 'Keynesiánsky kríž',
    question: 'Prečo autonómne dane T_A znižujú autonómne výdavky A len v pomere (−c · T_A), a nie o celú sumu T_A? (Cvičenie 4)',
    options: [
      'Pretože časť daní by domácnosti aj tak neboli minuli na spotrebu, ale usporili (1 − c).',
      'Pretože dane neovplyvňujú disponibilný dôchodok.',
      'Pretože c je vždy väčšie ako 1.',
      'Pretože dane znižujú iba vládne výdavky G.',
    ],
    correctIndex: 0,
    explanation:
      'Cvičenie 4: Z 1 Kč vyššej dane domácnosti obmedzia spotrebu len o c Kč (zvyšok 1 − c zníži úspory). Preto je daňový multiplikátor slabší než výdajový!',
  },
  {
    id: 'q51',
    topic: 'Keynesiánsky kríž',
    question: 'Ako sa zoradia výdajové multiplikátory 2-, 3- a 4-sektorovej ekonomiky pri rovnakom c (t > 0, m > 0)?',
    options: [
      'α₄ > α₃ > α₂',
      'α₂ > α₃ > α₄ (každý „únik“ — daň t aj dovoz m — zmenšuje multiplikátor)',
      'α₂ = α₃ = α₄',
      'α₃ > α₂ > α₄',
    ],
    correctIndex: 1,
    explanation:
      'Dôchodková daň t a medzný sklon k dovozu m odčerpávajú časť každého prírastku dôchodku mimo domácej spotreby → sklon AD klesá a platí α₂ > α₃ > α₄.',
  },
  {
    id: 'q52',
    topic: 'Zapožičateľné fondy',
    question: 'Čo nastane v malej otvorenej ekonomike (čistý dovozca kapitálu), ak sa krajine zhorší rating na B− a vzrastie riziková prémia ψ? (Cvičenie 1.7)',
    options: [
      'Krajina si požičia zo zahraničia lacnejšie.',
      'Efektívna sadzba rastie na (r_W + ψ) → klesajú domáce investície I, znižuje sa dovoz kapitálu a mena depreciuje.',
      'Svetová bezriziková sadzba r_W klesne na 0 %.',
      'Riziková prémia nemá na zahraničných investorov žiadny vplyv.',
    ],
    correctIndex: 1,
    explanation:
      'Cvičenie 1.7: Zahraniční investori vyžadujú za riziko prirážku ψ (r = r_W + ψ). Ak r_W + ψ dosiahne domácu rovnovážnu r_D, krajina nezíska žiadny zahraničný kapitál!',
  },
  {
    id: 'q53',
    topic: 'Zapožičateľné fondy',
    question: 'Čo označuje pojem „dvojitý deficit“ (twin deficits) v malej otvorenej ekonomike? (Skúška #17)',
    options: [
      'Deficit štátneho rozpočtu zníži národné úspory S → príliv kapitálu → apreciácia meny → vznik schodku obchodnej bilancie (NX < 0).',
      'Súčasný pokles inflácie a nezamestnanosti.',
      'Dva štvrťroky poklesu HDP za sebou.',
      'Súčasný prebytok rozpočtu aj obchodnej bilancie.',
    ],
    correctIndex: 0,
    explanation:
      'Klasická väzba medzi trhom fondov a grafom NX(ER): rozpočtový deficit (S vľavo) vyvolá príliv kapitálu, apreciáciu meny a obchodný deficit.',
  },
  {
    id: 'q54',
    topic: 'AS–AD',
    question: 'Ako odvodíme klesajúcu krivku AD z modelu IS–LM (Keynesov efekt — Cvičenie 5.9)?',
    options: [
      'Rast P znižuje reálnu peňažnú zásobu M/P → LM sa posúva doľava → r rastie → investície a Y klesajú.',
      'Rast P zvyšuje M/P → LM doprava → Y rastie.',
      'Rast P posúva IS doprava → Y rastie.',
      'AD sa nedá odvodiť z IS–LM.',
    ],
    correctIndex: 0,
    explanation:
      'Cvičenie 5.9: Pri fixnej nominálnej M spôsobuje rast cenovej hladiny P pokles reálnej zásoby M/P → posun LM vľavo → vyšší úrok r → pokles Y.',
  },
  {
    id: 'q55',
    topic: 'AS–AD',
    question: 'Prečo pri strnulej nominálnej mzde W = 25 000 Kč spôsobí 2 % deflácia (P: 1,0 → 0,98) pokles zamestnanosti a produktu? (Cvičenie 5.10)',
    options: [
      'Reálna mzda W/P vzrastie na 25 510,2 Kč → práca je pre firmy reálne drahšia → znížia zamestnanosť a produkciu (pohyb nadol po SRAS).',
      'Reálna mzda klesne na 24 500 Kč → firmy najímajú viac ľudí.',
      'Deflácia nemá vplyv na reálnu mzdu.',
      'Nominálna mzda sa okamžite zdvojnásobí.',
    ],
    correctIndex: 0,
    explanation:
      'Cvičenie 5.10: W/P = 25 000 / 0,98 = 25 510,2 Kč. Vyššia reálna mzda pri nižších cenách znižuje dopyt firiem po práci, čo vysvetľuje rastúci sklon SRAS!',
    isTrap: true,
  },
  {
    id: 'q56',
    topic: 'Nezamestnanosť',
    question: 'Ako sa líši „pravdivá (stavová)“ a „jevová“ Phillipsova krivka podľa školy racionálnych očakávaní? (Prednáška 5)',
    options: [
      'Jevová zobrazuje zdanlivú krátkodobú zameniteľnosť (klesajúca), zatiaľ čo pravdivá (stavová) je vertikálna — dopytová stimulácia nefunguje ani v krátkom období.',
      'Obe krivky sú horizontálne.',
      'Pravdivá krivka je rastúca a jevová vertikálna.',
      'Škola racionálnych očakávaní Phillipsovu krivku vôbec nerieši.',
    ],
    correctIndex: 0,
    explanation:
      'Prednáška 5 (slajdy 68–70): Ak subjekty netrpia peňažnou ilúziou a vopred započítajú infláciu do miezd a cien, ani krátkodobý trade-off nefunguje.',
  },
  {
    id: 'q57',
    topic: 'Hospodársky cyklus',
    question: 'Ktorá teória vysvetľuje hospodárske cykly najmä vlnami technologických inovácií a ponukovými šokmi (posuny AS)? (Prednáška 5)',
    options: [
      'Keynesova teória nedostatočného efektívneho dopytu.',
      'Teória reálnych hospodárskych cyklov (Schumpeter, Kydland, Prescott).',
      'Teória politického cyklu (Kalecki).',
      'Merkantilizmus.',
    ],
    correctIndex: 1,
    explanation:
      'Prednáška 5 (slajdy 81, 84): Real Business Cycle (RBC) a Schumpeter spájajú cykly s inováciami a reálnymi ponukovými šokmi na strane AS.',
  },
  {
    id: 'q58',
    topic: 'Modely rastu',
    question: 'Ktorí ekonómovia Chicagskej školy rozpracovali teóriu ľudského kapitálu (investície do vzdelania ako zdroj rastu)? (Prednáška 5)',
    options: [
      'Theodore W. Schultz a Gary Becker.',
      'Irving Fisher a David Hume.',
      'John Maynard Keynes a Paul Samuelson.',
      'Franco Modigliani a Thomas Mun.',
    ],
    correctIndex: 0,
    explanation:
      'Prednáška 5 (slajdy 87–91): T. W. Schultz a nositeľ Nobelovej ceny Gary Becker zaradili vzdelanie a ľudský kapitál medzi kľúčové zdroje ekonomického rastu.',
  },
  {
    id: 'q59',
    topic: 'Modely rastu',
    question: 'Aký je rozdiel medzi efektom vyššej miery úspor (s↑) v Solowovom modeli oproti modelu ENDOGÉNNEHO rastu (AK)?',
    options: [
      'V Solowovom modeli s↑ zvyšuje len ÚROVEŇ y* (dlhodobé tempo rastu ostáva g); v endogénnom modeli s↑ TRVALO zvyšuje aj tempo rastu (s·a − d)!',
      'V oboch modeloch s↑ znižuje HDP.',
      'V Solowovom modeli s↑ trvalo zrýchľuje tempo rastu donekonečna.',
      'V endogénnom modeli nemajú úspory žiadny vplyv.',
    ],
    correctIndex: 0,
    explanation:
      'Zásadný skúškový rozdiel medzi Solowovým a AK modelom: bez klesajúcich výnosov z kapitálu (AK model) zrýchľuje vyššia miera úspor dlhodobé tempo rastu trvalo.',
    isTrap: true,
  },
  {
    id: 'q60',
    topic: 'IS–LM (otvorená)',
    question: 'Porovnaj zavedenie dovozných ciel (protekcionizmu) v Mundell–Flemingovom modeli vo FLEXIBILNOM vs. FIXNOM kurze:',
    options: [
      'V oboch režimoch rovnako zvýši produkt Y.',
      'Vo FLEXIBILNOM kurze je neúčinné (apreciácia zmaže rast NX, Y ostáva rovnaké); vo FIXNOM kurze je ÚČINNÉ (CB rozšíri M → rastie NX aj Y!).',
      'Vo flexibilnom kurze je účinné a vo fixnom neúčinné.',
      'V oboch režimoch spôsobí depreciáciu meny.',
    ],
    correctIndex: 1,
    explanation:
      'Porovnanie Varianty G (fixný kurz → účinné) a Varianty E (flexibilný kurz → neúčinné): presne pre toto je dôležité vždy skontrolovať kurzový režim!',
    isTrap: true,
  },
]

