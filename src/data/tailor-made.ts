// Content for "Dovolená na míru" and "Itineráře na míru".
import vino from '../assets/photos/mendoza-vinice.jpg';
import patagonie from '../assets/photos/patagonie-motorky.jpg';
import kava from '../assets/photos/kolumbie/04-coffee.jpg';
import atacama from '../assets/photos/atacama-hvezdy.jpg';
import pantanal from '../assets/photos/pantanal-jaguar.jpg';
import foto from '../assets/photos/kuarup.jpg';
import sLetenky from '../assets/photos/sluzby/letenky.jpg';
import sUbytovani from '../assets/photos/sluzby/ubytovani.jpg';
import sProgram from '../assets/photos/sluzby/program.jpg';
import sTransfery from '../assets/photos/sluzby/transfery.jpg';
import sZazitky from '../assets/photos/sluzby/lokalni-zazitky.jpg';
import sPodpora from '../assets/photos/sluzby/podpora.jpg';

// "Pro inspiraci" – trip ideas.
export const ideas = [
  { title: 'Za vínem pod Andy', text: 'Mendoza, Malbec a vinice pod věčným sněhem And.', image: vino, alt: 'Vinice pod zasněženými Andami' },
  { title: 'Patagonie na dvou kolech', text: 'Na motorce po legendární Ruta 40.', image: patagonie, alt: 'Motorkáři na silnici pod štíty Fitz Roy v Patagonii' },
  { title: 'Za vůní kolumbijské kávy', text: 'Kávové plantaže Eje Cafetero.', image: kava, alt: 'Pěstitel s čerstvě sklizenou kávou' },
  { title: 'Pod hvězdami Atacamy', text: 'Poušť, noční obloha a astronomie.', image: atacama, alt: 'Mléčná dráha nad nočním obzorem pouště Atacama' },
  { title: 'Na stopě divočiny', text: 'Pantanal a Amazonie.', image: pantanal, alt: 'Jaguár v Pantanalu' },
  { title: 'S fotoaparátem za výjimečným', text: 'Fotografické expedice — Kuarup a další.', image: foto, alt: 'Tradiční zápas huka-huka během obřadu Kuarup v brazilském Xingu' },
];

// "Jak funguje cestování na míru" – icon: line icon path (24×24) shown above each step.
export const steps = [
  { icon: 'M4 5h16v11H9l-5 4Z M8 9.5h8 M8 12.5h5', text: 'Napište nám, kam chcete cestovat a co byste rádi zažili.' },
  { icon: 'M4 6h16v14H4Z M4 10h16 M8 3v5 M16 3v5 M8 14h3', text: 'Společně probereme vaše přání, termín a rozpočet.' },
  { icon: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2Z M9 4v14 M15 6v14', text: 'Navrhneme vám cestu na míru a doladíme ji podle vašich představ.' },
  { icon: 'M5 8h14v12H5Z M9 8V5h6v3 M5 13h14', text: 'Zajistíme vše domluvené, předáme vám pokyny a budeme vám k dispozici i během cesty.' },
];

// "O co se postaráme"
export const services = [
  { title: 'Letenky', image: sLetenky, alt: 'Křídlo letadla nad oblaky a zasněženou sopkou', text: 'Vybereme vhodné spojení a pohlídáme, aby na sebe jednotlivé lety navazovaly.' },
  { title: 'Ubytování', image: sUbytovani, alt: 'Útulná chata s terasou v přírodě', text: 'Vybereme ubytování podle vašeho vkusu, rozpočtu a míst, která chcete poznat.' },
  { title: 'Program', image: sProgram, alt: 'Loďka na řece při oranžovém západu slunce', text: 'Navrhneme cestu podle vašich zájmů, s časem na objevování i odpočinek.' },
  { title: 'Transfery', image: sTransfery, alt: 'Silnice mezi zelenými kopci a zasněženými horami', text: 'Zajistíme dopravu z letiště i přesuny mezi jednotlivými zastávkami vaší cesty.' },
  { title: 'Lokální zážitky', image: sZazitky, alt: 'Místní obyvatelé v Andách při sklizni brambor', text: 'Díky místním kontaktům poznáte zdejší život, chutě a tradice zblízka.' },
  { title: 'Podpora na cestě', image: sPodpora, alt: 'Cestovatelka telefonuje u bazénu', text: 'Cestujete samostatně, ale jsme na telefonu, když potřebujete poradit nebo něco vyřešit.' },
];

// "Itineráře na míru" – steps.
export const itinerarySteps = [
  { title: 'Vyplňte poptávku', text: 'Napište nám destinaci, termín a přání.' },
  { title: 'Ozveme se vám', text: 'Probereme detaily osobně, telefonicky nebo e-mailem.' },
  { title: 'Navrhneme itinerář', text: 'Dostanete podrobný návrh, který můžete upravit podle svých představ.' },
  { title: 'Připravme cestu', text: 'Po schválení zajistíme rezervace letenek, ubytování i transfery.' },
];
