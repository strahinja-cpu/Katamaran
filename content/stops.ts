import type { T } from "@/lib/types";
import type { ArtName } from "./site";

export type StopExtra = {
  art: ArtName;
  /** where this stop sits on water or on land, used for the page colour in version A */
  tone: "paper" | "sea" | "aegean";
  open: T;
  more: T[];
  /** short line read while the boat is under way, before this stop */
  legOut?: T;
  legBack?: T;
};

export const stopExtras: Record<string, StopExtra> = {
  confluence: {
    art: "confluence",
    tone: "paper",
    open: { en: "What the hill was watching", sr: "Šta se videlo sa brda" },
    more: [
      {
        en: "The fortress above the confluence began as a Roman camp, Singidunum. The two rivers are the reason. Whoever held the hill could see what was coming down both.",
        sr: "Tvrđava iznad ušća nastala je na mestu rimskog logora Singidunuma. Razlog su dve reke. Ko je držao brdo, video je šta dolazi i jednom i drugom.",
      },
      {
        en: "About fourteen kilometres downstream, the mound at Vinča stands right on the bank of the Danube. People lived there more than seven thousand years ago and left behind clay figures with very large eyes.",
        sr: "Četrnaestak kilometara nizvodno, na samoj obali Dunava, leži Belo brdo u Vinči. Ljudi su tu živeli pre više od sedam hiljada godina i ostavili glinene figure sa veoma krupnim očima.",
      },
    ],
    legBack: {
      en: "Willows and river huts, then the first bridges.",
      sr: "Vrbe i sojenice, a onda prvi mostovi.",
    },
  },
  fortress: {
    art: "golubac",
    tone: "paper",
    open: { en: "Why the towers stand here", sr: "Zašto kule stoje baš ovde" },
    more: [
      {
        en: "Golubac stands where the Danube narrows into the gorge, and that was the point of it. From here you could watch the river and tax whatever moved along it. The first written record of the fortress dates from 1335.",
        sr: "Golubac stoji tamo gde se Dunav sužava u klisuru i u tome je bila njegova svrha. Odavde se nadzirala reka i naplaćivao prolaz. Prvi pisani pomen tvrđave je iz 1335. godine.",
      },
      {
        en: "Upstream is Smederevo. When Despot Đurađ Branković had to give up Belgrade, he had a new capital built there at the end of the 1420s, on the flat bank of the river.",
        sr: "Uzvodno je Smederevo. Kada je despot Đurađ Branković morao da preda Beograd, krajem dvadesetih godina 15. veka podigao je tamo novu prestonicu, na ravnoj obali reke.",
      },
    ],
    legOut: {
      en: "The city thins out. Willows, river huts, a wide slow bend.",
      sr: "Grad se proređuje. Vrbe, sojenice, široka spora okuka.",
    },
    legBack: {
      en: "The cliffs let go and the river opens into a wide bend.",
      sr: "Stene popuštaju i reka se otvara u široku okuku.",
    },
  },
  gorge: {
    art: "gorge",
    tone: "paper",
    open: { en: "A village that had to move", sr: "Naselje koje je moralo da se preseli" },
    more: [
      {
        en: "At its narrowest the river is about 150 metres wide. At Lepenski Vir, people built houses on a trapezoid plan and carved boulders into faces that are half human, half fish. When the dam raised the water, the settlement was moved higher up the bank.",
        sr: "Na najužem mestu reka je široka oko 150 metara. U Lepenskom Viru ljudi su gradili kuće trapezaste osnove i u oblutku klesali lica, napola ljudska, napola riblja. Kada je brana podigla nivo vode, naselje je premešteno više uz obalu.",
      },
      {
        en: "Trajan’s Plaque, cut to mark a Roman road along the rock face, was lifted too. The road itself is now mostly under water. A boat passes the dams through locks.",
        sr: "Podignuta je i Trajanova tabla, uklesana u čast rimskog puta kroz stene. Sam put je danas uglavnom pod vodom. Pored brana se prolazi kroz brodske prevodnice.",
      },
    ],
    legOut: {
      en: "Ahead, the hills step closer to the water.",
      sr: "Pred nama se brda primiču vodi.",
    },
    legBack: { en: "The plain ends at a wall of rock.", sr: "Ravnica se završava zidom od stene." },
  },
  lower: {
    art: "lower",
    tone: "paper",
    open: { en: "Façades built on river trade", sr: "Fasade koje je podigla trgovina" },
    more: [
      {
        en: "Ruse grew as a river port, and the centre still has the ornate façades to show for it. The writer Elias Canetti was born here in 1905.",
        sr: "Ruse je izrastao kao rečna luka, a raskošne fasade u centru i danas svedoče o tome. Pisac Elijas Kaneti rođen je ovde 1905. godine.",
      },
      {
        en: "Along the same stretch are Vidin with its fortress Baba Vida, and Silistra with what survives of Roman Durostorum. Then come Brăila and Tulcea, where the river turns towards the delta.",
        sr: "Na istom delu reke su Vidin sa tvrđavom Baba Vida i Silistra sa ostacima rimskog Durostoruma. Zatim dolaze Brajila i Tulča, gde reka skreće ka delti.",
      },
    ],
    legOut: {
      en: "Past the locks the land flattens and the sky comes back.",
      sr: "Iza prevodnica teren se zaravnjuje i nebo se vraća.",
    },
    legBack: {
      en: "Upstream now. The current is against the boat and the banks pass more slowly.",
      sr: "Sada uzvodno. Struja je protiv broda i obale promiču sporije.",
    },
  },
  delta: {
    art: "delta",
    tone: "paper",
    open: { en: "Three arms and a great many birds", sr: "Tri rukavca i mnogo ptica" },
    more: [
      {
        en: "Below Tulcea the Danube splits into three main arms: Chilia, Sulina and Sfântu Gheorghe. Between them lies one of the largest reed beds in the world. White pelicans nest here.",
        sr: "Nizvodno od Tulče Dunav se deli na tri glavna rukavca: Kiliju, Sulinu i Sveti Đorđe. Između njih je jedan od najvećih tršćaka na svetu. Tu se gnezde ružičasti pelikani.",
      },
      {
        en: "Sulina was shaped by the European Commission of the Danube, set up in 1856 to keep the mouth of the river navigable. The town’s old lighthouse is now a museum.",
        sr: "Sulinu je oblikovala Evropska dunavska komisija, osnovana 1856. da bi ušće reke ostalo plovno. Stari gradski svetionik danas je muzej.",
      },
    ],
    legOut: {
      en: "A long, broad stretch. Bulgaria on one side, Romania on the other.",
      sr: "Duga, široka deonica. Sa jedne strane Bugarska, sa druge Rumunija.",
    },
    legBack: {
      en: "On the horizon, a line that isn’t water. Reeds.",
      sr: "Na horizontu linija koja nije voda. Trska.",
    },
  },
  coast: {
    art: "coast",
    tone: "sea",
    open: { en: "Three thousand years on a small rock", sr: "Tri hiljade godina na maloj steni" },
    more: [
      {
        en: "Nessebar’s old town stands on a rocky peninsula tied to the mainland by a narrow neck of land. First came a Thracian settlement, then a Greek colony in the 6th century BC.",
        sr: "Stari grad u Nesebaru leži na stenovitom poluostrvu koje uska prevlaka vezuje za kopno. Prvo je tu bilo tračko naselje, a od 6. veka pre nove ere grčka kolonija.",
      },
      {
        en: "Out here the boat behaves differently. There is swell instead of current, and no bank to measure your progress against. Some people love these days. Others count them.",
        sr: "Ovde se brod ponaša drugačije. Umesto rečne struje tu su talasi, a nema ni obale po kojoj biste merili koliko ste prešli. Neki vole ovakve dane. Neki ih broje.",
      },
    ],
    legOut: { en: "And then there is no other side.", sr: "A onda druge obale više nema." },
    legBack: {
      en: "The city ends and the Black Sea begins, all at once.",
      sr: "Grad se završava i Crno more počinje, odjednom.",
    },
  },
  strait: {
    art: "strait",
    tone: "sea",
    open: { en: "Two shores and the boats between", sr: "Dve obale i brodovi između njih" },
    more: [
      {
        en: "The Bosphorus joins the Black Sea to the Sea of Marmara. One part of Istanbul stands on the European shore, the other on the Asian. A public ferry company has carried people between them since the 1850s.",
        sr: "Bosfor spaja Crno i Mramorno more. Jedan deo Istanbula je na evropskoj, a drugi na azijskoj obali. Javni brodski prevoz između njih postoji od pedesetih godina 19. veka.",
      },
      {
        en: "For a small boat this is a place to keep a careful lookout. For everyone else on deck, it is a place to stop talking and look left, then right, then left again.",
        sr: "Za mali brod ovo je mesto gde se pažljivo osmatra. Za sve ostale na palubi, mesto gde se zaćuti i gleda levo, pa desno, pa opet levo.",
      },
    ],
    legOut: {
      en: "South along the coast, until the land opens a gap.",
      sr: "Na jug duž obale, dok se u kopnu ne otvori prolaz.",
    },
    legBack: {
      en: "Across the small sea between the straits, towards a skyline.",
      sr: "Preko malog mora između dva moreuza, prema obrisima grada.",
    },
  },
  passage: {
    art: "passage",
    tone: "sea",
    open: { en: "The current has a preference", sr: "Struja zna kuda hoće" },
    more: [
      {
        en: "Between the two straits lies the Sea of Marmara. Then the shores close in again near Çanakkale. The ancient Greeks called this strait the Hellespont, and Troy stood close to its Aegean end.",
        sr: "Između dva moreuza je Mramorno more. Zatim se obale ponovo približavaju kod Čanakalea. Stari Grci su ovaj moreuz zvali Helespont, a Troja je stajala blizu njegovog izlaza u Egejsko more.",
      },
      {
        en: "The surface current runs out towards the Aegean. A boat bound for Greece travels with it, and one bound for Belgrade meets it head on. It is one reason the two directions may not take the same number of days.",
        sr: "Površinska struja teče ka Egejskom moru. Brod za Grčku plovi sa njom, a brod za Beograd joj ide u susret. To je jedan od razloga što dva smera možda neće trajati isti broj dana.",
      },
    ],
    legOut: {
      en: "Out of one strait, into the small sea between the two.",
      sr: "Iz jednog moreuza, u malo more između dva.",
    },
    legBack: {
      en: "The islands drop behind. Ahead, two shores begin to close.",
      sr: "Ostrva ostaju za nama. Ispred se dve obale polako približavaju.",
    },
  },
  islands: {
    art: "bay",
    tone: "aegean",
    open: { en: "What is being considered here", sr: "Šta razmatramo u ovom delu" },
    more: [
      {
        en: "From here nothing is in a fixed order. Thasos, Samothrace, Lemnos, Kavala, Thessaloniki and the Halkidiki coast are all possibilities. Some places, such as Philippi and ancient Stagira, would be trips by land.",
        sr: "Ovde redosled nije utvrđen. Tasos, Samotraki, Lemnos, Kavala, Solun i obala Halkidikija samo su mogućnosti. Do nekih mesta, kao što su Filipi i antička Stagira, išlo bi se kopnom.",
      },
      {
        en: "Hilandar Monastery is on our list for one reason: we would like to tell its story in a film. It is not a proposed stop.",
        sr: "Manastir Hilandar je na spisku iz jednog razloga: voleli bismo da njegovu priču ispričamo u filmu. Nije predviđen kao stanica.",
      },
    ],
    legOut: {
      en: "The water turns from blue to turquoise.",
      sr: "Voda iz plave prelazi u tirkiznu.",
    },
  },
};
