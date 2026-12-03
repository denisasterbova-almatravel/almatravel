// Peru – everything shown on the /peru page.
// Texts copied from the old Webflow site on 1 Dec 2026.
// Dates: `label` is what the site shows, `start` (YYYY-MM-DD) is used to hide past dates and sort departures.
import type { Trip } from './types';
import gallery1 from '../../assets/photos/peru/01-paracas-peru.jpg';
import gallery2 from '../../assets/photos/peru/02-huacanchina-peru.jpg';
import gallery3 from '../../assets/photos/peru/03-autentico-ceviche-peru.jpg';
import gallery4 from '../../assets/photos/peru/04-cusco.jpg';
import gallery5 from '../../assets/photos/peru/05-titicaca.jpg';
import gallery6 from '../../assets/photos/peru/06-card-peru-2.jpg';
import gallery7 from '../../assets/photos/peru/07-machu-picchu.jpg';
import gallery8 from '../../assets/photos/peru/08-dsc-3139.jpg';
import gallery9 from '../../assets/photos/peru/09-inca-woman-peru.jpg';
import card from '../../assets/photos/peru-machu-picchu.jpg';
import cta from '../../assets/photos/cta/peru.jpg';
import hero from '../../assets/photos/peru-machu-picchu.jpg';

const trip: Trip = {
  slug: "peru",
  listed: true,
  name: "Peru",
  title: "Tajemství říše Inků",
  teaser: "Od tajemných linií Nazca přes jezero Titicaca až k posvátnému Machu Picchu.",
  seo: {
    title: "Peru | Skupinový zájezd",
    description: "Od oceánu až k andským vrcholům. 16 dní s Machu Picchu, Duhovou horou, jezerem Titicaca a autentickým životem Inků.",
  },
  days: 16,
  nights: 14,
  price: 89900,
  dates: [
    { label: "9.–24. 7. 2027", start: "2027-07-09" },
    { label: "3.–18. 9. 2027", start: "2027-09-03" },
    { label: "1.–16. 10. 2027", start: "2027-10-01" },
    { label: "5.–20. 11. 2027", start: "2027-11-05" },
  ],
  datesNote: "",
  image: card,
  imageAlt: "Machu Picchu mezi horskými vrcholy",
  hero,
  heroAlt: "Machu Picchu v ranním světle mezi horami",
  cta,
  ctaAlt: "Ženy v tradičních krojích na incké zdi v Peru",
  ctaPosition: "50% 0%",
  highlights: [
    "Peruánské „Galápag“ — ostrovy Ballestas",
    "Plavba po posvátném jezeru Titicaca",
    "Tajemné linie Nazca z ptačí perspektivy",
    "Výlet do Bolívie – Isla del Sol na jezeru Titicaca",
    "Výstup na Duhovou horu Vinicunca (5 030 m)",
    "Machu Picchu",
  ],
  program: [
    { day: 1, title: "Lima – Paracas", text: "Přílet do Limy a přesun do přímořského městečka Paracas.\n\nNocleh: Paracas" },
    { day: 2, title: "Ostrovy Ballestas – Huacachina – Nazca", text: "Plavba k ostrovům Ballestas, pozorování lachtanů, tučňáků a mořských ptáků. Geoglyf Candelabro, návštěva pouštní oázy Huacachina, fakultativně sandboarding na písečných dunách. Přejezd do Nazky.\n\nNocleh: Nazca" },
    { day: 3, title: "Nazca – Arequipa", text: "Fakultativní vyhlídkový let nad liniemi Nazca. Návštěva pyramidového komplexu Cahuachi, starověkých akvaduktů a tradiční keramické dílny. Noční přejezd do Arequipy.\n\nNocleh: noční přejezd" },
    { day: 4, title: "Arequipa", text: "Prohlídka historického centra Arequipy, kláštera Santa Catalina, místního tržiště a muzea mumie Juanity. Vyhlídky na okolí sopky Misti, Chachani a Pichu Pichu.\n\nNocleh: Arequipa" },
    { day: 5, title: "Altiplano – Sillustani – Puno", text: "Cesta přes andskou náhorní plošinu Altiplano, pozorování alpak a vikuní. Návštěva pohřebních věží Sillustani, tradiční vesnice a oběd u místní rodiny. Příjezd do Puna.\n\nNocleh: Puno" },
    { day: 6, title: "Bolívie – Copacabana – Isla del Sol", text: "Výlet do Bolívie, návštěva poutního města Copacabana a baziliky Panny Marie. Plavba po jezeru Titicaca na bájný Sluneční ostrov Isla del Sol, procházka ostrovem a poznávání místní kultury. Návrat do Puna.\n\nNocleh: Puno" },
    { day: 7, title: "Jezero Titicaca – Uros – Amantaní", text: "Plavba po jezeru Titicaca, návštěva plovoucích rákosových ostrovů Uros a ostrova Amantání. Setkání s místní komunitou, tradiční kultura a výhledy na jezero. Návrat do Puna.\n\nNocleh: Puno" },
    { day: 8, title: "Puno – Pukara – Raqchi – Andahuaylillas – Cusco", text: "Cesta přes Altiplano, návštěva předinckého města Pukara, inckého archeologického komplexu Raqchi s chrámem Wiracochy a kostela v Andahuaylillas, přezdívaného Sixtinská kaple Ameriky. Příjezd do Cusca.\n\nNocleh: Cusco" },
    { day: 9, title: "Duhová hora Vinicunca – Cusco", text: "Celodenní výlet na Duhovou horu Vinicunca, výstup do nadmořské výšky přibližně 5 030 metrů. Večerní procházka historickým centrem Cusca.\n\nNocleh: Cusco" },
    { day: 10, title: "Posvátné údolí Inků – Chinchero – Moray – Maras – Ollantaytambo", text: "Návštěva tradiční tkalcovské dílny v Chinchero, zemědělských teras Moray a solných jezírek Salinas de Maras. Prohlídka historického městečka Ollantaytambo.\n\nNocleh: Ollantaytambo" },
    { day: 11, title: "Machu Picchu", text: "Jízda vlakem údolím řeky Urubamba do Aguas Calientes. Prohlídka legendárního inckého města Machu Picchu. Fakultativně výstup na horu Machu Picchu a návštěva termálních lázní.\n\nNocleh: Aguas Calientes" },
    { day: 12, title: "Ollantaytambo – Cusco", text: "Návrat do Ollantaytambu, návštěva monumentálního inckého chrámového komplexu a pevnosti. Přejezd do Cusca, procházka historickým centrem a náměstím Plaza de Armas.\n\nNocleh: Cusco" },
    { day: 13, title: "Cusco", text: "Prohlídka chrámu Slunce Coricancha, pevnosti Sacsayhuamán, katedrály, náměstí Plaza de Armas, umělecké čtvrti San Blas a slavného kamene s dvanácti rohy. Návštěva místního tržiště.\n\nNocleh: Cusco" },
    { day: 14, title: "Cusco – Lima", text: "Přelet do Limy. Prohlídka historického centra, náměstí Plaza Mayor, katedrály, prezidentského paláce a kláštera San Francisco s katakombami. Návštěva čtvrti Miraflores, vyhlídek na Tichý oceán a lavičky Václava Havla. Ochutnávka ceviche a pisco sour.\n\nNocleh: Lima" },
    { day: 15, title: "Lima – odlet do Evropy", text: "Volný program podle času odletu. Možnost návštěvy muzea, archeologických památek, čtvrti Barranco nebo pobřeží. Odlet do Evropy." },
    { day: 16, title: "Přílet do Prahy", text: "Návrat do České republiky." },
  ],
  includesTitle: "Cena zahrnuje",
  includes: [
    "leteckou přepravu a letištní poplatky",
    "14 noclehů v hotelech se snídaní",
    "veškeré transfery",
    "všechny prohlídky a vstupy dle programu",
    "služby česky hovořícího průvodce",
  ],
  excludesTitle: "Cena nezahrnuje",
  excludes: [
    "fakultativní výlety a vstupy",
    "přelet nad planinou Nazca (30 min.)",
    "spropitné",
    "cestovní pojištění",
  ],
  gallery: [
    { image: gallery1, alt: "Na peruánském pobřeží nás často překvapí, kolik života se odehrává kolem moře.", caption: "Na peruánském pobřeží nás často překvapí, kolik života se odehrává kolem moře. Pelikáni tu čekají na svůj úlovek a rybářské lodě se pomalu vracejí do přístavu." },
    { image: gallery2, alt: "Huacachina – malá oáza uprostřed nekonečných písečných dun.", caption: "Huacachina – malá oáza uprostřed nekonečných písečných dun. Místo, kde se člověk na chvíli zastaví a jen obdivuje, jak neuvěřitelnou krajinu umí Peru nabídnout." },
    { image: gallery3, alt: "Ceviche – jeden ze symbolů peruánské kuchyně.", caption: "Ceviche – jeden ze symbolů peruánské kuchyně. Čerstvá ryba, limetka, chilli a výrazné chutě, které k Peru neodmyslitelně patří. Tohle musíte ochutnat." },
    { image: gallery4, alt: "Cusco, bývalé hlavní město Inků, s červenými střechami a horami v pozadí.", caption: "Cusco, bývalé hlavní město Inků. Koloniální kostely tu stojí na inckých zdech a z úzkých uliček se otevírají výhledy na okolní hory." },
    { image: gallery5, alt: "Na jezeře Titicaca se stále můžete setkat s tradičními plavidly a způsobem života, který je s tímto vysokohorským jezere", caption: "Na jezeře Titicaca se stále můžete setkat s tradičními plavidly a způsobem života, který je s tímto vysokohorským jezerem spojený po generace." },
    { image: gallery6, alt: "Lamy k Andám jednoduše patří.", caption: "Lamy k Andám jednoduše patří. Potkávat je na horských pastvinách, s majestátními vrcholky v pozadí, je jeden z těch drobných okamžiků, které si z Peru odvezete v paměti." },
    { image: gallery7, alt: "Machu Picchu – dávné incké město ukryté vysoko mezi horskými vrcholy.", caption: "Machu Picchu – dávné incké město ukryté vysoko mezi horskými vrcholy. Pohled na jeho kamenné terasy a okolní zelené hory patří k okamžikům, na které se nezapomíná." },
    { image: gallery8, alt: "V amazonské části Peru se nad jílovými stěnami shromažďují pestrobarevní papoušci ara.", caption: "V amazonské části Peru se nad jílovými stěnami shromažďují pestrobarevní papoušci ara. Jejich křik a barevná křídla patří k nejkrásnějším setkáním s místní přírodou." },
    { image: gallery9, alt: "Na peruánských trzích se potkává každodenní život, tradiční textilie a lidé, kteří si uchovávají své zvyky a řemesla.", caption: "Na peruánských trzích se potkává každodenní život, tradiční textilie a lidé, kteří si uchovávají své zvyky a řemesla. Právě taková setkání dávají cestování další rozměr." },
  ],
  info: [
    { title: "Vstupní formality a celní předpisy", text: "Občané České republiky nepotřebují pro turistickou cestu do Peru vízum. Cestovní pas musí být při vstupu platný ještě nejméně šest měsíců. Doporučujeme uložit si jeho kopii odděleně od originálu. Standardní turistický pobyt je 90 dní, konkrétní povolenou délku však určuje imigrační úředník při vstupu. Může požadovat zpáteční či navazující letenku, údaje o ubytování a doložení prostředků na pobyt. Při příletu na mezinárodní letiště se vstup eviduje elektronicky prostřednictvím migrační karty TAM Virtual. Papírový výstupní lístek se zde již nevyplňuje. V elektronickém záznamu si můžete ověřit povolenou délku pobytu. Celní prohlášení se podává, pokud převážíte zboží nebo hodnoty podléhající deklaraci. Potraviny a produkty rostlinného či živočišného původu podléhají zvláštním kontrolám a omezením. Hotovost a příslušné finanční instrumenty v souhrnné hodnotě nad 10 000 USD nebo ekvivalentu v jiné měně je nutné deklarovat; částky nad 30 000 USD nelze tímto způsobem převážet. Z Peru neodvádějte archeólogické nálezy ani předměty chráněného kulturního dědictví. U replik historických předmětů může být vyžadováno potvrzení, že nejde o chráněný originál." },
    { title: "Klimatické poměry", text: "Počasí v Peru se výrazně liší podle oblasti a nadmořské výšky. Během jedné cesty zažijete pobřežní poušť, chladné Andy i tropické prostředí. Na středním a jižním pobřeží včetně Limy prší jen málo. Od prosince do března bývá tepleji a slunečněji, zatímco v peruánské zimě je častá nízká oblačnost, mlha a vysoká vzdušná vlhkost. Severní pobřeží je teplější. V Andách, kam patří Cusco i oblast jezera Titicaca, se střídají slunečné dny s chladnými nocemi. Ve vyšších polohách mohou teploty klesnout pod bod mrazu. Sušší období obvykle trvá od dubna do října, více srážek přichází od listopadu do března. Amazonie je po většinu roku horká a velmi vlhká. Déšť se může objevit kdykoli, i v sušších měsících. Na cestu proto doporučujeme oblečení ve vrstvách, teplou bundu do hor a lehkou nepromokavou vrstvu." },
    { title: "Měna", text: "Místní měnou je peruánský sol (PEN), který se dělí na 100 céntimos. Pro běžné výdaje doporučujeme platit v solech a mít u sebe také menší bankovky a mince. Americké dolary přijímají některé hotely, restaurace a obchody, nelze na ně však spoléhat všude. Dolary i eura můžete směnit v bankách nebo autorizovaných směnárnách. Ve městech a turistických centrech jsou dostupné bankomaty. Před výběrem si ověřte poplatek a nabízený kurz. Přesto na řadě míst zaplatíte kartou, na trhy, drobné nákupy a pobyt v odlehlejších oblastech si připravte hotovost v místní měně." },
    { title: "Stravování", text: "Peruánská kuchyně propojuje původní andské tradice se španělskými, čínskými a japonskými vlivy. Její rozmanitost odráží celou zemi — od ryb a mořských plodů na pobřeží přes brambory a quinou v Andách až po tropické ovoce v Amazonii. K nejznámějším pokrmům patří ceviche: čerstvá syrová ryba marinovaná v limetkové šťávě s cibulí, chilli a koriandrem. Oblíbené je také lomo saltado, restované hovězí maso se zeleninou, hranolky a rýží, nebo anticuchos, grilované špízy tradičně připravované z hovězího srdce. V andských oblastech můžete ochutnat cuy, pečené či smažené mořče, které patří k místním slavnostním jídlům. Z nealkoholických nápojů stojí za ochutnání chicha morada z fialové kukuřice, obvykle s ovocem a kořením. Nejznámějším koktejlem je pisco sour z vinného destilátu pisco, limetkové šťávy, cukrového sirupu a vaječného bílého, doplněný několika kapkami bitters." },
  ],
};

export default trip;
