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
]
