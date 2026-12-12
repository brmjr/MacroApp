export interface ProverkaQuestion {
  id: number
  question: string
  options: [string, string, string, string, string]
  correctIndex: number
  explanation: string
  isTrap?: boolean
}

/**
 * Všech 20 otázek z "Prověrka znalostí z Makroekonomie 1" (PDF.js viewer.pdf)
 */
export const MAKRO1_PROVERKA: ProverkaQuestion[] = [
  {
    id: 1,
    question: 'Který zákon platí pro nabídku a co říká?',
    options: [
      'zákon rostoucí nabídky, říká: s růstem poptávaného množství zboží roste jeho nabídka',
      'zákon klesající nabídky, říká: s růstem ceny nabízené množství zboží klesá',
      'zákon rostoucí nabídky, říká: s růstem ceny roste nabízené množství zboží',
      'zákon klesající nabídky, říká: s růstem nabízeného množství klesá jeho cena',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 2,
    explanation:
      'Zákon rostoucí nabídky: s růstem ceny roste nabízené množství zboží (ceteris paribus) — proto má nabídková křivka kladný sklon.',
  },
  {
    id: 2,
    question:
      'Necenové faktory způsobují posun křivek do růstu nebo poklesu. Který z uvedených faktorů způsobí posun křivky agregátní poptávky (AD) do poklesu?',
    options: [
      'růst cenové hladiny',
      'podpora spotřeby ze strany státu',
      'růst výrobních nákladů',
      'zvýšení úrokových sazeb z úvěrů',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 3,
    explanation:
      'Zvýšení úrokových sazeb zdražuje úvěry, tlumí investice i spotřebu → posun AD vlevo (do poklesu). Růst cenové hladiny je cenový faktor (pohyb po křivce) a růst výrobních nákladů posouvá AS, nikoli AD.',
  },
  {
    id: 3,
    question: 'Co je to čtyř-sektorová ekonomika?',
    options: [
      'ekonomika, ve které figuruje soukromý a veřejný sektor zastoupený domácnostmi, firmami a státem',
      'jedná se o malou uzavřenou ekonomiku',
      'jedná se o otevřenou ekonomiku, zastoupenou sektory domácnosti, firmy, stát a zahraničí',
      've které figurují čtyři hlavní výrobní sektory: zemědělství, průmysl, spotřební sektor a služby',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 2,
    explanation:
      'Čtyř-sektorová ekonomika je otevřená ekonomika se sektory: domácnosti (C), firmy (I), stát (G) a zahraničí (NX = X − M).',
  },
  {
    id: 4,
    question: 'Model AS–AD je modelem:',
    options: [
      'vývoje reálného produktu v čase',
      'makroekonomické rovnováhy',
      'ekonomického růstu',
      'nákupního chování',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 1,
    explanation:
      'Model AS–AD zachycuje makroekonomickou rovnováhu (priesečník agregátní poptávky AD a agregátní nabídky AS určuje rovnovážný produkt Y a cenovou hladinu P).',
  },
  {
    id: 5,
    question: 'Čím se čistí trh od přebytečné nabídky a poptávky?',
    options: [
      'státními regulacemi',
      'změnou vyráběného množství',
      'změnou ceny',
      'necenovými faktory',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 2,
    explanation:
      'Tržní mechanismus odstraňuje přebytek či nedostatek změnou ceny (při přebytku cena klesá, při nedostatku cena roste k rovnovážné ceně).',
  },
  {
    id: 6,
    question:
      'Následující text je definicí čeho? „Je celková peněžní hodnota všech finálních statků a služeb vyprodukovaných za dané období (nejčastěji 1 rok) výrobními faktory v národním hospodářství (na území daného státu), bez ohledu na to, jsou-li výrobní faktory vlastněny občany státu nebo cizinci.“',
    options: [
      'Hrubý národní produkt',
      'Národní důchod',
      'Produkční funkce státu',
      'Ekonomický blahobyt',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 4,
    explanation:
      'POZOR CHYTÁK! Uvedený text je přesná definice Hrubého DOMÁCÍHO produktu (HDP — územní princip). V možnostech a)–d) je ale jen Hrubý NÁRODNÍ produkt (HNP), takže správná odpověď je e)!',
    isTrap: true,
  },
  {
    id: 7,
    question: 'Agregátní poptávku je možné vyjádřit jako:',
    options: [
      'sumu výdajů všech ekonomických subjektů po finálním zboží a službách',
      'sumu důchodů, která je v ekonomice k dispozici',
      'sumu veškeré produkce vyprodukované v národním hospodářství',
      'sumu všech uskutečněných transakcí v ekonomice',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 0,
    explanation:
      'Agregátní poptávka (AD = C + I + G + NX) představuje celkové plánované výdaje všech ekonomických subjektů na finální zboží a služby.',
  },
  {
    id: 8,
    question: 'Čím se projevuje stát, který je považován za hospodářsky stabilní?',
    options: [
      'má přirozenou míru nezaměstnanosti, produkt na úrovni potenciálního produktu, nulovou inflaci, vyrovnanou platební bilanci',
      'má vysokou zaměstnanost, nízkou inflaci, vysokou úroveň a růst reálného produktu, vyrovnanost vývozu a dovozu',
      'stabilní úroveň HDP, má vyrovnaný státní rozpočet, klesající cenovou hladinu, fixní měnový kurz',
      'má nízkou nezaměstnanost, vysoké tempo růstu HDP, dezinflaci, pevný měnový kurz',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 1,
    explanation:
      'Magický čtyřúhelník hospodářské stability vyžaduje vysokou zaměstnanost, nízkou (nikoli nulovou!) inflaci, růst reálného produktu a vyrovnanost zahraničního obchodu.',
    isTrap: true,
  },
  {
    id: 9,
    question: 'Čím se od sebe liší křivky krátkodobé a dlouhodobé agregátní nabídky modelu AS–AD?',
    options: [
      'cenovou elasticitou',
      'cenovými faktory',
      'krátkodobá pracuje s nominálním a dlouhodobá s reálným produktem',
      'počtem zahrnutých ekonomických sektorů',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 0,
    explanation:
      'Dlouhodobá agregátní nabídka (LRAS) je dokonale cenově neelastická (vertikální na úrovni Y*), zatímco krátkodobá (SRAS) je rostoucí (cenově elastičtější díky strnulosti mezd/cen).',
  },
  {
    id: 10,
    question: 'Vyberte správnou definici inflace:',
    options: [
      'růst cenové hladiny; pokles hodnoty a množství peněz',
      'pokles kupní síly obyvatelstva; růst cen statků a služeb',
      'růst všeobecné cenové hladiny v čase; pokles kupní síly peněz',
      'zdražování zboží v důsledku růstu peněžní zásoby; měřeno jako přírůstek indexu spotřebitelských cen',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 2,
    explanation:
      'Inflace je definována jako opakovaný růst všeobecné cenové hladiny v čase, což se současně projevuje jako pokles kupní síly peněžní jednotky.',
  },
  {
    id: 11,
    question: 'Trh práce je:',
    options: [
      'místo, kde zaměstnavatelé (na straně poptávky) a ekonomicky aktivní obyvatelstvo (na straně nabídky) vzájemně jednají o mzdě, pracovní době a dalších smluvních podmínkách práce',
      'místo, kde se střetává nabídka práce, kterou tvoří sektory firmy a stát, s poptávkou po práci, kterou tvoří sektor domácnosti',
      'místo, kde se obchoduje se základními výrobními faktory',
      'místo, kde nabídku tvoří všichni zaměstnavatelé ve státě a poptávku veškeré obyvatelstvo státu',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 0,
    explanation:
      'Na trhu práce tvoří NABÍDKU práce ekonomicky aktivní obyvatelstvo (domácnosti) a POPTÁVKU po práci tvoří zaměstnavatelé (firmy a stát).',
  },
  {
    id: 12,
    question: 'Trh práce je vyčištěn (v rovnováze):',
    options: [
      'pokud nabídka práce se vyrovná s poptávkou po práci, a zároveň v ekonomice nevzniká žádná nezaměstnanost',
      'když všichni práceschopní obyvatelé státu mají práci',
      'při rovnovážné mzdě a nezaměstnanosti na úrovni přirozené míry nezaměstnanosti',
      'pokud nabídka práce s poptávkou po práci se střetává při minimální mzdě',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 2,
    explanation:
      'Ani na vyčištěném trhu práce není nulová nezaměstnanost — v rovnováze (při rovnovážné mzdě) je nezaměstnanost na úrovni přirozené míry (frikční + strukturální).',
  },
  {
    id: 13,
    question: 'Současné peníze:',
    options: [
      'jsou peníze s nuceným oběhem, jsou kryté aktivními úvěry a dluhopisy ve správě centrální banky',
      'jsou bankovky a mince, jsou vázané na zlato a zlatem kryté',
      'jsou hotovostní a bezhotovostní peníze a jsou nekryté',
      'představují peněžní agregát M3, který je garantován bankovním systémem',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 0,
    explanation:
      'Moderní fiat peníze jsou peníze s nuceným oběhem (zákonné platidlo bez vnitřní hodnoty zlata), v rozvaze centrální banky jsou však kryty jejími aktivy (úvěry, dluhopisy, devizové rezervy).',
  },
  {
    id: 14,
    question: 'Pokud dvě po sobě následující čtvrtletí klesá výkon ekonomiky, ekonomika se dostává do:',
    options: [
      'hospodářské krize',
      'deflace',
      'nezaměstnanosti',
      'recese',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 3,
    explanation:
      'Technická definice recese: pokles reálného HDP dvě po sobě následující čtvrtletí.',
  },
  {
    id: 15,
    question: 'Co je to obchodní bilance?',
    options: [
      'účetní výkaz státu zachycující veškeré obchodní transakce mezi domácí ekonomikou a zahraničím',
      'výkaz vývozu a dovozu zboží a služeb mezi domácí ekonomikou a zahraničím',
      'účetní výkaz státu, který se skládá z běžného, kapitálového a finančního účtu',
      'podúčet běžného účtu platební bilance, na kterém se účtuje vývoz a dovoz zboží',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 3,
    explanation:
      'Pozor na rozdíl: obchodní bilance zachycuje pouze ZBOŽÍ (je podúčtem běžného účtu platební bilance). Zboží + služby dohromady se nazývají výkonová bilance.',
    isTrap: true,
  },
  {
    id: 16,
    question:
      'Pokud aktuální měnový kurz CZK ku EUR se změnil z 25,05 Kč za 1 EUR na 24,98 Kč za 1 EUR, potom CZK:',
    options: [
      'devalvovala',
      'depreciovala',
      'apreciovala',
      'revalvovala',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 2,
    explanation:
      'Za 1 EUR zaplatíme méně korun (24,98 < 25,05) → koruna posílila. V plovoucím režimu jde o apreciaci.',
    isTrap: true,
  },
  {
    id: 17,
    question: 'Pokud centrální banka uplatňuje expanzivní monetární politiku, potom:',
    options: [
      'peněžní zásoba klesá, úroková míra ve státě roste, domácí měna posiluje',
      'peněžní zásoba roste, úroková míra ve státě klesá, domácí měna oslabuje',
      'zvyšuje povinnou míru bankovních rezerv a prodává cenné papíry',
      'nakupuje cenné papíry, zvýší diskontní sazbu, oslabí domácí měnu',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 1,
    explanation:
      'Expanzivní monetární politika zvyšuje peněžní zásobu M → klesá úroková míra r → odliv kapitálu vede k oslabení (depreciaci) domácí měny.',
  },
  {
    id: 18,
    question:
      'Který z nástrojů hospodářské stabilizační politiky ovlivňuje úroveň agregátní poptávky prostřednictvím státních příjmů a výdajů?',
    options: [
      'fiskální politika',
      'monetární politika',
      'vnější obchodní a měnová politika',
      'důchodová politika',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 0,
    explanation:
      'Fiskální (rozpočtová) politika ovlivňuje AD pomocí vládních výdajů (G), transferů (TR) a daní (T).',
  },
  {
    id: 19,
    question:
      'Běžně údaje o inflaci uvádí míru inflace vyjádřenou prostřednictvím kterého cenového indexu?',
    options: [
      'deflátoru HDP',
      'indexu spotřebitelských cen',
      'indexu cen výrobců',
      'není nutné specifikovat, o který index se jedná, všechny indexy vykazují stejnou hodnotu míry inflace',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 1,
    explanation:
      'Standardní statisticky uváděná spotřebitelská inflace se měří pomocí indexu spotřebitelských cen (CPI).',
  },
  {
    id: 20,
    question: 'V které situaci je vhodné použít expanzivní monetární zásah?',
    options: [
      'ekonomika je přehřátá',
      'ekonomika se potýká s nákladovou inflací',
      'ekonomika se odrazila od dna',
      'ekonomika je ve fázi, kdy reálný produkt je na úrovni potenciálního produktu',
      'ani jedna z odpovědí není správná',
    ],
    correctIndex: 4,
    explanation:
      'DALŠÍ VELKÝ CHYTÁK! V přehřátí (a) i na Y* (d) je expanze škodlivá, při nákladové inflaci (b) jen zhorší inflaci, a když se ekonomika už odrazila od dna (c), expanze dorazí se zpožděním až do budoucí konjunktury! Správně je tedy e) — vhodná je v recesi (během poklesu).',
    isTrap: true,
  },
]
