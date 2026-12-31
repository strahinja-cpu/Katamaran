import type { T } from "@/lib/types";

export const brand = "Explorer Adventure Club";

export const site = {
  tagline: {
    en: "One Journey. Many Cultures. Endless Discoveries.",
    sr: "One Journey. Many Cultures. Endless Discoveries.",
  },
  headline: { en: "From Belgrade to Greece by water", sr: "Od Beograda do Grčke vodenim putem" },
  headlineBack: {
    en: "From Greece to Belgrade by water",
    sr: "Od Grčke do Beograda vodenim putem",
  },
  status: {
    en: "Proposed voyage. Bookings are not open.",
    sr: "Predlog putovanja. Rezervacije nisu otvorene.",
  },
  survey: { en: "Take the survey", sr: "Popunite anketu" },
  skip: { en: "Skip to content", sr: "Pređite na sadržaj" },
  skipSurvey: { en: "Skip to the survey", sr: "Pređite na anketu" },
  compare: { en: "Both versions", sr: "Obe verzije" },
  notToScale: { en: "Proposed route. Not to scale.", sr: "Predložena ruta. Nije u razmeri." },
  concept: { en: "Concept illustration", sr: "Konceptualna ilustracija" },
  language: { en: "Language", sr: "Jezik" },
  directionLabel: { en: "Direction of travel", sr: "Smer putovanja" },
  toGreece: { en: "Belgrade to Greece", sr: "Beograd – Grčka" },
  toBelgrade: { en: "Greece to Belgrade", sr: "Grčka – Beograd" },
  duration: { en: "20–21 days one way", sr: "20–21 dan u jednom smeru" },
  durationNote: { en: "an estimate that may change", sr: "okvirna procena, može se promeniti" },
  guests: { en: "Up to ten guests", sr: "Najviše deset putnika" },
  vessel: { en: "Motor catamaran, no sails", sr: "Motorni katamaran, bez jedara" },
  close: { en: "Close", sr: "Zatvorite" },
  stopOf: { en: "of", sr: "od" },
} satisfies Record<string, T>;

export const facts: { label: T; value: T }[] = [
  {
    label: { en: "Route", sr: "Ruta" },
    value: {
      en: "Danube, Black Sea, Turkish Straits, Aegean",
      sr: "Dunav, Crno more, turski moreuzi, Egejsko more",
    },
  },
  {
    label: { en: "Time", sr: "Trajanje" },
    value: { en: "An estimated 20–21 days, one way", sr: "Okvirno 20–21 dan, u jednom smeru" },
  },
  {
    label: { en: "Group", sr: "Grupa" },
    value: { en: "Up to ten guests", sr: "Najviše deset putnika" },
  },
  {
    label: { en: "Status", sr: "Status" },
    value: { en: "Proposed. Bookings are not open.", sr: "Predlog. Rezervacije nisu otvorene." },
  },
];

/** Alternative text describes what is painted, never a real boat or real guests. */
export const alt = {
  golubac: {
    en: "Illustration: a white motor catamaran with two hulls passes Golubac Fortress at sunset. Stone towers climb the slope at the entrance to the gorge.",
    sr: "Ilustracija: beli motorni katamaran sa dva trupa prolazi pored Golubačke tvrđave u zalazak sunca. Kamene kule se penju uz padinu na ulazu u klisuru.",
  },
  deck: {
    en: "Illustration: three people at a wooden table on a covered deck. One works on a laptop while two others lean over a paper map. A wooded riverbank slides past behind them.",
    sr: "Ilustracija: troje ljudi za drvenim stolom na natkrivenoj palubi. Jedna osoba radi na laptopu, a dvoje se naginju nad papirnom kartom. Iza njih promiče šumovita obala.",
  },
  bay: {
    en: "Illustration: the catamaran rests at anchor in a clear turquoise bay, framed by an olive tree. White houses with blue shutters stand by a stone quay.",
    sr: "Ilustracija: katamaran miruje na sidru u bistrom tirkiznom zalivu, uokviren maslinom. Kraj kamenog keja stoje bele kuće sa plavim kapcima.",
  },
  confluence: {
    en: "Illustration: the walls of Kalemegdan and the Belgrade skyline above calm water, early in the morning.",
    sr: "Ilustracija: zidine Kalemegdana i obrisi Beograda iznad mirne vode, rano ujutru.",
  },
  gorge: {
    en: "Illustration: pale limestone cliffs close in on both sides of a dark green river, leaving a strip of sky between them.",
    sr: "Ilustracija: svetle krečnjačke stene sužavaju se sa obe strane tamnozelene reke, a između njih ostaje traka neba.",
  },
  lower: {
    en: "Illustration: a row of ornate townhouses and small trees along a stone river quay in Ruse.",
    sr: "Ilustracija: niz ukrašenih gradskih kuća i drvored duž kamenog keja u Ruseu.",
  },
  delta: {
    en: "Illustration: a channel between tall reeds opens to the sea at sunrise. Five pelicans fly across.",
    sr: "Ilustracija: kanal između visoke trske otvara se ka moru u svitanje. Preleće pet pelikana.",
  },
  coast: {
    en: "Illustration: a wide dark-blue sea with the red roofs of a small town on a low peninsula in the distance.",
    sr: "Ilustracija: široko tamnoplavo more, a u daljini crveni krovovi gradića na niskom poluostrvu.",
  },
  strait: {
    en: "Illustration: a ferry crosses the Bosphorus at dusk between two shores, with domes and minarets on one side and a round tower on the other.",
    sr: "Ilustracija: trajekt u sumrak prelazi Bosfor između dve obale, sa kupolama i minaretima na jednoj i okruglom kulom na drugoj strani.",
  },
  passage: {
    en: "Illustration: a lighthouse on a low headland. The water changes from deep blue to bright turquoise in the foreground.",
    sr: "Ilustracija: svetionik na niskom rtu. Voda u prvom planu prelazi iz tamnoplave u svetlu tirkiznu.",
  },
} satisfies Record<string, T>;
export type ArtName = keyof typeof alt;
