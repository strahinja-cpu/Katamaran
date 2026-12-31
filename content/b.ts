import type { T } from "@/lib/types";
import { brand } from "./site";

const title = (en: string, sr: string): T => ({ en: `${en} | ${brand}`, sr: `${sr} | ${brand}` });

export const nav: { path: string; label: T }[] = [
  { path: "/concept-b/journey", label: { en: "The journey", sr: "Putovanje" } },
  { path: "/concept-b/life-on-board", label: { en: "Life on board", sr: "Život na brodu" } },
  { path: "/concept-b/stories", label: { en: "Stories", sr: "Priče" } },
  { path: "/concept-b/contact", label: { en: "Contact", sr: "Kontakt" } },
];

export const b = {
  home: { en: "Home", sr: "Početna" },
  main: { en: "Main menu", sr: "Glavni meni" },
  menu: { en: "Menu", sr: "Meni" },
  closeMenu: { en: "Close menu", sr: "Zatvorite meni" },
  footNav: { en: "Pages", sr: "Stranice" },

  homeTitle: title("The expedition guide", "Vodič kroz ekspediciju"),
  homeText: {
    en: "A guide to a proposed voyage by motor catamaran between Belgrade and Greece.",
    sr: "Vodič kroz predloženo putovanje motornim katamaranom između Beograda i Grčke.",
  },
  standfirst: {
    en: "A proposed three-week voyage on a motor catamaran, for ten people at most. We are asking whether you would go, and what would stop you.",
    sr: "Predlog tronedeljnog putovanja motornim katamaranom, za najviše deset ljudi. Pitamo vas da li biste krenuli i šta bi vas sprečilo.",
  },
  seeRoute: { en: "See the route", sr: "Pogledajte rutu" },
  ideaTitle: { en: "One boat, one river and three seas", sr: "Jedan brod, jedna reka i tri mora" },
  idea: [
    {
      en: "You could fly from Belgrade to northern Greece and be there for lunch. This is the other way: down the Danube until it runs out, along the edge of the Black Sea, through Istanbul and into the Aegean.",
      sr: "Iz Beograda na sever Grčke možete avionom i stići na ručak. Ovo je drugi način: Dunavom dok ga ima, ivicom Crnog mora, kroz Istanbul i u Egejsko more.",
    },
    {
      en: "It would take about three weeks. The boat has not been chosen and nothing is for sale. Before anyone plans further, we want to find out whether this is a journey people would actually make.",
      sr: "Trajalo bi oko tri nedelje. Brod nije izabran i ništa se ne prodaje. Pre daljeg planiranja želimo da saznamo da li bi ljudi zaista krenuli na ovakav put.",
    },
  ],
  fullJourney: { en: "Open the full map", sr: "Otvorite celu kartu" },
  whyTitle: { en: "Reasons to go", sr: "Razlozi da krenete" },
  featureTitle: { en: "The place where the river gives up", sr: "Mesto gde se reka predaje" },
  featureText: {
    en: "Below Tulcea the Danube splits into channels and disappears among reeds. At Sulina there is a last street, an old lighthouse, and then no more bank to look at.",
    sr: "Nizvodno od Tulče Dunav se račva i nestaje u trsci. U Sulini su još jedna ulica i stari svetionik, a onda više nema obale u koju biste gledali.",
  },
  featureRead: { en: "Read how a river ends", sr: "Pročitajte kako se završava reka" },
  featureMap: { en: "Find the delta on the map", sr: "Pronađite deltu na karti" },
  suitTitle: { en: "Who would enjoy this, honestly", sr: "Kome bi se ovo, iskreno, dopalo" },
  suitYes: { en: "You might, if", sr: "Možda vama, ako" },
  suitNo: { en: "You might not, because", sr: "Možda ne, jer" },
  suitMore: { en: "Read what a day could be like", sr: "Pročitajte kako bi mogao da izgleda dan" },
  askTitle: {
    en: "Would you share a small cabin with someone you had never met?",
    sr: "Da li biste delili malu kabinu sa osobom koju nikada niste upoznali?",
  },
  askText: {
    en: "It’s one of the questions in the survey, and “no” is a perfectly good answer.",
    sr: "To je jedno od pitanja u anketi, a „ne“ je sasvim dobar odgovor.",
  },

  journeyTitle: title("The journey", "Putovanje"),
  journeyHead: { en: "The journey", sr: "Putovanje" },
  journeyText: {
    en: "Nine highlights in four parts, and thirty-eight places worth knowing about. Look anything up in any order.",
    sr: "Devet izdvojenih mesta u četiri dela i trideset osam mesta o kojima vredi znati. Tražite šta želite, bilo kojim redom.",
  },
  partsTitle: { en: "The route in four parts", sr: "Ruta u četiri dela" },
  onMap: { en: "Show on the map", sr: "Prikažite na karti" },
  more: { en: "More about this place", sr: "Više o ovom mestu" },

  lifeTitle: title("Life on board", "Život na brodu"),
  lifeHead: { en: "Three weeks at the same table", sr: "Tri nedelje za istim stolom" },
  lifeText: {
    en: "What the days might feel like, who you would share them with, and what you would have to give up.",
    sr: "Kako bi dani mogli da izgledaju, s kim biste ih delili i čega biste morali da se odreknete.",
  },
  dayTitle: { en: "One possible day on the river", sr: "Jedan mogući dan na reci" },
  dayNote: {
    en: "This is an idea of a day, not a timetable. At sea it would look different.",
    sr: "Ovo je zamišljen dan, a ne raspored. Na moru bi izgledao drugačije.",
  },
  doTitle: { en: "Things you could join in with", sr: "Čemu biste mogli da se pridružite" },
  doNote: {
    en: "All optional, and only where the weather, the crew and local rules allow.",
    sr: "Sve je po želji i samo tamo gde to dozvole vreme, posada i lokalna pravila.",
  },
  tradeTitle: { en: "A fair exchange?", sr: "Poštena razmena?" },
  tradeGet: { en: "What you’d get", sr: "Šta dobijate" },
  tradeGive: { en: "What you’d give up", sr: "Čega se odričete" },
  faqTitle: { en: "What we don’t know yet", sr: "Šta još ne znamo" },

  storiesTitle: title("Stories", "Priče"),
  back: { en: "All stories", sr: "Sve priče" },
  nextStory: { en: "Next story", sr: "Sledeća priča" },
  placesIn: { en: "Places in this story", sr: "Mesta iz ove priče" },

  surveyTitle: title("Survey", "Anketa"),
  exit: { en: "Exit survey", sr: "Izlaz" },
  backToGuide: { en: "Back to the guide", sr: "Nazad na vodič" },
  surveySteps: { en: "Survey steps", sr: "Koraci ankete" },
  updatesAfter: { en: "Get updates by email", sr: "Primajte novosti imejlom" },

  contactTitle: title("Contact", "Kontakt"),
  contactHead: { en: "Get in touch", sr: "Javite nam se" },

  dataTitle: title("Preview data", "Podaci u pregledu"),
} satisfies Record<string, T | T[]>;
