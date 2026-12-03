// Brazílie – everything shown on the /to-nejlepsi-z-brazilie page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/to-nejlepsi-z-brazilie/01-adobestock-522536806.jpg';
import gallery2 from '../../assets/photos/to-nejlepsi-z-brazilie/02-iguazu-macuco.jpg';
import gallery3 from '../../assets/photos/to-nejlepsi-z-brazilie/03-heibe-rio-1303951-1920.jpg';
import gallery4 from '../../assets/photos/to-nejlepsi-z-brazilie/04-boipeba-bahia.jpg';
import samba from '../../assets/photos/to-nejlepsi-z-brazilie/04-samba.jpg';
import card from '../../assets/photos/brazilie-prales.jpg';
import cta from '../../assets/photos/cta/brazilie.jpg';
import hero from '../../assets/photos/brazilie-prales-hero.jpg';

const trip: Trip = {
  slug: "to-nejlepsi-z-brazilie",
  listed: true,
  name: "Brazílie",
  title: "Vodopády Iguaçu, ikonické Rio a magická Amazonie",
  teaser: "Monumentální vodopády, pulzující Rio, tajemství amazonského pralesa a tropický ráj Ilha Grande.",
  seo: {
    title: "To nejlepší z Brazílie",
    description: "Brazílie – vodopády Iguaçu, ikonické Rio a magická Amazonie. 15 dní s Riem de Janeiro, Amazonií a ostrovem Ilha Grande.",
  },
  days: 15,
  nights: 13,
  price: 93800,
  dates: [
    { label: "10.–24. 4. 2027", start: "2027-04-10" },
    { label: "20. 11. – 4. 12. 2027", start: "2027-11-20" },
  ],
  datesNote: "Termíny jsou zatím plánované.",
  image: card,
  imageAlt: "Tropický prales v Brazílii z ptačí perspektivy",
  hero,
  heroAlt: "Brazilský deštný prales z ptačí perspektivy",
  cta,
  ctaAlt: "Socha Krista Spasitele nad Riem při východu slunce",
  ctaPosition: "50% 50%",
  highlights: [
    "Rio de Janeiro — Kristus Spasitel, Cukrová homole, Copacabana",
    "Vodopády Iguaçu — zázrak přírody z obou stran",
    "Amazonie — Manaus a pralesní lodge",
    "Ilha Grande — tropické pláže a lodní výlety",
    "15 dní napříč rozmanitou Brazílií",
    "Autentická brazilská kultura, hudba a gastronomie",
  ],
  program: [
    { day: 1, title: "Odlet z Prahy – Foz do Iguaçu", text: "Odlet z Prahy do Brazílie. Po příletu do Foz do Iguaçu transfer do hotelu, ubytování a odpočinek po cestě.\n\nNocleh: Foz do Iguaçu" },
    { day: 2, title: "Vodopády Iguaçu – argentinská strana", text: "Celodenní návštěva argentinské části národního parku Iguaçu. Procházky po horním a dolním okruhu, odkud se otevírají výhledy na jednotlivé vodopády. Hlavním zážitkem je Ďáblovo hrdlo (Garganta del Diablo), nejmohutnější část vodopádů, kterou lze pozorovat z vyhlídkové lávky.\n\nNocleh: Foz do Iguaçu" },
    { day: 3, title: "Vodopády Iguaçu – brazilská strana a ptačí park", text: "Návštěva brazilské strany vodopádů, která nabízí panoramatické výhledy na celý systém kaskád. Procházka po vyhlídkové stezce s několika zastávkami. Následně návštěva Parque das Aves, tropického ptačího parku, kde uvidíme tukany, ary a řadu dalších druhů ptáků.\n\nNocleh: Foz do Iguaçu" },
    { day: 4, title: "Foz do Iguaçu – Manaus", text: "Transfer na letiště a přelet do Manausu, hlavního města brazilského státu Amazonas. Po příletu transfer do hotelu a ubytování. Podle času příletu možnost krátké procházky po městě.\n\nNocleh: Manaus" },
    { day: 5, title: "Manaus – amazonská lodge", text: "Po snídani odjezd z Manausu a pokračování lodí do amazonské lodže. Ubytování a oběd. Odpoledne první výlet do okolí, plavba po řece a pozorování místní přírody.\n\nNocleh: amazonská lodge" },
    { day: 6, title: "Amazonie – poznávání pralesa", text: "Procházka tropickým pralesem s místním průvodcem, který nás seznámí s jeho rostlinami a živočichy. Odpoledne další výlety podle programu lodže, například pozorování ptactva nebo tradiční lov piraní.\n\nNocleh: amazonská lodge" },
    { day: 7, title: "Amazonie – život na řece", text: "Den věnovaný poznávání amazonské přírody. Plavby po řece a jejích přítocích, pozorování ptactva a dalších živočichů. Večer možnost výpravy lodí za pozorováním kajmanů.\n\nNocleh: amazonská lodge" },
    { day: 8, title: "Amazonie – Manaus – Rio de Janeiro", text: "Po snídani návrat z lodže do Manausu a transfer na letiště. Přelet do Rio de Janeira. Po příletu transfer do hotelu na Copacabaně a ubytování.\n\nNocleh: Rio de Janeiro" },
    { day: 9, title: "Rio de Janeiro – Kristus Spasitel a historické centrum", text: "Výjezd na horu Corcovado k soše Krista Spasitele, odkud se otevírá jeden z nejkrásnějších výhledů na Rio de Janeiro. Poté návštěva čtvrti Santa Teresa, známé svými historickými domy a úzkými uličkami. Pokračování k barevným Selarónovým schodům, metropolitní katedrále a do historického centra města.\n\nNocleh: Rio de Janeiro" },
    { day: 10, title: "Rio de Janeiro – Cukrová homole a samba", text: "Výjezd lanovkou na Cukrovou homoli (Pão de Açúcar), odkud se otevírá panoramatický výhled na záliv Guanabara, pláže a okolní hory. Odpoledne volný čas na Copacabaně nebo Ipanemě. Večer návštěva některého z tradičních podniků s živou sambou.\n\nNocleh: Rio de Janeiro" },
    { day: 11, title: "Rio de Janeiro – Ilha Grande", text: "Soukromý transfer z Ria na pobřeží Costa Verde a následná plavba lodí na ostrov Ilha Grande. Ubytování v pousadě ve Vila do Abraão. Odpoledne volný čas na procházku po vesnici a odpočinek u moře.\n\nNocleh: Ilha Grande" },
    { day: 12, title: "Ilha Grande – pláž Lopes Mendes", text: "Výlet na pláž Lopes Mendes, která patří k nejkrásnějším plážím Brazílie. Dlouhá písečná pláž je lemovaná tropickou vegetací a zůstává téměř nedotčená zástavbou. Přístup je kombinací lodní dopravy a pěší procházky lesem. Čas na koupání a odpočinek.\n\nNocleh: Ilha Grande" },
    { day: 13, title: "Ilha Grande – lodní výlet kolem ostrova", text: "Celodenní lodní výlet podél pobřeží Ilha Grande. Zastávky v menších zátokách a na plážích, které jsou přístupné především z moře. Koupání, odpočinek a možnost poznat další části ostrova.\n\nNocleh: Ilha Grande" },
    { day: 14, title: "Ilha Grande – Rio de Janeiro – odlet do Prahy", text: "Ranní plavba na pevninu a soukromý transfer na mezinárodní letiště v Rio de Janeiru. Odlet do Evropy." },
    { day: 15, title: "Přílet do Prahy", text: "Přílet do Prahy a ukončení cesty." },
  ],
  includesTitle: "Cena zahrnuje",
  includes: [
    "letenku Praha – Brazílie – Praha v ekonomické třídě včetně odbaveného zavazadla",
    "4 vnitrostátní letenky dle programu",
    "13× nocleh ve dvoulůžkových pokojích v hotelech kategorie 3+* a vyšší a v menších rodinných penzionech (pousadách)",
    "13× snídaně",
    "transfery a místní dopravu dle programu včetně lodí dopravy",
    "českého průvodce po celou dobu zájezdu",
    "pojištění CK proti úpadku",
  ],
  excludesTitle: "Cena nezahrnuje",
  excludes: [
    "balíček vstupů dle programu: 120 USD / osoba",
    "cestovní pojištění (doporučujeme pojištění včetně storna zájezdu)",
    "příplatek za jednolůžkový pokoj",
    "stravování mimo uvedené snídaně",
    "osobní výdaje a případné spropitné",
  ],
  gallery: [
    { image: gallery1, alt: "Monumentální vodopády Iguaçu jsou jedním z nejúchvatnějších přírodních divů Jižní Ameriky.", caption: "Monumentální vodopády Iguaçu jsou jedním z nejúchvatnějších přírodních divů Jižní Ameriky." },
    { image: gallery2, alt: "Zblízka pod vodopády – nezapomenutelný zážitek na řece Iguaçu.", caption: "Zblízka pod vodopády – nezapomenutelný zážitek na řece Iguaçu." },
    { image: gallery3, alt: "Kristus Spasitel nad městem – ikonická silueta Ria při východu slunce.", caption: "Kristus Spasitel nad městem – ikonická silueta Ria při východu slunce." },
    { image: samba, alt: "Brazilská samba – hudba, rytmus a energie samby, neodmyslitelná součást brazilské kultury.", caption: "Brazilská samba – hudba, rytmus a energie samby, neodmyslitelná součást brazilské kultury." },
    { image: gallery4, alt: "Ostrov Boipeba – tropické pláže, palmové háje a tyrkysové vody bahijského pobřeží.", caption: "Ostrov Boipeba – tropické pláže, palmové háje a tyrkysové vody bahijského pobřeží." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Pro vstup do Brazílie je nutný cestovní pas platný nejméně 6 měsíců. Občané České republiky nepotřebují pro turistické pobyty do 90 dnů vízum. Doporučujeme mít s sebou kopii cestovního pasu, ideálně i v elektronické podobě. Při vstupu mohou být požadovány zpáteční letenka, potvrzení o ubytování a doklad o dostatečných finančních prostředcích. Dovoz čerstvého ovoce, zeleniny, masa a dalších rostlinných či živočišných produktů podléhá přísným omezením. Bezcelně je povolen dovoz osobních věcí běžné potřeby a elektroniky pro vlastní použití v souladu s celními předpisy. Hotovost přesahující 10 000 USD nebo ekvivalent v jiné měně je nutné při vstupu do země deklarovat." },
    { title: "Klimatické poměry", text: "Brazílie leží převážně v tropickém pásmu, její klima se však výrazně liší podle jednotlivých regionů. Roční období jsou opačná než v Evropě – léto trvá od prosince do března a zima od června do září. Rio de Janeiro má tropické klima s horkými a vlhkými léty, kdy teploty často přesahují 30 °C, a mírnějšími, suššími zimami s teplotami kolem 22–27 °C. Oblast vodopádů Iguaçu je teplá a vlhká po většinu roku, s horkými léty a chladnějšími zimními měsíci. Doporučujeme lehké a prodyšné oblečení, pohodlnou obuv, pokrývku hlavy, sluneční brýle, opalovací krém s vysokým ochranným faktorem a repelent. Vhodné je přibalit také lehkou nepromokavou bundu a mikinu pro chladnější večery nebo klimatizované prostory." },
    { title: "Měna", text: "Brazilskou měnou je brazilský real (BRL). Platby kartami Visa a Mastercard jsou velmi rozšířené, a to i v menších obchodech a restauracích. Přesto doporučujeme mít u sebe menší hotovost, zejména na trzích, plážích a ostrovech. Hotovost lze vybírat z bankomatů, ideálně přímo v bankách nebo nákupních centrech. Směna amerických dolarů a eur je možná především ve větších městech a autorizovaných směnárnách. Ceny v turistických částech Rio de Janeira mohou být srovnatelné s evropskými destinacemi, zatímco v menších městech bývají zpravidla nižší. Na odlehlejších ostrovech však mohou být některé služby a produkty dražší kvůli nákladnější dopravě a omezené nabídce." },
    { title: "Stravování", text: "Brazilská kuchyně je velmi rozmanitá a liší se podle jednotlivých regionů. Mezi typické speciality patří feijoada (dušené fazole s masem), churrasco (grilované maso) a açaí (osvěžující krém z amazonského ovoce). K oblíbeným nápojům patří čerstvé ovocné šťávy, kokosová voda a tradiční brazilský koktejl caipirinha, připravovaný z cachaçy, limetky, cukru a ledu. Tu rozhodně doporučujeme ochutnat, ideálně na pláži v Riu." },
  ],
};

export default trip;
