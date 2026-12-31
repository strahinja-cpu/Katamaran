import type { T } from "@/lib/types";
import { brand } from "./site";

export const review = {
  title: { en: `Two versions | ${brand}`, sr: `Dve verzije | ${brand}` },
  heading: { en: "Two ways to tell one voyage", sr: "Jedno putovanje, dva načina" },
  intro: {
    en: "Both versions are complete and use the same facts, languages and survey. They are previews: nothing typed into them is sent or saved.",
    sr: "Obe verzije su potpune i imaju iste podatke, jezike i anketu. Ovo su pregledi: ništa što upišete neće biti poslato ni sačuvano.",
  },
  aName: { en: "Follow the catamaran", sr: "Pratite katamaran" },
  aText: {
    en: "One long page. The boat travels down a painted chart as you scroll, past nine places, and stops when you stop.",
    sr: "Jedna duga stranica. Dok skrolujete, brod plovi po naslikanoj karti kraj devet mesta, a staje kada i vi.",
  },
  bName: { en: "The expedition guide", sr: "Vodič kroz ekspediciju" },
  bText: {
    en: "A travel magazine with separate pages. Open the map, a story or the survey directly, in any order.",
    sr: "Putopisni magazin sa više stranica. Kartu, priču ili anketu otvarate direktno, bilo kojim redom.",
  },
  open: { en: "Open version", sr: "Otvorite verziju" },
  shotA: {
    en: "Version A on a computer and a phone: a catamaran seen from above on dark water, beside the headline.",
    sr: "Verzija A na računaru i telefonu: katamaran na tamnoj vodi, viđen odozgo, pored naslova.",
  },
  shotB: {
    en: "Version B on a computer and a phone: a navy masthead, a large headline and the Golubac fortress below it.",
    sr: "Verzija B na računaru i telefonu: tamnoplavo zaglavlje, veliki naslov i ispod njega Golubačka tvrđava.",
  },
} satisfies Record<string, T>;
