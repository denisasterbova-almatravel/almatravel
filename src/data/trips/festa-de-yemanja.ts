// Brazílie – everything shown on the /festa-de-yemanja page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/festa-de-yemanja/01-adobestock-522536806.jpg';
import gallery2 from '../../assets/photos/festa-de-yemanja/02-iguazu-macuco.jpg';
import gallery3 from '../../assets/photos/festa-de-yemanja/03-heibe-rio-1303951-1920.jpg';
import gallery4 from '../../assets/photos/festa-de-yemanja/04-boipeba-bahia.jpg';
import gallery5 from '../../assets/photos/festa-de-yemanja/05-festa-de-yemanja.jpg';
import card from '../../assets/photos/brazilie-boipeba.jpg';
import hero from '../../assets/photos/brazilie-rio-soumrak.jpg';

const trip: Trip = {
  slug: "festa-de-yemanja",
  listed: false,
  name: "Brazílie",
  title: "Vodopády Iguazu, ikonické Rio, odpočinek na pláži a slavnost Festa de Yemanjá",
  teaser: "Mohutné vodopády, ikonické Rio, tropické pláže a barevná slavnost Festa de Yemanjá.",
  seo: {
    title: "Brazílie – vodopády Iguaçu, ikonické Rio a magická Bahia",
    description: "Zájezd do Brazílie s ALMA Travel: vodopády Iguaçu, ikonické Rio de Janeiro, pláže ostrova Boipeba a barevná slavnost Festa de Yemanjá v Salvadoru.",
  },
  days: 15,
  nights: 13,
  price: 89900,
  dates: [
    { label: "22. 1. – 5. 2. 2027", start: "2027-01-22" },
  ],
  datesNote: "Minimální počet účastníků je 8",
  image: card,
  imageAlt: "Pláž na ostrově Boipeba v Bahii",
  hero,
  heroAlt: "Rio de Janeiro a Cukrová homole za soumraku",
  highlights: [
    "Rio de Janeiro — Kristus Spasitel, Cukrová homole, Copacabana",
    "Brazílie – vodopády Iguaçu, ikonické Rio a magická Bahia",
    "Ostrov Boipeba — tropické pláže a příroda",
    "Salvador — afrobrazilská kultura a Pelourinho",
    "15 dní napříč rozmanitou Brazílií",
    "Autentická brazilská kultura, hudba a gastronomie",
  ],
  program: [
    { day: 1, title: "22. 1. | Odlet z Prahy", text: "Odlet z Prahy do Brazílie s přestupem v Riu de Janeiru a pokračování vnitrostátním letem do Foz do Iguaçu.\n\nNocleh: Foz do Iguaçu" },
    { day: 2, title: "23. 1. | Vodopády Iguaçu – argentinská strana", text: "Celodenní návštěva argentinské části národního parku. Projdeme se po stezkách vedoucích přímo nad vodopády a k impozantnímu Ďáblovému chřtánu (Garganta del Diablo), odkud se otevírá jeden z nejúchvatnějších pohledů na celý vodopádový systém.\n\nNocleh: Foz do Iguaçu" },
    { day: 3, title: "24. 1. | Vodopády Iguaçu – brazilská strana a přelet do Ria", text: "Navštívíme brazilskou stranu vodopádů s panoramatickými výhledy na celý systém kaskád a ptačí park Parque das Aves. Následně přelet z Foz do Iguaçu do Ria de Janeira.\n\nNocleh: Rio de Janeiro" },
    { day: 4, title: "25. 1. | Rio de Janeiro – první seznámení s městem", text: "Den věnovaný prvnímu poznávání Ria, jeho pláží a atmosféry. Podle času a energie procházka po Copacabaně nebo Ipanemě.\n\nNocleh: Rio de Janeiro" },
    { day: 5, title: "26. 1. | Rio de Janeiro – ikony města", text: "Socha Krista Spasitele na Corcovado, historická čtvrť Santa Teresa, barevné schody Escadaria Selarón a čtvrť Lapa. Večer pravá brazilská samba.\n\nNocleh: Rio de Janeiro" },
    { day: 6, title: "27. 1. | Rio de Janeiro – Cukrová homole a přelet do Salvadoru", text: "Dopoledne lanovkou na Cukrovou homoli (Pão de Açúcar) a čas na pláži. Odpoledne přelet z Ria do Salvadoru a transfer na ostrov Boipeba.\n\nNocleh: Boipeba" },
    { day: 7, title: "28. 1. | Boipeba – pláže a přírodní bazény", text: "Pláže Cueira a Moreré, přírodní bazény mezi korálovými útesy a čas na koupání a odpočinek.\n\nNocleh: Boipeba" },
    { day: 8, title: "29. 1. | Boipeba – ostrov z jiné perspektivy", text: "Lodí výlet podél pobřeží a mezi mangrovy s návštěvou odlehlých pláží a rybářských vesnic.\n\nNocleh: Boipeba" },
    { day: 9, title: "30. 1. | Boipeba – volný den", text: "Den bez pevného programu k odpočinku, koupání a procházkám.\n\nNocleh: Boipeba" },
    { day: 10, title: "31. 1. | Boipeba – Salvador", text: "Transfer z ostrova do Salvadoru a ubytování. Zbytek dne na seznámení s městem.\n\nNocleh: Salvador" },
    { day: 11, title: "1. 2. | Salvador – historické centrum Pelourinho", text: "Procházka čtvrtí Pelourinho zapsanou na seznamu UNESCO, koloniální architektura a afrobrazilské kulturní dědictví.\n\nNocleh: Salvador" },
    { day: 12, title: "2. 2. | Festa de Yemanjá", text: "Hlavní zážitek cesty: slavnost Festa de Yemanjá ve čtvrti Rio Vermelho, jedné z nejvýznamnějších afro-brazilských tradic.\n\nNocleh: Salvador" },
    { day: 13, title: "3. 2. | Salvador – historické centrum a přelet do Ria", text: "Dopoledne a část odpoledne poznávání historického centra Salvadoru. Večer přelet do Ria de Janeira a ubytování.\n\nNocleh: Rio de Janeiro" },
    { day: 14, title: "4. 2. | Rio de Janeiro – volný den a odlet do Evropy", text: "Volný den na poslední procházku nebo nákupy a odlet do Evropy podle letového řádu." },
    { day: 15, title: "5. 2. | Přílet do Prahy", text: "Přílet do Prahy a zakončení cesty." },
  ],
  includesTitle: "Cesta zájezdu zahrnuje",
  includes: [
    "letenku Praha – Brazílie – Praha v ekonomické třídě včetně odbaveného zavazadla",
    "13× nocleh ve dvoulůžkových pokojích v hotelech kategorie 3* a vyšší a v menších rodinných penzionech (pousadách)",
    "13× snídaně",
    "transfery a místní dopravu dle programu včetně lodní dopravy",
    "českého průvodce po celou dobu zájezdu",
    "pojištění CK proti úpadku",
    "vnitrostátní letenky dle programu",
  ],
  excludesTitle: "Cesta zájezdu nezahrnuje",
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
    { image: gallery4, alt: "Ostrov Boipeba – tropické pláže, palmové háje a tyrkysové vody bahijského pobřeží.", caption: "Ostrov Boipeba – tropické pláže, palmové háje a tyrkysové vody bahijského pobřeží." },
    { image: gallery5, alt: "Festa de Iemanjá – uctění bohyně moře Iemanjá, jedna z nejvýznamnějších afro-brazilských slavností.", caption: "Festa de Iemanjá – uctění bohyně moře Iemanjá, jedna z nejvýznamnějších afro-brazilských slavností." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Pro vstup do Brazílie je nutný cestovní pas platný nejméně 6 měsíců. Občané České republiky nepotřebují pro turistické pobyty do 90 dnů vízum. Doporučujeme mít s sebou kopii cestovního pasu, ideálně i v elektronické podobě. Při vstupu mohou být požadovány zpáteční letenka, potvrzení o ubytování a doklad o dostatečných finančních prostředcích. Dovoz čerstvého ovoce, zeleniny, masa a dalších rostlinných či živočišných produktů podléhá přísným omezením. Bezcelně je povolen dovoz osobních věcí běžné potřeby a elektroniky pro vlastní použití v souladu s celními předpisy. Hotovost přesahující 10 000 USD nebo ekvivalent v jiné měně je nutné při vstupu do země deklarovat." },
    { title: "Klimatické poměry", text: "Brazílie leží převážně v tropickém pásmu, její klima se však výrazně liší podle jednotlivých regionů. Roční období jsou opačná než v Evropě – léto trvá od prosince do března a zima od června do září. Rio de Janeiro má tropické klima s horkými a vlhkými léty, kdy teploty často přesahují 30 °C, a mírnějšími, suššími zimami s teplotami kolem 22–27 °C. Oblast vodopádů Iguaçu je teplá a vlhká po většinu roku, s horkými léty a chladnějšími zimními měsíci. Stát Bahia na severovýchodě země nabízí tropické podnebí s celoročně vysokými teplotami kolem 25–32 °C. Srážky se liší podle oblasti a ročního období, přičemž na pobřeží Bahie může více pršet zejména od dubna do července. Doporučujeme lehké a prodyšné oblečení, pohodlnou obuv, pokrývku hlavy, sluneční brýle, opalovací krém s vysokým ochranným faktorem a repelent. Vhodné je přibalit také lehkou nepromokavou bundu a mikinu pro chladnější večery nebo klimatizované prostory." },
    { title: "Měna", text: "Brazilskou měnou je brazilský real (BRL). Platby kartami Visa a Mastercard jsou velmi rozšířené, a to i v menších obchodech a restauracích. Přesto doporučujeme mít u sebe menší hotovost, zejména na trzích, plážích a ostrovech. Hotovost lze vybírat z bankomatů, ideálně přímo v bankách nebo nákupních centrech. Směna amerických dolarů a eur je možná především ve větších městech a autorizovaných směnárnách. Ceny v turistických částech Rio de Janeira mohou být srovnatelné s evropskými destinacemi, zatímco v menších městech bývají zpravidla nižší. Na odlehlejších ostrovech však mohou být některé služby a produkty dražší kvůli nákladnější dopravě a omezené nabídce." },
    { title: "Stravování nad rámec uvedených snídání", text: "Brazilská kuchyně je velmi rozmanitá a liší se podle jednotlivých regionů. Mezi typické speciality patří feijoada (dušené fazole s masem), churrasco (grilované maso), açaí (osvěžující krém z amazonského ovoce) a bahijské pokrmy jako moqueca (ryby nebo mořské plody dušené v kokosovém mléce) či acarajé (smažené plněné bochánky z fazolového těsta). K oblíbeným nápojům patří čerstvé ovocné šťávy, kokosová voda a tradiční brazilský koktejl caipirinha, připravovaný z cachaçy, limetky, cukru a ledu. Tu rozhodně doporučujeme ochutnat, ideálně na pláži v Riu nebo při západu slunce v Salvadoru." },
  ],
};

export default trip;
