import type { T } from "@/lib/types";

export const mapUi = {
  title: { en: "Map of the proposed route", sr: "Karta predložene rute" },
  whole: { en: "Whole route", sr: "Cela ruta" },
  start: { en: "Start", sr: "Polazak" },
  finish: { en: "Finish", sr: "Dolazak" },
  search: { en: "Find a place", sr: "Pronađite mesto" },
  searchHint: { en: "Try Golubac, Istanbul or Thasos", sr: "Na primer Đerdap, Istanbul ili Tasos" },
  clear: { en: "Clear search", sr: "Obrišite pretragu" },
  none: {
    en: "Nothing on the route matches that. Check the spelling or clear the search to see every place.",
    sr: "Nijedno mesto na ruti ne odgovara pretrazi. Proverite kako ste ga napisali ili obrišite pretragu da vidite sva mesta.",
  },
  places: { en: "places", sr: "mesta" },
  question: { en: "A question for the film", sr: "Pitanje za film" },
  onRoute: { en: "On the way at", sr: "Na putu kod stanice" },
  part: { en: "Places on this stretch", sr: "Mesta na ovoj deonici" },
  words: { en: "The route in words", sr: "Ruta opisana rečima" },
  unordered: {
    en: "These places have no set order. The final harbour is undecided.",
    sr: "Ova mesta nemaju utvrđen redosled. Završna luka nije odabrana.",
  },
  unorderedBack: {
    en: "These places have no set order. The starting harbour is undecided.",
    sr: "Ova mesta nemaju utvrđen redosled. Polazna luka nije odabrana.",
  },
  pick: {
    en: "Choose a number on the map or a name from the list.",
    sr: "Izaberite broj na karti ili ime sa spiska.",
  },
} satisfies Record<string, T>;

export const routeWords: Record<"bg-gr" | "gr-bg", T> = {
  "bg-gr": {
    en: "The proposed route leaves Belgrade on the Danube and runs east past Golubac Fortress into the Iron Gates gorge. It continues along the Lower Danube, with Bulgaria and later Romania on the banks, past Ruse, then turns north and east to the delta and the sea at Sulina. From there it follows the western Black Sea coast south, past Nessebar, to the Bosphorus and Istanbul. It crosses the Sea of Marmara, passes through the Dardanelles and enters the Aegean, where it ends somewhere on the northern Greek coast or islands.",
    sr: "Predložena ruta kreće Dunavom iz Beograda i vodi na istok, pored Golubačke tvrđave, u Đerdapsku klisuru. Nastavlja se Donjim Dunavom, između bugarske i rumunske obale, pored Rusea, a zatim skreće na sever i istok do delte i mora kod Suline. Odatle prati zapadnu obalu Crnog mora na jug, pored Nesebara, do Bosfora i Istanbula. Prelazi Mramorno more, prolazi kroz Dardanele i ulazi u Egejsko more, gde se završava negde na severu grčke obale ili na ostrvima.",
  },
  "gr-bg": {
    en: "The proposed route starts somewhere on the northern Greek coast or islands and crosses the Aegean to the Dardanelles. It passes through the strait, crosses the Sea of Marmara to Istanbul and follows the Bosphorus into the Black Sea. From there it runs north along the western coast, past Nessebar, to Sulina, where it enters the Danube. It travels upstream through the delta, along the Lower Danube past Ruse, through the Iron Gates gorge and past Golubac Fortress to Belgrade.",
    sr: "Predložena ruta kreće negde sa severa grčke obale ili sa ostrva i preko Egejskog mora vodi do Dardanela. Prolazi kroz moreuz, prelazi Mramorno more do Istanbula i Bosforom izlazi u Crno more. Odatle ide na sever duž zapadne obale, pored Nesebara, do Suline, gde ulazi u Dunav. Uzvodno prolazi kroz deltu, Donjim Dunavom pored Rusea, kroz Đerdapsku klisuru i pored Golubačke tvrđave do Beograda.",
  },
};

export const formUi = {
  notice: {
    en: "Preview only. Nothing will be sent or saved.",
    sr: "Samo za pregled. Ništa se ne šalje i ne čuva.",
  },
  noticeDone: {
    en: "Preview only. Nothing was sent or saved.",
    sr: "Samo za pregled. Ništa nije poslato ni sačuvano.",
  },
  surveyTitle: { en: "Would you go?", sr: "Da li biste krenuli?" },
  surveyLead: {
    en: "Five short steps. We want the doubts as much as the enthusiasm.",
    sr: "Pet kratkih koraka. Sumnje nas zanimaju koliko i oduševljenje.",
  },
  resume: { en: "Continue the survey", sr: "Nastavite anketu" },
  step: { en: "Step", sr: "Korak" },
  back: { en: "Back", sr: "Nazad" },
  next: { en: "Continue", sr: "Dalje" },
  finish: { en: "Finish the survey", sr: "Završite anketu" },
  optional: { en: "optional", sr: "nije obavezno" },
  many: { en: "Choose all that apply.", sr: "Izaberite sve što važi za vas." },
  chosen: { en: "chosen", sr: "izabrano" },
  select: { en: "Choose a place", sr: "Izaberite mesto" },
  needOne: { en: "Choose an answer to continue.", sr: "Izaberite odgovor da biste nastavili." },
  needMany: {
    en: "Choose at least one answer to continue.",
    sr: "Izaberite bar jedan odgovor da biste nastavili.",
  },
  left: { en: "characters left", sr: "preostalih znakova" },
  doneTitle: { en: "That’s everything. Thank you.", sr: "To je sve. Hvala vam." },
  doneText: {
    en: "In the finished site, your answers would now reach the people planning this voyage. In this preview they stay in this tab and disappear when you close it.",
    sr: "Na gotovom sajtu vaši odgovori bi sada stigli do ljudi koji planiraju putovanje. U ovom pregledu ostaju samo u ovoj kartici i nestaju kada je zatvorite.",
  },
  yourAnswers: { en: "What you told us", sr: "Šta ste nam rekli" },
  change: { en: "Change an answer", sr: "Promenite odgovor" },
  restart: { en: "Start again", sr: "Počnite ispočetka" },
  noAnswer: { en: "No answer", sr: "Bez odgovora" },
  updatesTitle: { en: "Hear if the plan moves forward", sr: "Saznajte ako se plan pokrene" },
  updatesText: {
    en: "If the voyage gets a boat, dates or a decision either way, we would write to say so. This is separate from the survey, and you don’t need it to finish.",
    sr: "Ako putovanje dobije brod, termine ili bilo kakvu odluku, javili bismo vam. Ovo je odvojeno od ankete i nije potrebno da biste je završili.",
  },
  email: { en: "Email address", sr: "Imejl adresa" },
  emailBad: {
    en: "Enter an email address such as name@example.com.",
    sr: "Unesite imejl adresu, na primer ime@example.com.",
  },
  consent: {
    en: "I agree to receive occasional emails about this voyage. I can unsubscribe at any time.",
    sr: "Pristajem da povremeno dobijam imejlove o ovom putovanju. Mogu da se odjavim u svakom trenutku.",
  },
  consentBad: {
    en: "Tick the box if you want us to write to you.",
    sr: "Označite polje ako želite da vam pišemo.",
  },
  sign: { en: "Send me updates", sr: "Šaljite mi novosti" },
  updatesDone: { en: "The form works", sr: "Obrazac radi" },
  updatesDoneText: {
    en: "Your address passed the check and has already been cleared. You have not been signed up to anything.",
    sr: "Adresa je prošla proveru i već je obrisana. Niste ni na šta prijavljeni.",
  },
  again: { en: "Try another address", sr: "Probajte drugu adresu" },
} satisfies Record<string, T>;

export const contactUi = {
  title: { en: "Contact", sr: "Kontakt" },
  pending: {
    en: "This is a preview of the contact section. An email address, phone number and social links will appear here once the club confirms them.",
    sr: "Ovo je pregled dela za kontakt. Imejl adresa, telefon i društvene mreže pojaviće se ovde kada ih klub potvrdi.",
  },
  email: { en: "Email", sr: "Imejl" },
  phone: { en: "Phone", sr: "Telefon" },
  social: { en: "Follow the plans", sr: "Pratite planove" },
  statusTitle: { en: "Where the project stands", sr: "Dokle se stiglo" },
  status: {
    en: "The voyage is an idea with a route. There is no confirmed boat, no dates, no price and no final harbour. We are asking people what they think before deciding any of those.",
    sr: "Putovanje je za sada ideja sa rutom. Brod nije potvrđen, nema termina, cene ni završne luke. Pre nego što o tome odlučimo, pitamo ljude šta misle.",
  },
  dataTitle: { en: "What happens to your data", sr: "Šta se dešava sa vašim podacima" },
  dataLink: { en: "How this preview handles data", sr: "Kako ovaj pregled postupa sa podacima" },
} satisfies Record<string, T>;

export const dataNotes: { title: T; text: T }[] = [
  {
    title: { en: "Nothing leaves this page", sr: "Ništa ne napušta ovu stranicu" },
    text: {
      en: "Survey answers and email addresses typed into this preview are kept in the memory of the open browser tab. They are not sent to a server, written to a file or added to the web address.",
      sr: "Odgovori iz ankete i imejl adrese unete u ovaj pregled ostaju u memoriji otvorene kartice. Ne šalju se na server, ne upisuju u datoteku i ne dodaju u adresu stranice.",
    },
  },
  {
    title: { en: "Reloading clears everything", sr: "Osvežavanje briše sve" },
    text: {
      en: "Close or reload the tab and the answers are gone. Only the language, the direction of travel and the place you have open appear in the address, so that you can share a link to what you see.",
      sr: "Kada zatvorite ili osvežite karticu, odgovori nestaju. U adresi se vide samo jezik, smer putovanja i mesto koje ste otvorili, da biste mogli da podelite vezu ka onome što gledate.",
    },
  },
  {
    title: { en: "No cookies, no tracking", sr: "Bez kolačića i praćenja" },
    text: {
      en: "The preview sets no cookies, uses no analytics and loads nothing from other companies.",
      sr: "Pregled ne postavlja kolačiće, ne koristi analitiku i ne učitava ništa sa tuđih servera.",
    },
  },
  {
    title: { en: "Before the real site opens", sr: "Pre nego što se otvori pravi sajt" },
    text: {
      en: "A public version would need a named organiser, a full privacy notice and a clear way to ask for your data to be deleted. None of that is in place yet, which is why the forms are switched off.",
      sr: "Javnoj verziji bili bi potrebni imenovani organizator, potpuno obaveštenje o privatnosti i jasan način da zatražite brisanje podataka. Ništa od toga još ne postoji, pa obrasci zato nisu uključeni.",
    },
  },
];
