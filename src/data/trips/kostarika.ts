// Kostarika – everything shown on the /kostarika page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/kostarika/01-tukan.jpg';
import gallery2 from '../../assets/photos/kostarika/02-ostrov-plaz.jpg';
import gallery3 from '../../assets/photos/kostarika/03-monteverde-most.jpg';
import gallery4 from '../../assets/photos/kostarika/04-termaly.jpg';
import gallery5 from '../../assets/photos/kostarika/05-ara.jpg';
import gallery6 from '../../assets/photos/kostarika/06-pobrezi.jpg';
import gallery7 from '../../assets/photos/kostarika/07-jugo-de-cana.jpg';
import card from '../../assets/photos/kostarika-sopka.jpg';
import cta from '../../assets/photos/cta/kostarika.jpg';
import hero from '../../assets/photos/kostarika-sopka.jpg';

const trip: Trip = {
  slug: "kostarika",
  listed: true,
  name: "Kostarika",
  title: "V říši tropických pralesů",
  teaser: "Arenal, Manuel Antonio, Monteverde. Příroda, lenochodi a tropické deštné lesy.",
  seo: {
    title: "Kostarika | Skupinový zájezd",
    description: "Deštné pralesy, aktivní sopky a nespočet druhů ptáků. Kostarika — ráj přírody a dobrodružství.",
  },
  days: 16,
  nights: 14,
  price: 94900,
  dates: [
    { label: "28. 1. – 12. 2. 2028", start: "2028-01-28" },
    { label: "10.–25. 3. 2028", start: "2028-03-10" },
  ],
  datesNote: "",
  image: card,
  imageAlt: "Sopka nad tropickým pralesem v Kostarice",
  hero,
  heroAlt: "Sopka nad tropickým pralesem v Kostarice",
  cta,
  ctaAlt: "Sopka nad deštným pralesem v Kostarice",
  ctaPosition: "50% 50%",
  highlights: [
    "Tropický prales Sarapiquí a kakaová farma",
    "Sopka Arenal, visuté mosty a termály",
    "Tyrkysová řeka Río Celeste a mlžný prales Monteverde",
    "NP Corcovado — tapíri, opice, arové a pekari",
    "Drake Bay a šnorchlování u Isla del Caño",
    "Velryby a delfíni u Uvity, pacifické pláže",
  ],
  program: [
    { day: 1, title: "Odlet z Prahy, přílet do San José", text: "Přílet do hlavního města Kostariky, transfer do hotelu a odpočinek. Podle času příletu krátká procházka městem nebo společná večeře s ochutnávkou kostarické kuchyně.\n\nNocleh: San José" },
    { day: 2, title: "Sarapiquí: tropický prales a čokoláda", text: "Odjezd do oblasti Sarapiquí, známé tropickými lesy a mimořádně bohatou biodiverzitou. Návštěva rodinné kakaové farmy a tradiční výroby čokolády. Procházka pralesem s místním průvodcem, pozorování lenochodů, tukanů a žab.\n\nNocleh: Sarapiquí" },
    { day: 3, title: "Sopka Arenal a termální prameny", text: "Přejezd do La Fortuny pod sopkou Arenal. Pěší výlet po stezkách mezi lávovými poli a tropickou vegetací s výhledem na vulkán. Odpoledne relaxace v přírodních termálních pramenech.\n\nNocleh: La Fortuna" },
    { day: 4, title: "Arenal: visuté mosty a noční prales", text: "Ranní procházka po visutých mostech nad tropickým pralesem, pozorování ptáků, opic a dalších zvířat. Odpoledne návštěva vodopádu La Fortuna a koupání. Večer komentovaná procházka pralesem — žáby, hmyz a plazi.\n\nNocleh: La Fortuna" },
    { day: 5, title: "Río Celeste: řeka s neuvěřitelně tyrkysovou vodou", text: "Výlet do národního parku Volcán Tenorio. Trekking tropickým lesem k vodopádu Río Celeste s tyrkysovou vodou. Pozorování vulkanických jevů a místní přírody.\n\nNocleh: Monteverde nebo okolí Tenoria" },
    { day: 6, title: "Monteverde: tajemný mlžný prales", text: "Prohlídka mlžného pralesa Monteverde s místním průvodcem. Epifyta, orchideje, kapradiny a původní horské lesy. Pozorování kolibříků. Odpoledne návštěva místní rodinné farmy zaměřené na kávu.\n\nNocleh: Monteverde" },
    { day: 7, title: "Monteverde: quetzalové a koruny stromů", text: "Ranní pozorování ptactva s možností spatřit vzácného quetzala. Procházka rezervací Curi-Cancha. Odpoledne možnost canopy nebo dalšího přírodovědného programu.\n\nNocleh: Monteverde" },
    { day: 8, title: "Z hor k Tichému oceánu: Uvita", text: "Delší přejezd z Monteverde na jižní pacifické pobřeží. Cestou proměna vegetace od horských mlžných lesů po tropické nížiny. Příjezd do Uvity, odpočinek na pláži a západ slunce nad Pacifikem.\n\nNocleh: Uvita" },
    { day: 9, title: "Uvita: vodopády a oceán", text: "Ranní návštěva vodopádů Nauyaca s možností koupání. Odpoledne národní park Marino Ballena a pláž ve tvaru velrybího ocasu Cola de Ballena. Podle sezóny fakultativní plavba za velrybami a delfíny.\n\nNocleh: Uvita" },
    { day: 10, title: "Mangrovy Sierpe a Drake Bay", text: "Ranní přesun do Sierpe, odkud se vydáme lodí labyrintem mangrovových kanálů. Cestou pozorování krokodýlů, opic a vodního ptactva. Příjezd do Drake Bay, odpoledne procházka pobřežním pralesem.\n\nNocleh: Drake Bay" },
    { day: 11, title: "Corcovado: nejdivočejší Kostarika", text: "Celodenní výprava do NP Corcovado s místním průvodcem. Plavba do sektoru Sirena, pěší safari pralesem — tapíri, opice, arové, pekari. Návrat lodí do Drake Bay.\n\nNocleh: Drake Bay" },
    { day: 12, title: "Isla del Caño: podmořský svět Pacifiku", text: "Plavba k biologické rezervaci Isla del Caño. Šnorchlování v průzračné vodě — tropické ryby, mořské želvy a rejnoci. Odpoledne odpočinek na pláži.\n\nNocleh: Drake Bay" },
    { day: 13, title: "Drake Bay: divoké pláže a tropický prales", text: "Volnější den s procházkou pobřežním pralesem směrem k Playa San Josecito, možností koupání a pozorování zvířat. Alternativně navštivte místní komunitu, noční přírodovědná procházka nebo výlet na kajaku.\n\nNocleh: Drake Bay" },
    { day: 14, title: "Drake Bay – San José", text: "Vnitrostátní přelet do San José. Odpoledne volný program — návštěva místního trhu, nákup kávy a tradičních výrobků nebo společná závěrečná večeře.\n\nNocleh: San José" },
    { day: 15, title: "Odlet do Evropy", text: "Transfer na mezinárodní letiště a odlet do Evropy." },
    { day: 16, title: "Přílet do Prahy", text: "Ukončení zájezdu." },
  ],
  includesTitle: "Cena zahrnuje",
  includes: [
    "leteckou přepravu a letištní poplatky",
    "14 noclehů v hotelech a eco-lodgích se snídaní",
    "3krát obědy",
    "veškeré transfery během okruhu",
    "všechny prohlídky a vstupy dle programu",
    "plavbu na ostrov Isla del Caño včetně šnorchlování",
    "služby česky hovořícího průvodce",
  ],
  excludesTitle: "Cena nezahrnuje",
  excludes: [
    "fakultativní výlety a vstupy",
    "spropitné",
    "cestovní pojištění",
  ],
  gallery: [
    { image: gallery1, alt: "Tukan žlutohrdlý – jeden z nejbarevnějších obyvatel kostarických pralesů.", caption: "Tukan žlutohrdlý – jeden z nejbarevnějších obyvatel kostarických pralesů." },
    { image: gallery2, alt: "Bílé pláže, tyrkysové moře a tropická zeleň tichomořského pobřeží.", caption: "Bílé pláže, tyrkysové moře a tropická zeleň tichomořského pobřeží." },
    { image: gallery3, alt: "Visuté mosty v korunách mlžného lesa Monteverde.", caption: "Visuté mosty v korunách mlžného lesa Monteverde." },
    { image: gallery4, alt: "Termální prameny pod sopkou Arenal – teplá voda uprostřed deštného pralesa.", caption: "Termální prameny pod sopkou Arenal – teplá voda uprostřed deštného pralesa." },
    { image: gallery5, alt: "Ara zelený v letu – setkání, na které se nezapomíná.", caption: "Ara zelený v letu – setkání, na které se nezapomíná." },
    { image: gallery6, alt: "Divoké pobřeží, kde prales sahá až k oceánu.", caption: "Divoké pobřeží, kde prales sahá až k oceánu." },
    { image: gallery7, alt: "Čerstvá šťáva z cukrové třtiny u cesty – každodenní Kostarika zblízka.", caption: "Čerstvá šťáva z cukrové třtiny u cesty – každodenní Kostarika zblízka." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Občané České republiky nepotřebují pro krátkodobou turistickou cestu do Kostariky vízum. Pro vstup je nutný platný cestovní pas a zpáteční letenka nebo doklad o pokračování cesty do jiné země. Imigrační úředník může požadovat také doložení finančních prostředků na pobyt a určuje povolenou délku pobytu. Doporučujeme uložit si kopii pasu odděleně od originálu a mít dostupné potvrzení o ubytování. Při cestě přes další státy je potřeba splnit také jejich tranzitní podmínky. Pokud do Kostariky přijíždíte ze země s výskytem žluté zimnice, může být vyžadováno potvrzení o očkování. Konkrétní požadavky je nutné ověřit podle předchozího pobytu a trasy letu." },
    { title: "Klimatické poměry", text: "Kostarika má tropické podnebí, počasí se však výrazně liší podle oblasti a nadmořské výšky. Na pobřeží bývá celoročně teplo, zatímco v horách a mlžných lesích mohou být rána a večery poměrně chladné. Na tichomořském pobřeží trvá sušší období přibližně od prosince do dubna. Od května do listopadu přibývá deště, často v podobě odpoledních přeháněk. Krajina je v tomto období výrazně zelenější. Karibské pobřeží má odlišný režim: prší zde během celého roku a relativně sušší bývají únor až březen a září až říjen. Do zavazadla patří lehké prodyšné oblečení, nepromokavá bunda, pevná obuv na výlety a teplejší vrstva do hor. S přeháňkou je dobré počítat i v období sucha, zejména při návštěvě deštných a mlžných lesů." },
    { title: "Měna", text: "Místní měnou je kostarický colón (CRC), v množném čísle colones. Americké dolary jsou také běžně přijímány, zejména v turistických oblastech. Pro drobné nákupy doporučujeme mít hotovost v místní měně. Ve většině hotelů, restaurací a větších obchodů lze platit kartou. Na výlety do odlehlejších oblastí a návštěvy menších podniků si však připravte i hotovost. Peníze směňujte v bankách nebo autorizovaných směnárnách. Při platbě v dolarech si předem ověřte použitý kurz a při výběru z bankomatu zkontrolujte poplatky." },
    { title: "Stravování", text: "Kostarická kuchyně je jednoduchá a sytá, založená na rýži, fazolích, zelenině, tropickém ovoci, mase a rybách. Tradiční domácí jídla ochutnáte v malých místních jídelnách, kterým se říká sodas. Typickou snídaní je gallo pinto, směs rýže a fazolí, obvykle podávaná s vejci a dalšími přílohami. K obědu se často servíruje casado — talíř s rýží, fazolemi, salátem, smaženým banánem a masem nebo rybou. Na pobřeží stojí za ochutnání ryby, mořské plody a ceviche, připravované ze syrových ryb marinovaných v citrusové šťávě. Kostarika je známá také svou kávou. Během dne osvěží čerstvé ovocné nápoje, například z ananasu, manga nebo papáji, připravované s vodou či mlékem. Tropické ovoce se objevuje také u snídaně nebo jako jednoduchý dezert." },
  ],
};

export default trip;
