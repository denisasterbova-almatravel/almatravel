// Kolumbie – everything shown on the /kolumbie page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/kolumbie/01-adobestock-477054614.jpg';
import gallery2 from '../../assets/photos/kolumbie/02-inspiration-colombia.jpg';
import gallery3 from '../../assets/photos/kolumbie/03-inspiration-colombia.jpg';
import gallery4 from '../../assets/photos/kolumbie/04-coffee.jpg';
import gallery5 from '../../assets/photos/kolumbie/05-tjjebanez-colombia-10168674-1920.jpg';
import gallery6 from '../../assets/photos/kolumbie/06-makalu-colombia-3529275.jpg';
import gallery7 from '../../assets/photos/kolumbie/07-cartagena.jpg';
import card from '../../assets/photos/kolumbie-palenquera.jpg';
import cta from '../../assets/photos/cta/kolumbie.jpg';
import hero from '../../assets/photos/kolumbie-cocora.jpg';

const trip: Trip = {
  slug: "kolumbie",
  listed: true,
  name: "Kolumbie",
  title: "Od kávových plantáží po koloniální města",
  teaser: "Kávové haciendy, barevná města, tropická příroda a rytmus karibského pobřeží.",
  seo: {
    title: "Kolumbie | Skupinový zájezd",
    description: "Barevná Cartagena, kavárny v horách a nejlepší káva na světě. Kolumbie vás překvapí.",
  },
  days: 15,
  nights: 13,
  price: 84900,
  dates: [
    { label: "7.–21. 1. 2028", start: "2028-01-07" },
    { label: "7.–21. 7. 2028", start: "2028-07-07" },
  ],
  datesNote: "",
  image: card,
  imageAlt: "Prodavačka ovoce v barevných šatech v Cartageně",
  hero,
  heroAlt: "Údolí Cocora s voskovými palmami",
  cta,
  ctaAlt: "Ostrůvek v tyrkysovém Karibském moři",
  ctaPosition: "50% 50%",
  highlights: [
    "Bogota, lanovka Monserrate a zlaté muzeum",
    "Solná katedrála Zipaquirá a národní park",
    "Kávové farmy Eje Cafetero — UNESCO",
    "Medellín – Comuna 13 a lanovka Metrocable",
    "Guatapé a monolit El Peñol — 740 schodů",
    "Cartagena de Indias a karibské pláže NP Tayrona",
  ],
  program: [
    { day: 1, title: "Příjezd do Bogoty", text: "Přílet do Bogoty, přivítání českým delegátem na letišti a transfer do hotelu. Ubytování a odpočinek.\n\nNocleh: Bogota" },
    { day: 2, title: "Prohlídka Bogoty", text: "Lanovkou na horu Monserrate (3 150 m) s výhledem na celé město, místní tržiště a ochutnávka lokálních produktů. Procházka po Bolívarově náměstí a malebné čtvrti La Candelaria.\n\nNocleh: Bogota" },
    { day: 3, title: "Zipaquirá a jezero Guatavita", text: "Výlet do Zipaquirá – unikátní solná katedrála v podzemním solném dole. Po obědě kráterové jezero Guatavita obklopené svěží zelení.\n\nNocleh: Bogota" },
    { day: 4, title: "Eje Cafetero – Salento", text: "Přesun do oblasti kávové osy Eje Cafetero (UNESCO). Ubytování v Salento a prohlídka místních památek.\n\nNocleh: Salento" },
    { day: 5, title: "Valle de Cocora – voskové palmy", text: "Terénními vozy „Jeepy Willis“ do údolí Valle de Cocora. Trek k voskovým palmám — národní strom Kolumbie, který dorůstá až 70 metrů.\n\nNocleh: Salento" },
    { day: 6, title: "Medellín – termální lázně", text: "Cesta do Medellínu se zastávkou v termálních lázních Santa Rosa de Cabal. Večer ochutnávka medellínského rumu.\n\nNocleh: Medellín" },
    { day: 7, title: "Medellín – Pueblito Paisa, Botero, Comuna 13", text: "Skanzen Pueblito Paisa, Plaza Botero se sochami slavného rodáka, lanovka Metrocable s výhledem na město. Návštěva Comuna 13 — příběh problémové čtvrti, která se změnila díky umění.\n\nNocleh: Medellín" },
    { day: 8, title: "Guatapé a El Peñol", text: "Výlet do Guatapé — nejbarevnějšího města světa. Výšlap na žulový monolit El Peñol (220 metrů, 740 schodů) s panoramatem jezerní krajiny.\n\nNocleh: Medellín" },
    { day: 9, title: "Přelet do Cartageny de Indias", text: "Přelet do Cartageny de Indias na pobřeží Karibiku. Prohlídka pevnosti San Felipe, barevných náměstí, katedrály, inkvizitního paláce a historického centra.\n\nNocleh: Cartagena" },
    { day: 10, title: "Islas del Rosario – šnorchlování", text: "Celodenní výlet rychlým člunnem na korálové souostroví Islas del Rosario se šnorchlováním.\n\nNocleh: Cartagena" },
    { day: 11, title: "Santa Marta – karibský ráj", text: "Přesun do Santa Marty. Ubytování a odpočinek na karibských plážích. Z pláže lze za dobré viditelnosti pozorovat vrcholky hor v NP Sierra Nevada.\n\nNocleh: Santa Marta" },
    { day: 12, title: "Národní park Tayrona", text: "Celodenní výlet do NP Tayrona — nádherné karibské pláže a prales.\n\nNocleh: Santa Marta" },
    { day: 13, title: "Volný program, pláže", text: "Poslední den ve znamení volného programu a relaxace na karibských plážích.\n\nNocleh: Santa Marta" },
    { day: 14, title: "Odlet do Bogoty a do Evropy", text: "Odlet do Bogoty a navázující odlet do Evropy." },
    { day: 15, title: "Přílet do Evropy", text: "Přílet do Evropy. Ukončení zájezdu." },
  ],
  includesTitle: "Cena zahrnuje",
  includes: [
    "leteckou přepravu a letištní poplatky",
    "13 noclehů v hotelech se snídaní",
    "3krát obědy",
    "veškeré transfery během okruhu",
    "všechny prohlídky a vstupy dle programu",
    "služby česky hovořícího průvodce (min. 16 osob)",
    "šnorchlování na korálovém souostroví Islas del Rosario",
  ],
  excludesTitle: "Cena nezahrnuje",
  excludes: [
    "fakultativní výlety a vstupy",
    "spropitné",
    "cestovní pojištění",
  ],
  gallery: [
    { image: gallery1, alt: "Majestátní voskové palmy, zelené horské svahy a mlžná údolí v srdci kolumbijských And.", caption: "Majestátní voskové palmy, zelené horské svahy a mlžná údolí v srdci kolumbijských And." },
    { image: gallery2, alt: "Karibské pobřeží – tyrkysová moře, palmové pláže a rytmus Cartageny.", caption: "Karibské pobřeží – tyrkysová moře, palmové pláže a rytmus Cartageny." },
    { image: gallery3, alt: "Barvy, tradice a karibská kultura v ulicích historické Cartageny.", caption: "Barvy, tradice a karibská kultura v ulicích historické Cartageny." },
    { image: gallery4, alt: "Kávové plantáže – vůn pražené kávy a tradice pěstování v kávovém trojúhelníku.", caption: "Kávové plantáže – vůn pražené kávy a tradice pěstování v kávovém trojúhelníku." },
    { image: gallery5, alt: "Kolumbie je rájem kolibříků a jedním z nejpestřejších míst pro pozorování tropického ptactva.", caption: "Kolumbie je rájem kolibříků a jedním z nejpestřejších míst pro pozorování tropického ptactva." },
    { image: gallery6, alt: "Podzemní katedrála soli v Zipaquirá – mimořádné dílo vytesané hluboko pod zemským povrchem.", caption: "Podzemní katedrála soli v Zipaquirá – mimořádné dílo vytesané hluboko pod zemským povrchem." },
    { image: gallery7, alt: "Barevné koloniální fasády, květinami zdobené balkony a úzké uličky Cartageny.", caption: "Barevné koloniální fasády, květinami zdobené balkony a úzké uličky Cartageny. Město, kde se prolíná historie s temperamentem Karibiku." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Občané České republiky nepotřebují pro turistickou cestu do Kolumbie do 90 dnů vízum. Potřebný je platný cestovní pas; podle doporučení MZV ČR počítejte s platností ještě nejméně šest měsíců při vstupu. Imigrační úředník může požadovat zpáteční či navazující letenku a doložení prostředků na pobyt. Konkrétní povolenou délku pobytu stanovuje při vstupní kontrole. Před příletem i odletem doporučujeme vyplnit bezplatný elektronický formulář Check-Mig, který usnadňuje imigrační kontrolu. Vyplňuje se v rozmezí 72 hodin až jedné hodiny před cestou. Potvrzení si uložte do telefonu. Doporučujeme mít kopii pasu odděleně od originálu a dostupné údaje o ubytování. Požadavky týkající se očkování proti žluté zimnici je potřeba ověřit podle navštívených oblastí a případného pokračování do dalších zemí." },
    { title: "Klimatické poměry", text: "Počasí v Kolumbii ovlivňuje především nadmořská výška a poloha jednotlivých oblastí. Na karibském pobřeží bývá celoročně horké, Medellín a kávová oblast mají mírnější podnebí, zatímco vysoko položená Bogotá je chladnější, zejména ráno a večer. Místo čtyř ročních období se střídají suché a deštivější měsíce. V mnoha andských oblastech bývá méně srážek od prosince do března a během července a srpna. Deštivější období obvykle přichází na jaře a na podzim, jeho průběh se však mezi regiony liší. V Amazonii a na tichomořském pobřeží je potřeba počítat s vysokou vlhkostí a častým deštěm. Na cestu doporučujeme lehké oblečení do teplých oblastí, teplejší vrstvu do hor a nepromokavou bundu. Při poznávacím okruhu se mohou teploty mezi jednotlivými zastávkami výrazně měnit." },
    { title: "Měna", text: "Místní měnou je kolumbijské peso (COP), označované také symbolem $. Ceny s tímto symbolem proto obvykle znamenají pesos, nikoli americké dolary. Ve městech a turistických centrech lze v řadě hotelů, restaurací a obchodů platit kartou. Pro trhy, drobné nákupy a pobyt na venkově doporučujeme mít také hotovost v pesos, ideálně v menších bankovkách. Peníze směňujte v bankách nebo autorizovaných směnárnách. Před výběrem z bankomatu zkontrolujte poplatky a při platbě kartou volte účtování v kolumbijských pesos místo nabízeného přepočtu do korun." },
    { title: "Stravování", text: "Kolumbijská kuchyně je pestrá a liší se podle regionu. V horských oblastech převládají sytné polévky, maso, brambory a fazole, na pobřeží ryby, mořské plody, kokos a banány na vaření. Napříč zemí se setkáte s arepas, kukuřičnými plackami podávanými samostatně, jako příloha nebo s náplní. K nejznámějším jídlům patří bandeja paisa, bohatý talíř s masem, fazolemi, rýží, vejcem, avokádem a dalšími přílohami. Pro Bogotu je typické ajiaco, hustá polévka z několika druhů brambor s kuřecím masem a kukuřicí. Na menší hlad se hodí empanadas, smažené plněné taštičky. Kolumbie je proslulá kávou, kterou stojí za to ochutnat přímo v pěstitelských oblastech. Oblíbené jsou také čerstvé ovocné šťávy — vedle manga a marakuji můžete vyzkoušet lulo nebo guanábanu. Místní ovoce nabízí chutě, se kterými se doma běžně nesetkáte." },
  ],
};

export default trip;
