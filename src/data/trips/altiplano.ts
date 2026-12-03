// Altiplano – everything shown on the /altiplano page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/altiplano/01-sanpedrodeatacama2.jpg';
import gallery2 from '../../assets/photos/altiplano/02-purmamarca.jpg';
import gallery3 from '../../assets/photos/altiplano/03-san-pedro-de-atacama-pano.jpg';
import gallery4 from '../../assets/photos/altiplano/04-serrania-del-hornocal.jpg';
import card from '../../assets/photos/bolivie-laguna-plamenaci.jpg';
import cta from '../../assets/photos/cta/altiplano.jpg';
import hero from '../../assets/photos/bolivie-laguna-plamenaci.jpg';

const trip: Trip = {
  slug: "altiplano",
  listed: true,
  name: "Altiplano",
  region: "Argentina · Chile · Bolívie",
  title: "Napříč měsíční krajinou And",
  teaser: "Argentina, Chile a Bolívie. Jujuy, Atacama, Salar de Uyuni a La Paz.",
  seo: {
    title: "Altiplano | Sůl a laguny",
    description: "Sůl a laguny bolivijského Altiplana. Uyuni, flamingos a neuvěřitelná krajina v srdci And.",
  },
  days: 16,
  nights: 14,
  price: 98500,
  dates: [
    { label: "15.–30. 10. 2027", start: "2027-10-15" },
    { label: "26. 11. – 11. 12. 2027", start: "2027-11-26" },
  ],
  datesNote: "",
  image: card,
  imageAlt: "Plameňáci na vysokohorské laguně v Bolívii",
  hero,
  heroAlt: "Plameňáci na vysokohorské laguně v Bolívii",
  cta,
  ctaAlt: "Vikuně u vysokohorské laguny na Altiplanu",
  ctaPosition: "60% 30%",
  highlights: [
    "Hora sedmi barev a pestrobarevná údolí a soutěsky provincie Jujuy v Argentině",
    "Valle de la Luna a gejzíry El Tatio v Atacamě",
    "Salar de Uyuni – největší solná pláň světa",
    "Barevné laguny s plamenáky na bolivijském Altiplanu",
    "Expediční cesta terénními vozy 4×4 divokým Altiplano",
    "La Paz – nejvýše položené hlavní město světa (3 640 m)",
  ],
  program: [
    { day: 1, title: "Odlet z Evropy", text: "Odlet do Argentiny." },
    { day: 2, title: "Salta – Purmamarca", text: "Přílet do Salty, přejezd do Purmamarcy. Hora sedmi barev (Cerro de los Siete Colores), procházka vesnicí a místní tržiště.\n\nNocleh: Purmamarca" },
    { day: 3, title: "Purmamarca – Maimará – Tilcara", text: "Paseo de los Colorados, Maimará a Paleta del Pintor, archeologický komplex Pucará de Tilcara, tradiční řemeslné dílny a místní gastronomie.\n\nNocleh: Purmamarca" },
    { day: 4, title: "Uquía – Humahuaca – Hornocal", text: "Kostel v Uquí, historické centrum Humahuacy, Serranía de Hornocal (Hora čtrnácti barev), návštěva místních komunit.\n\nNocleh: Purmamarca" },
    { day: 5, title: "Salinas Grandes – Paso de Jama – San Pedro de Atacama", text: "Přejezd přes Cuesta de Lipán, solá pláň Salinas Grandes, vysokohorská krajina Puna, hraniční přechod Paso de Jama. Příjezd do San Pedro de Atacama.\n\nNocleh: San Pedro de Atacama" },
    { day: 6, title: "San Pedro de Atacama – Valle de la Luna", text: "Historické centrum San Pedro de Atacama, archeologické nalezitě Pukárá de Quitor, Valle de la Luna, západ slunce nad pouští Atacama.\n\nNocleh: San Pedro de Atacama" },
    { day: 7, title: "Laguny Altiplana – Piedras Rojas", text: "Toconao, Laguna Chaxa a plameňáci, laguny Miscanti a Miñiques, Salar de Talar a Piedras Rojas. Návrat do San Pedro de Atacama.\n\nNocleh: San Pedro de Atacama" },
    { day: 8, title: "Gejzíry El Tatio – Atacama", text: "Brzký odjezd ke gejzírům El Tatio, vysokohorská krajina, vesnice Machuca. Odpoledne odpočinek, možnost astronomického pozorování pouštní oblohy.\n\nNocleh: San Pedro de Atacama" },
    { day: 9, title: "Chile – Bolívie: Laguna Verde – Laguna Colorada", text: "Hraniční přechod Hito Cajón, Laguna Blanca, Laguna Verde, vulkán Licancabur, poušť Salvadora Dalího, termální prameny Polques, geotermální pole Sol de Mañana a Laguna Colorada.\n\nNocleh: Reserva Eduardo Avaroa" },
    { day: 10, title: "Poušť Siloli – barevné laguny", text: "Árbol de Piedra, poušť Siloli, Laguna Honda, Laguna Hedionda, Laguna Cañapa, pozorování plamenáků a vulkanické krajiny.\n\nNocleh: San Juan nebo Villa Candelaria" },
    { day: 11, title: "Salar de Uyuni", text: "Vstup na Salar de Uyuni, ostrov Incahuasi (podle sezónní přístupnosti), solné formace, fotografování na solné pláni, západ slunce.\n\nNocleh: solný hotel" },
    { day: 12, title: "Uyuni a okolí", text: "Colchani, tradiční zpracování soli, hřbitov vlaků, návštěva místních komunit, volnější program v okolí Uyuni.\n\nNocleh: Uyuni" },
    { day: 13, title: "Uyuni – La Paz", text: "Přelet nebo pozemní přesun podle dostupného spojení. Příjezd do La Pazu, odpočinek a procházka centrem.\n\nNocleh: La Paz" },
    { day: 14, title: "La Paz", text: "Historické centrum, Plaza Murillo, Mercado de las Brujas, bazilika San Francisco, lanovky Mi Teleférico, vyhlídky na město a horu Illimani.\n\nNocleh: La Paz" },
    { day: 15, title: "La Paz – odlet do Evropy", text: "Transfer na letiště a odlet do Evropy." },
    { day: 16, title: "Přílet do Evropy", text: "Ukončení zájezdu." },
  ],
  includesTitle: "Cena zahrnuje",
  includes: [
    "leteckou přepravu a letištní poplatky",
    "14 noclehů v hotelech a lodgích se snídaní (v bolivijské části jednodušší ubytování)",
    "3krát obědy",
    "veškeré transfery během okruhu",
    "všechny prohlídky a vstupy dle programu",
    "služby česky hovořícího průvodce (min. 16 osob)",
    "expediční dopravu terénními vozy 4×4 v bolivijské části",
  ],
  excludesTitle: "Cena nezahrnuje",
  excludes: [
    "fakultativní výlety a vstupy",
    "spropitné",
    "cestovní pojištění",
  ],
  gallery: [
    { image: gallery1, alt: "Valle de la Luna nedaleko San Pedra de Atacama.", caption: "Valle de la Luna nedaleko San Pedra de Atacama. Červené skalní útvary, pískové svahy a krajina, která připomíná povrch jiné planety. Jedno z nejpůsobivějších míst chilské pouště Atacama." },
    { image: gallery2, alt: "Andské vesnice ukryté mezi pestrobarevnými horami.", caption: "Andské vesnice ukryté mezi pestrobarevnými horami. Právě cestou takovými místy poznáváme každodenní život na vysokohorské náhorní plošině." },
    { image: gallery3, alt: "Sopečné vrcholy, rudá země a krajina, která připomíná jinou planetu.", caption: "Sopečné vrcholy, rudá země a krajina, která připomíná jinou planetu. Altiplano dokáže překvapit na každém kroku." },
    { image: gallery4, alt: "Andské hory hrají všemi odstíny červené, růžové, zelené a okrové.", caption: "Andské hory hrají všemi odstíny červené, růžové, zelené a okrové. Těžko uvěřit, že takové barvy vytvořila sama příroda." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Občané České republiky nepotřebují pro turistické cesty do Argentiny, Chile ani Bolívie vízum při pobytu do 90 dnů. Je nutný platný cestovní pas; doporučujeme platnost nejméně 6 měsíců po plánovaném návratu. Při překračování hranic mohou být vyžadovány doklady o pokračování cesty, ubytování a dostatečných finančních prostředcích. Dovoz čerstvých potravin, rostlin a živočišných produktů podléhá přísným omezením, zejména v Chile. Doporučujeme převážet pouze osobní věci a všechny požadované položky při celní kontrole deklarovat." },
    { title: "Klimatické poměry", text: "Altiplano se vyznačuje vysokohorským, převážně suchým klimatem, intenzivním slunečním zářením a výraznými teplotními rozdíly mezi dnem a nocí. Denní teploty se podle nadmořské výšky pohybují přibližně mezi 5–25 °C, v noci mohou klesat hluboko pod bod mrazu. Od května do října převládá suché období, zatímco od prosince do března se mohou zejména v Bolívii objevovat vydatnější srážky. Doporučujeme vrstvené oblečení, teplou bundu, čepici, rukavice, pohodlnou turistickou obuv a kvalitní ochranu proti slunci." },
    { title: "Měna", text: "Zájezd prochází třemi zěmi s různými měnami.\n\nV Argentině je místní měnou argentinské peso (ARS). Americký dolar (USD) je široce přijímán, a to i v tzv. blue kurzu. Doplňte si hotovost před odjezdem nebo při příletu.\n\nV Chile platidlem je chilské peso (CLP). Směna USD nebo EUR je běžná ve směnárnách a bankách. V San Pedru de Atacama jsou k dispozici bankomaty.\n\nV Bolívii je měnou boliviano (BOB). USD je široce přijímáno. Hotovost je důležitá zejména v odlehlých oblastech kolem Salar de Uyuni a Reservy Eduardo Avaroa, kde bankomaty nejsou." },
    { title: "Stravování", text: "Kuchyně argentinského, chilského a bolivijského Altiplana vychází z andských tradic a místních surovin. Ochutnáme argentinské empanadas, locro, grilované maso a speciality z lamy, chilské cazuela či pastel de choclo a bolivijské salteñas, quinou a tradiční pokrmy z brambor a kukuřice. Typickými nápoji jsou čaj z koky a místních bylin, které jsou součástí vysokohorské kultury." },
    { title: "Nadmořská výška a náročnost", text: "Cesta vede oblastmi ve výškách přibližně 2 300–5 000 m n. m. Program počítá s postupnou aklimatizací, přesto se mohou objevit příznaky výškové nemoci. Doporučujeme dostatečný pitný režim, omezení alkoholu a první dny bez větší fyzické zátěže. Před cestou je vhodné konzultovat zdravotní stav s lékařem. Zájezd zahrnuje delší přejezdy, pobyt v odlehlých oblastech a místy jednodušší ubytování." },
  ],
};

export default trip;
