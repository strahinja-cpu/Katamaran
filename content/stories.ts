import type { T } from "@/lib/types";
import type { ArtName } from "./site";

export type Story = {
  slug: string;
  /** checkpoint on the route that this story belongs to */
  stop: string;
  places: string[];
  art: ArtName;
  /** set only when a playable film file exists; the page then shows real video controls */
  film: { src: string; captions: string } | null;
  title: T;
  blurb: T;
  body: T[];
  /** what the planned animated film would show */
  plan: T;
  sources: { name: string; url: string }[];
};

/** The first story is the feature. */
export const stories: Story[] = [
  {
    slug: "golubac",
    stop: "fortress",
    places: ["golubac", "smederevo"],
    art: "golubac",
    film: null,
    title: { en: "The fortress that watched the narrows", sr: "Tvrđava koja je čuvala suženje" },
    blurb: {
      en: "Nine towers, a palace, and a river too useful to leave unguarded.",
      sr: "Devet kula, jedna palata i reka suviše važna da bi ostala bez straže.",
    },
    body: [
      {
        en: "Come down the Danube from Belgrade and for a long while the river is wide enough to feel like a lake. Then the hills on both sides step in. Exactly at that point, on the right bank, a line of towers climbs from the waterline to the top of a crag.",
        sr: "Kada se od Beograda spuštate Dunavom, reka je dugo toliko široka da liči na jezero. Onda se brda sa obe strane primaknu. Tačno na tom mestu, na desnoj obali, niz kula penje se od same vode do vrha stene.",
      },
      {
        en: "The first record of Golubac is from 1335, with a Hungarian garrison inside. We don’t know for certain who built it. Over the following century it passed between Hungarians, Serbs and Ottomans, because each of them wanted the same thing: to decide who went through the gorge, and what they paid.",
        sr: "Golubac se prvi put pominje 1335. godine, sa ugarskom posadom. Ne znamo pouzdano ko ga je sagradio. U narednom veku prelazio je iz ruke u ruku, između Ugara, Srba i Osmanlija, jer su svi želeli isto: da odlučuju ko prolazi kroz klisuru i koliko za to plaća.",
      },
      {
        en: "Look at the towers and you can see an argument about weapons. They were built with straight sides, for a time of bows and ladders. Later some were wrapped in thick, sloping stone, because by then there were guns.",
        sr: "Na kulama se vidi kako se menjalo oružje. Zidane su ravno, za vreme lukova i lestvica. Kasnije su neke obložene debelim, zakošenim kamenim plaštom, jer su stigli topovi.",
      },
      {
        en: "For decades a road ran straight through the fortress gates. Restoration began in 2014, the traffic was moved away, and visitors can walk in again. From the river you get the older view. It is the one the builders were thinking of.",
        sr: "Decenijama je kroz same kapije tvrđave prolazio put. Obnova je počela 2014, saobraćaj je izmešten i tvrđava ponovo prima posetioce. Sa reke se vidi starija slika, ona koju su graditelji imali na umu.",
      },
    ],
    plan: {
      en: "The planned film would tell one evening at the narrows from two sides: a guard on the lowest tower, and the crew of a boat who can see him seeing them.",
      sr: "Planirani film bi jedno veče kod suženja ispričao sa dve strane: iz ugla stražara na najnižoj kuli i posade broda koja vidi da je on vidi.",
    },
    sources: [{ name: "Golubac Fortress", url: "https://tvrdjavagolubackigrad.rs/eng/history/" }],
  },
  {
    slug: "belgrade",
    stop: "confluence",
    places: ["belgrade", "vinca"],
    art: "confluence",
    film: null,
    title: { en: "The last evening before the river", sr: "Poslednje veče pre reke" },
    blurb: {
      en: "Why a city keeps growing back on the same hill above two rivers.",
      sr: "Zašto grad uvek iznova niče na istom brdu iznad dve reke.",
    },
    body: [
      {
        en: "Stand on the walls of Kalemegdan towards evening and people around you will be doing one of two things: looking for a bench, or pointing at the water. Below, the Sava comes in from the left and the Danube from the north. For a while you can tell them apart by colour.",
        sr: "Stanite pred veče na bedem Kalemegdana i ljudi oko vas radiće jednu od dve stvari: tražiće klupu ili pokazivati na vodu. Dole Sava stiže sa leve strane, a Dunav sa severa. Neko vreme se razlikuju po boji.",
      },
      {
        en: "Rome put a legion on this hill and called the place Singidunum. Almost everyone who came later built on the same spot, with the same view in mind. The fortress you walk through is made of layers of people who all wanted to see the confluence first.",
        sr: "Rim je na ovo brdo smestio legiju i mesto nazvao Singidunum. Skoro svi koji su došli kasnije gradili su na istom mestu, zbog istog pogleda. Tvrđava kojom šetate sastoji se od slojeva ljudi koji su želeli da prvi vide ušće.",
      },
      {
        en: "They were latecomers, though. Fourteen kilometres or so downstream, at Vinča, a farming settlement stood on the bank more than seven thousand years ago. Its people made pottery and small clay figures with wide, angular faces. Nobody knows quite what the figures were for.",
        sr: "A i oni su zakasnili. Četrnaestak kilometara nizvodno, u Vinči, još pre više od sedam hiljada godina na obali je bilo zemljoradničko naselje. Ljudi su pravili keramiku i male glinene figure širokih, uglastih lica. Niko tačno ne zna čemu su služile.",
      },
      {
        en: "If the voyage goes ahead, this is the hill to climb the night before. In the morning you would see it from the other side, from the water, getting smaller.",
        sr: "Ako do putovanja dođe, ovo je brdo na koje se treba popeti veče pre polaska. Ujutru biste ga gledali sa druge strane, sa vode, kako postaje sve manje.",
      },
    ],
    plan: {
      en: "The planned film would stay in one place, the bench above the confluence, and let seven thousand years of neighbours sit down on it in turn.",
      sr: "Planirani film ostao bi na jednom mestu, na klupi iznad ušća, i pustio da na nju redom sednu komšije iz sedam hiljada godina.",
    },
    sources: [{ name: "Belgrade Fortress", url: "https://www.beogradskatvrdjava.co.rs/?lang=en" }],
  },
  {
    slug: "delta",
    stop: "delta",
    places: ["delta", "sulina", "tulcea"],
    art: "delta",
    film: null,
    title: { en: "How a river ends", sr: "Kako se završava reka" },
    blurb: {
      en: "It doesn’t stop at a line. It comes apart into channels, reeds and birds.",
      sr: "Ne prestaje na jednoj liniji. Razilazi se u kanale, trsku i ptice.",
    },
    body: [
      {
        en: "You might expect the Danube to finish with a flourish. Instead it comes undone. Below Tulcea it divides into three main arms, and those divide into channels, lakes and wet meadows, until it is hard to say which part is the river.",
        sr: "Čovek bi očekivao da se Dunav završi svečano. Umesto toga, on se raspliće. Nizvodno od Tulče deli se na tri glavna rukavca, a oni na kanale, jezera i vlažne livade, dok ne postane teško reći šta je tu uopšte reka.",
      },
      {
        en: "The reeds here form one of the largest reed beds in the world. More than three hundred kinds of bird have been recorded, and white and Dalmatian pelicans both breed here. The delta has been a World Heritage site since 1991.",
        sr: "Trska ovde čini jedan od najvećih tršćaka na svetu. Zabeleženo je više od trista vrsta ptica, a gnezde se i ružičasti i kudravi pelikani. Delta je od 1991. na Uneskovoj listi svetske baštine.",
      },
      {
        en: "At the very end is Sulina, a town with the river for a main street. In 1856 the powers of Europe set up a commission to keep this mouth open to shipping, and for a few decades a small port at the edge of the reeds heard a great many languages. The old lighthouse is a museum now.",
        sr: "Na samom kraju je Sulina, grad kome je reka glavna ulica. Evropske sile su 1856. osnovale komisiju da bi ušće ostalo otvoreno za brodove, pa se u maloj luci na ivici trske nekoliko decenija čulo mnogo jezika. Stari svetionik je danas muzej.",
      },
      {
        en: "Beyond the town the banks simply stop. All the way from Belgrade you have had something on your left and something on your right. Then you don’t.",
        sr: "Iza grada obale jednostavno prestaju. Sve od Beograda imali ste nešto sa leve i nešto sa desne strane. A onda više nemate.",
      },
    ],
    plan: {
      en: "The planned film would follow a single reed stem downstream, from the last bridge to open water, with the birds named as they pass.",
      sr: "Planirani film pratio bi jednu stabljiku trske nizvodno, od poslednjeg mosta do otvorene vode, a ptice bi bile imenovane kako prolaze.",
    },
    sources: [{ name: "UNESCO, Danube Delta", url: "https://whc.unesco.org/en/list/588/" }],
  },
  {
    slug: "istanbul",
    stop: "strait",
    places: ["istanbul", "bosphorus"],
    art: "strait",
    film: null,
    title: { en: "Crossing continents to buy bread", sr: "Preko kontinenta po hleb" },
    blurb: {
      en: "On the Bosphorus, the most ordinary journey in the city is also the strangest.",
      sr: "Na Bosforu je najobičnije putovanje u gradu ujedno i najčudnije.",
    },
    body: [
      {
        en: "There is a commute in Istanbul that starts in Asia and ends in Europe. People do it with a glass of tea, looking at their phones. Now and then somebody throws a piece of bread to the gulls.",
        sr: "U Istanbulu postoji put do posla koji počinje u Aziji, a završava se u Evropi. Ljudi ga prelaze uz čašu čaja, gledajući u telefon. Povremeno neko baci komad hleba galebovima.",
      },
      {
        en: "The ferry company that ran the Bosphorus line was founded in 1851. Before that you crossed by rowing boat. With steam came a timetable, and with the timetable the villages along the strait became part of one long city.",
        sr: "Brodarsko društvo koje je održavalo liniju na Bosforu osnovano je 1851. Pre toga se prelazilo čamcima na vesla. Sa parom je stigao red plovidbe, a sa redom plovidbe sela duž moreuza postala su deo jednog dugačkog grada.",
      },
      {
        en: "Seen from a small boat, the skyline arrives in pieces. First hills with houses on them. Then a dome, with thin towers beside it. Then another, and you lose count. The largest buildings in this city face the water, and a great many people first saw them from there.",
        sr: "Sa malog broda obrisi grada stižu u delovima. Prvo brda sa kućama. Zatim kupola, a kraj nje tanke kule. Pa još jedna, i onda prestanete da brojite. Najveće građevine ovog grada vide se sa vode, a mnogi su ih baš tako prvi put i ugledali.",
      },
      {
        en: "Then a ferry cuts across in front of you, close enough to see the tea. For the people on it, you are the view.",
        sr: "Onda vam trajekt preseče put, dovoljno blizu da vidite čaj. Za ljude na njemu, pogled ste vi.",
      },
    ],
    plan: {
      en: "The planned film would last exactly as long as one crossing and never leave the ferry’s rail.",
      sr: "Planirani film trajao bi tačno koliko i jedan prelazak i nijednom se ne bi odvojio od ograde trajekta.",
    },
    sources: [
      {
        name: "Şehir Hatları, company history",
        url: "https://sehirhatlari.istanbul/en/corporate/our-history-58",
      },
    ],
  },
  {
    slug: "greek-coast",
    stop: "islands",
    places: ["samothrace", "stagira", "thasos", "hilandar"],
    art: "bay",
    film: null,
    title: { en: "A coast with too many beginnings", sr: "Obala sa previše početaka" },
    blurb: {
      en: "A goddess without a head, a philosopher’s hillside, and a monastery we would only film.",
      sr: "Boginja bez glave, brdo jednog filozofa i manastir koji bismo samo snimili.",
    },
    body: [
      {
        en: "In the north of the Aegean, places are close together and their stories are not. Within a short stretch of coast there is a philosopher, and an island cult whose secrets were kept so well that we still don’t know them.",
        sr: "Na severu Egejskog mora mesta su blizu, a njihove priče nisu. Na malom prostoru naći ćete i jednog filozofa i ostrvski kult čije su tajne tako dobro čuvane da ih ni danas ne znamo.",
      },
      {
        en: "The secrets belong to Samothrace, where people came to be initiated at the Sanctuary of the Great Gods. It is also where a winged figure was found in pieces in 1863. She now stands at the top of a staircase in the Louvre, leaning into a wind that comes from here.",
        sr: "Tajne pripadaju Samotrakiju, gde su ljudi dolazili da budu posvećeni u Svetilištu velikih bogova. Tu je 1863. u komadima pronađena i krilata figura. Danas stoji na vrhu stepeništa u Luvru, nagnuta u vetar koji duva odavde.",
      },
      {
        en: "The philosopher is Aristotle, born at Stagira, on a hillside above the sea in Halkidiki. His town is a walk among low walls and trees. The site itself is quiet; what came out of it was not.",
        sr: "Filozof je Aristotel, rođen u Stagiri, na brdu iznad mora na Halkidikiju. Njegov grad je danas šetnja među niskim zidovima i drvećem. Samo mesto je tiho. Ono što je odatle poteklo nije.",
      },
      {
        en: "And then there is Hilandar, on Mount Athos, a centre of Serbian spiritual and written life since the end of the 12th century. It isn’t a stop on this voyage. It is a story that deserves to be told slowly, and film is the right way to do that.",
        sr: "A tu je i Hilandar, na Svetoj Gori, od kraja 12. veka jedno od središta srpske duhovnosti i pismenosti. On nije stanica na ovom putovanju. To je priča koju treba ispričati polako, a film je za to pravo mesto.",
      },
    ],
    plan: {
      en: "The plan is a set of short films rather than one, so that each place keeps its own voice. The order would stay as open as the route.",
      sr: "Zamisao je niz kratkih filmova umesto jednog, da svako mesto zadrži svoj glas. Redosled bi ostao otvoren kao i ruta.",
    },
    sources: [
      {
        name: "Louvre, Winged Victory of Samothrace",
        url: "https://www.louvre.fr/en/explore/the-palace/a-stairway-to-victory",
      },
      { name: "UNESCO, Mount Athos", url: "https://whc.unesco.org/en/list/454/" },
    ],
  },
];

export const storyBySlug = new Map(stories.map((s) => [s.slug, s]));

export const storyUi = {
  heading: { en: "Stories from the route", sr: "Priče sa rute" },
  planned: { en: "Planned film", sr: "Planirani film" },
  plannedNote: {
    en: "The film has not been made yet.",
    sr: "Film još nije snimljen.",
  },
  read: { en: "Read the story", sr: "Pročitajte priču" },
  minutes: { en: "a two-minute read", sr: "čitanje od dva minuta" },
  sources: { en: "Further reading", sr: "Za dalje čitanje" },
  intro: {
    en: "We would like to make a short animated film for each part of the route, to watch on deck the evening before. None exist yet. Until they do, here is what they would be about.",
    sr: "Voleli bismo da za svaki deo rute napravimo kratak animirani film koji bi se gledao na palubi veče ranije. Još nijedan ne postoji. Do tada, evo o čemu bi bili.",
  },
} satisfies Record<string, T>;
