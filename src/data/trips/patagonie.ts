// Patagonie – everything shown on the /patagonie page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/patagonie/01-perito-moreno.jpg';
import gallery2 from '../../assets/photos/patagonie/02-cesta-el-chalten.jpg';
import gallery3 from '../../assets/photos/patagonie/03-fitz-roy-zapad.jpg';
import gallery4 from '../../assets/photos/patagonie/04-parrilla.jpg';
import gallery5 from '../../assets/photos/patagonie/05-lachtani-beagle.jpg';
import gallery6 from '../../assets/photos/patagonie/06-la-boca.jpg';
import gallery7 from '../../assets/photos/patagonie/07-tucnaci-martillo.jpg';
import card from '../../assets/photos/patagonie-perito-moreno.jpg';
import cta from '../../assets/photos/cta/patagonie.jpg';
import hero from '../../assets/photos/patagonie-hero.jpg';

const trip: Trip = {
  slug: "patagonie",
  listed: true,
  name: "Patagonie",
  region: "Argentina",
  title: "Mezi ledovci a Ohňovou zemí",
  teaser: "Od Ohňové země přes ledovce a štíty Fitz Roy až po tango v Buenos Aires.",
  seo: {
    title: "Patagonie | Skupinový zájezd",
    description: "Od Ohňové země přes ledovce a štíty Fitz Roy až po tango v Buenos Aires. 16 dní argentinskou Patagonií v malé skupině.",
  },
  days: 16,
  nights: 13,
  price: 115500,
  dates: [
    { label: "18. 2. – 4. 3. 2028", start: "2028-02-18" },
    { label: "31. 3. – 15. 4. 2028", start: "2028-03-31" },
  ],
  datesNote: "",
  image: card,
  imageAlt: "Ledovec Perito Moreno",
  hero,
  heroAlt: "Fitz Roy při západu slunce nad řekou v patagonské pampě",
  cta,
  ctaAlt: "Ledovec Perito Moreno",
  ctaPosition: "50% 50%",
  heroTextLow: true,
  highlights: [
    "Buenos Aires — kosmopolitní metropole s tangem a San Telmem",
    "Ushuaia — nejjižnější město světa a Tierra del Fuego",
    "Ledovec Perito Moreno — jeden z mála ledovců na světě, který zůstává relativně stabilní",
    "Fitz Roy a Laguna de los Tres — ikonický pohled Patagonie",
    "Cerro Torre a Lago del Desierto — divoká Patagonie",
    "Tučňáci na Isla Martillo a historická estancia Harberton",
  ],
  program: [
    { day: 1, title: "Odlet z Evropy", text: "Odlet do Argentiny." },
    { day: 2, title: "Buenos Aires – historické centrum, San Telmo", text: "Přílet do Buenos Aires. Procházka historickým centrem, návštěva čtvrti San Telmo se starobylým tržištěm a ulicemi plnými tangové atmosféry.\n\nNocleh: Buenos Aires" },
    { day: 3, title: "Buenos Aires – La Boca, Recoleta, Palermo, tango", text: "Barevná čtvrť La Boca, hřbitov Recoleta s hrobkou Evity Perónové, moderní čtvrť Palermo. Večer tango show nebo milonga.\n\nNocleh: Buenos Aires" },
    { day: 4, title: "Přelet do Ushuaie, prohlídka města", text: "Přílet do Ushuaie — nejjižnějšího města světa. Prohlídka města, muzeum, přístav a výhled na hory.\n\nNocleh: Ushuaia" },
    { day: 5, title: "Tierra del Fuego, Beaglův průliv", text: "Národní park Tierra del Fuego, plavba Beaglovým průlivem — stejnou trasou jako Darwin na lodi HMS Beagle.\n\nNocleh: Ushuaia" },
    { day: 6, title: "Isla Martillo, tučňáci, Estancia Harberton", text: "Výlet na ostrov Isla Martillo s kolonií tučňáků magellanských. Návštěva historické estancie Harberton.\n\nNocleh: Ushuaia" },
    { day: 7, title: "Přelet do El Calafate", text: "Přelet do El Calafate, odpočinek nebo procházka u jezera Argentino.\n\nNocleh: El Calafate" },
    { day: 8, title: "Ledovec Perito Moreno, plavba", text: "Návštěva ledovce Perito Moreno — jednoho z nejznámějších ledovců Patagonie a jeden z mála na světě, který si délkou drží relativní rovnováhu. Plavba přímo pod ledovcovou stěnou.\n\nNocleh: El Calafate" },
    { day: 9, title: "El Chaltén, Mirador de los Cóndores", text: "Přejezd do El Chalténu. Trek na Mirador de los Cóndores s prvními výhledem na Fitz Roy.\n\nNocleh: El Chaltén" },
    { day: 10, title: "Fitz Roy, Laguna de los Tres", text: "Náročnější celodenní trek na Lagunu de los Tres pod samotným Fitz Royem (3 405 m). Nejvýznamnější pohled patagonských And. Alternativa: kratší trek na Laguna Capri.\n\nNocleh: El Chaltén" },
    { day: 11, title: "Cerro Torre, Laguna Torre", text: "Trek k Laguně Torre pod špičatým Cerro Torre — impozantní žulová věž tyčící se k nebi. Alternativa: Mirador Torre.\n\nNocleh: El Chaltén" },
    { day: 12, title: "Lago del Desierto, Laguna Huemul", text: "Výlet k jezeru Lago del Desierto a trek na Lagunu Huemul s výhledem na ledovce. Nebo rezervní den podle počasí.\n\nNocleh: El Chaltén" },
    { day: 13, title: "Návrat do El Calafate, patagonská estancia", text: "Přejezd zpět do El Calafate. Odpoledne návštěva patagonské estancie — tradiční ranch s ohništěm a asadem.\n\nNocleh: El Calafate" },
    { day: 14, title: "Přelet do Buenos Aires, volný večer", text: "Přelet do Buenos Aires. Volný večer — poslední tango, steakhouse nebo procházka po Palermě.\n\nNocleh: Buenos Aires" },
    { day: 15, title: "Odlet do Evropy", text: "Transfer na letiště a odlet do Evropy." },
    { day: 16, title: "Přílet do Evropy", text: "Přílet do Evropy. Ukončení zájezdu." },
  ],
  includesTitle: "Cena zahrnuje",
  includes: [
    "leteckou přepravu a letištní poplatky",
    "13x nocleh v hotelech a lodgích se snídáním",
    "3x obědy",
    "veškeré transfery během okruhu",
    "všechny prohlídky a vstupy dle programu",
    "plavbu k tučňákům na Isla Martillo a návštěvu estancie Harberton",
    "služby česky hovořícího průvodce",
  ],
  excludesTitle: "Cena nezahrnuje",
  excludes: [
    "fakultativní výlety a vstupy",
    "spropitné",
    "cestovní pojištění",
  ],
  gallery: [
    { image: gallery6, alt: "Barevné domy a kovové balkony čtvrti La Boca v Buenos Aires.", caption: "Barevné domy a kovové balkony čtvrti La Boca v Buenos Aires." },
    { image: gallery1, alt: "Ledovec Perito Moreno – stěna modrého ledu nad tyrkysovým jezerem Argentino.", caption: "Ledovec Perito Moreno – stěna modrého ledu nad tyrkysovým jezerem Argentino." },
    { image: gallery2, alt: "Cesta do El Chaltén – na obzoru už se tyčí štíty Fitz Roy.", caption: "Cesta do El Chaltén – na obzoru už se tyčí štíty Fitz Roy." },
    { image: gallery3, alt: "Fitz Roy v ohni zapadajícího slunce – okamžik, pro který se do Patagonie jezdí.", caption: "Fitz Roy v ohni zapadajícího slunce – okamžik, pro který se do Patagonie jezdí." },
    { image: gallery5, alt: "Lachtani na skalách v průlivu Beagle u Ushuaie, na samém konci světa.", caption: "Lachtani na skalách v průlivu Beagle u Ushuaie, na samém konci světa." },
    { image: gallery7, alt: "Tučňáci magellanští na ostrově Isla Martillo v průlivu Beagle.", caption: "Tučňáci magellanští na ostrově Isla Martillo v průlivu Beagle." },
    { image: gallery4, alt: "Argentinská parrilla – maso z grilu, chimichurri a večer, který se neodbývá.", caption: "Argentinská parrilla – maso z grilu, chimichurri a večer, který se neodbývá." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Pro cestu do Argentiny potřebují občané České republiky platný cestovní pas. Při turistických pobytech do 90 dnů není do Argentiny vyžadováno vízum. Doporučujeme mít uloženou také kopii pasu odděleně od originálu.\n\nKonkrétní požadavky na doklady, pojištění a celní prohlášení se řídí argentinskými předpisy. Aktuální pokyny obdržíte před odjezdem." },
    { title: "Klimatické poměry", text: "Patagonie je známá proměnlivým počasím a silným větrem. Během jediného dne se může vystřídat slunce, déšť i výrazné ochlazení. Podmínky se liší podle oblasti a nadmořské výšky — západní část je vlhčí, zatímco východní stepi jsou převážně suché. Hlavní období pro poznávací cesty a pěší turistiku trvá přibližně od listopadu do března. Dny jsou dlouhé a teploty příznivější, ani v létě však nelze spoléhat na stálé teplo. Zejména na jihu, v horách a v blízkosti ledovců bývá chladno. Základem výbavy je oblečení ve vrstvách, nepromokavá a větruodolná bunda, pevná obuv, čepice a rukavice. Hodí se také sluneční brýle a opalovací krém. Počasí může ovlivnit plavby i horské výlety, proto je při cestování Patagonií důležitá určitá flexibilita." },
    { title: "Měna", text: "V Argentině se platí argentinským pesem (ARS). Americký dolar (USD) je široce přijímán, zejména v tzv. blue kurzu, který bývá výhodnější než oficiální bankovní kurz.\n\nV turistických městech lze na řadě míst platit kartou. Pro drobné nákupy a pobyt v odlehlých oblastech doporučujeme mít hotovost. Na dostupnost bankomatů mimo města nespoléhejte.\n\nDoporučení ke směně peněz upřesníme před odjezdem podle aktuálních podmínek." },
    { title: "Stravování", text: "Patagonská kuchyně vychází z místních surovin a tradic. Patří k ní jehněčí maso, ryby, mořské plody a lesní ovoce. Po dni stráveném venku přijdou vhod sytá domácí jídla i něco sladkého. Nejznámější specialitou je cordero patagónico, jehněčí pomalu pečené nad otevřeným ohněm. Oblíbené jsou také asado, tradiční grilované maso, a empanadas, plněné taštičky. Podle oblasti můžete ochutnat pstruha, čerstvé mořské plody nebo centollu, kraba ceněného pro své jemné maso. Ze sladkostí stojí za ochutnání dezerty a marmelády z místních bobulí, například calafate, nebo alfajores, sušenky spojené karamelovým krémem dulce de leche. K jídlu se hodí víno či pivo z místních minipivovarů. S každodenním životem je spojené také maté, tradiční nápoj z lístků cesmíny paraguayské." },
  ],
};

export default trip;
