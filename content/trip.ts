import type { T } from "@/lib/types";

export const benefits: { id: string; title: T; text: T }[] = [
  {
    id: "unpack",
    title: { en: "Unpack once", sr: "Raspakujete se samo jednom" },
    text: {
      en: "Your bag is stowed on the first day and stays there. After that, the view does the moving.",
      sr: "Torbu odložite prvog dana i tu ostaje. Posle toga se menja samo pogled.",
    },
  },
  {
    id: "river",
    title: { en: "Follow a river until it is a sea", sr: "Pratite reku dok ne postane more" },
    text: {
      en: "For the first part there is always a bank on each side of you. Then, past the last reeds at Sulina, there isn’t. Few journeys let you see where a river ends.",
      sr: "U prvom delu puta obala je uvek i sa leve i sa desne strane. A onda, iza poslednje trske kod Suline, više je nema. Retko koje putovanje vam pokaže gde se reka završava.",
    },
  },
  {
    id: "few",
    title: { en: "Ten people at most", sr: "Najviše deset ljudi" },
    text: {
      en: "By the second week you will know how everyone takes their coffee, and who would rather be left alone before nine.",
      sr: "Do druge nedelje znaćete ko kakvu kafu pije i koga pre devet ne treba dirati.",
    },
  },
  {
    id: "history",
    title: { en: "Come to old places the old way", sr: "Starim mestima priđite starim putem" },
    text: {
      en: "A fortress makes more sense from the river it was built to watch. Lunch could be whatever the market had that morning.",
      sr: "Tvrđavu bolje razumete sa reke koju je čuvala. A za ručak može biti ono što je tog jutra bilo na pijaci.",
    },
  },
  {
    id: "quiet",
    title: { en: "Keep your seat, change the view", sr: "Isto mesto, drugi pogled" },
    text: {
      en: "On some days the best seat is the one you took for breakfast. By lunch, the riverbanks have changed completely. Further south, if conditions allow, the morning could start with a swim.",
      sr: "Nekih dana najbolje mesto je ono na koje ste seli za doručkom. Do ručka su se obale potpuno promenile. Južnije, ako uslovi dozvole, jutro može da počne i kupanjem.",
    },
  },
  {
    id: "optional",
    title: { en: "Join in, or don’t", sr: "Uključite se, ili nemojte" },
    text: {
      en: "Where conditions and permits allow, there could be a night in a tent ashore, a morning with a fishing rod, or an hour learning to tie up a boat and light a stove outdoors. All of it is optional. Reading counts.",
      sr: "Gde uslovi i dozvole omoguće, moglo bi se prespavati u šatoru na obali, pecati ujutru ili za sat vremena naučiti kako se vezuje brod i pali vatra u prirodi. Ništa od toga nije obavezno. I čitanje se računa.",
    },
  },
];

export const suits: { who: T; text: T }[] = [
  {
    who: { en: "You travel alone but like company", sr: "Putujete sami, ali volite društvo" },
    text: {
      en: "You would eat with other people and still have the early deck to yourself.",
      sr: "Obroci su sa drugima, a paluba je rano ujutru samo vaša.",
    },
  },
  {
    who: { en: "You are a couple, or old friends", sr: "Vi ste par ili stari prijatelji" },
    text: {
      en: "You want three weeks in the same place at the same time, without planning every day of it.",
      sr: "Želite tri nedelje na istom mestu, u isto vreme, bez planiranja svakog dana.",
    },
  },
  {
    who: { en: "You read every information board", sr: "Čitate svaku tablu sa objašnjenjem" },
    text: {
      en: "A Neolithic village, a Roman road and a medieval toll point all lie along the first stretch of river.",
      sr: "Neolitsko naselje, rimski put i srednjovekovna naplata prolaza nalaze se već na prvoj deonici reke.",
    },
  },
  {
    who: { en: "You would get up at dawn for pelicans", sr: "Ustali biste u zoru zbog pelikana" },
    text: {
      en: "And forgive them if they didn’t turn up.",
      sr: "I oprostili im ako se ne pojave.",
    },
  },
  {
    who: { en: "You are never in a hurry to arrive", sr: "Nikad vam se ne žuri da stignete" },
    text: {
      en: "You have looked out of a train window for an hour and been sorry to see the station.",
      sr: "Desilo vam se da sat vremena gledate kroz prozor voza i da vam bude žao kad naiđe stanica.",
    },
  },
  {
    who: { en: "Your work can wait for a signal", sr: "Vaš posao može da sačeka signal" },
    text: {
      en: "You work remotely, set your own hours, and can live with some of them moving.",
      sr: "Radite na daljinu, sami određujete radno vreme i ne smeta vam da se ono ponekad pomeri.",
    },
  },
];

export const realities: { what: T; text: T }[] = [
  {
    what: { en: "Three weeks is a long time", sr: "Tri nedelje su dug period" },
    text: {
      en: "The estimate is 20–21 days one way. Add getting to the boat and home again. It could change.",
      sr: "Procena je 20–21 dan u jednom smeru. Dodajte dolazak do broda i povratak kući. Trajanje se može promeniti.",
    },
  },
  {
    what: { en: "You will live close together", sr: "Živi se blizu jedni drugima" },
    text: {
      en: "On a day under way you can’t go for a walk to get some space.",
      sr: "Dok se plovi, ne možete izaći u šetnju da biste malo bili sami.",
    },
  },
  {
    what: { en: "You might share a cabin", sr: "Možda ćete deliti kabinu" },
    text: {
      en: "Cabins are undecided. Sharing with someone you have only just met is possible.",
      sr: "Raspored kabina nije određen. Moguće je deljenje sa osobom koju ste tek upoznali.",
    },
  },
  {
    what: { en: "Some days are only water", sr: "Neki dani su samo voda" },
    text: {
      en: "There would be long stretches under way, without a stop and sometimes without a coast.",
      sr: "Bilo bi dugih deonica bez stajanja, a ponekad i bez obale na vidiku.",
    },
  },
  {
    what: { en: "The internet will drop out", sr: "Internet će se prekidati" },
    text: {
      en: "We can’t promise a connection. At sea there may be none.",
      sr: "Ne možemo da obećamo vezu. Na moru je možda neće ni biti.",
    },
  },
  {
    what: { en: "The plan will move", sr: "Plan će se menjati" },
    text: {
      en: "Weather, locks and permits would decide more than a timetable does.",
      sr: "Vreme, prevodnice i dozvole odlučivali bi više nego red plovidbe.",
    },
  },
];

export const day: { when: T; title: T; text: T }[] = [
  {
    when: { en: "Early", sr: "Rano" },
    title: { en: "The deck is nearly empty", sr: "Paluba je skoro prazna" },
    text: {
      en: "Mist on the water, one or two people with a mug. Nobody has to say good morning yet.",
      sr: "Izmaglica nad vodom, jedna ili dve osobe sa šoljom u ruci. Još niko ne mora da kaže dobro jutro.",
    },
  },
  {
    when: { en: "Morning", sr: "Pre podne" },
    title: { en: "Under way", sr: "U plovidbi" },
    text: {
      en: "The engines settle into one note. Someone works at the table, someone watches herons, someone goes back to bed.",
      sr: "Motori se smire na jednom tonu. Neko radi za stolom, neko posmatra čaplje, neko se vraća u krevet.",
    },
  },
  {
    when: { en: "Midday", sr: "Podne" },
    title: { en: "One long lunch", sr: "Jedan dug ručak" },
    text: {
      en: "Bread, tomatoes, something bought at the last quay. If you like cooking, you could help.",
      sr: "Hleb, paradajz i nešto kupljeno na poslednjem keju. Ako volite da kuvate, možete da pomognete.",
    },
  },
  {
    when: { en: "Afternoon", sr: "Po podne" },
    title: { en: "Ashore, or not", sr: "Na obalu, ili ne" },
    text: {
      en: "Where a stop is possible: a fortress, a market, a swim. Where it isn’t: a book and a changing bank.",
      sr: "Gde je pristajanje moguće: tvrđava, pijaca, kupanje. Gde nije: knjiga i obala koja se menja.",
    },
  },
  {
    when: { en: "Evening", sr: "Veče" },
    title: { en: "The river goes quiet", sr: "Reka se smiri" },
    text: {
      en: "Dinner together, a short film about tomorrow’s stretch of water, and an argument about which star that is.",
      sr: "Zajednička večera, kratak film o sutrašnjoj deonici i rasprava o tome koja je ono zvezda.",
    },
  },
];

export const activities: { title: T; text: T }[] = [
  {
    title: { en: "Swimming", sr: "Kupanje" },
    text: {
      en: "Mainly in the Aegean, when the crew says the place and the weather are right.",
      sr: "Uglavnom u Egejskom moru, kada posada proceni da su mesto i vreme pogodni.",
    },
  },
  {
    title: { en: "A night ashore", sr: "Noć na obali" },
    text: {
      en: "A tent and a fire, only where camping is allowed.",
      sr: "Šator i vatra, samo tamo gde je kampovanje dozvoljeno.",
    },
  },
  {
    title: { en: "Fishing", sr: "Pecanje" },
    text: {
      en: "River or sea, with the right local permit.",
      sr: "Na reci ili moru, uz odgovarajuću lokalnu dozvolu.",
    },
  },
  {
    title: { en: "Basic skills", sr: "Osnovne veštine" },
    text: {
      en: "Knots, reading a river chart, helping with the lines, lighting a stove outdoors.",
      sr: "Čvorovi, čitanje rečne karte, pomoć oko konopaca, paljenje vatre u prirodi.",
    },
  },
  {
    title: { en: "Cooking", sr: "Kuvanje" },
    text: {
      en: "Shopping at a market and cooking what you find.",
      sr: "Odlazak na pijacu i kuvanje onoga što se tamo nađe.",
    },
  },
];

export const tradeoffs: { get: T; give: T }[] = [
  {
    get: { en: "One bed for the whole journey", sr: "Jedan krevet za celo putovanje" },
    give: { en: "Possibly someone else’s alarm clock", sr: "Možda i tuđi budilnik" },
  },
  {
    get: { en: "Mornings with nothing planned", sr: "Jutra bez ikakvog plana" },
    give: {
      en: "Knowing exactly where you will be on day twelve",
      sr: "Sigurnost gde ćete tačno biti dvanaestog dana",
    },
  },
  {
    get: { en: "A small group you get to know", sr: "Malu grupu koju upoznate" },
    give: { en: "The choice of avoiding someone", sr: "Mogućnost da nekoga izbegnete" },
  },
  {
    get: { en: "Open sea, no notifications", sr: "Otvoreno more, bez obaveštenja" },
    give: { en: "A video call you can rely on", sr: "Video-poziv na koji se možete osloniti" },
  },
];

export const lifeNotes: Record<"group" | "cabins" | "work" | "rest", { title: T; text: T }> = {
  group: {
    title: { en: "Ten strangers, roughly", sr: "Desetak nepoznatih ljudi" },
    text: {
      en: "Up to ten guests is small enough for one table and too small for cliques. It also means one difficult mood is felt by everyone. A conversation before the trip, so people know who they would be travelling with, is one of the ideas we are testing.",
      sr: "Do deset putnika staje za jedan sto, a premalo je za klanove. To znači i da se jedno loše raspoloženje oseti na celom brodu. Razmišljamo o razgovoru pre polaska, da ljudi znaju s kim bi putovali.",
    },
  },
  cabins: {
    title: { en: "Cabins are the open question", sr: "Kabine su otvoreno pitanje" },
    text: {
      en: "No boat has been chosen, so there is no cabin plan to show you. Sharing a small cabin, in separate berths, is one possibility. So is a private cabin at extra cost. The survey asks what you could live with for three weeks, and “I couldn’t” is a useful answer.",
      sr: "Brod još nije izabran, pa nemamo raspored kabina koji bismo vam pokazali. Jedna mogućnost je deljenje male kabine, uz odvojene ležajeve. Druga je zasebna kabina uz doplatu. U anketi pitamo šta bi vam odgovaralo tri nedelje. I „ne bih mogao/la“ je koristan odgovor.",
    },
  },
  work: {
    title: { en: "Working on the way", sr: "Rad usput" },
    text: {
      en: "There would be a table, and there would be hours. What we can’t promise is a connection. If your job survives an afternoon offline, it could work. If it needs a call at three every day, it probably won’t.",
      sr: "Sto bi postojao, a postojali bi i sati. Ono što ne možemo da obećamo jeste veza. Ako vaš posao preživi popodne bez interneta, moglo bi da funkcioniše. Ako svakog dana u tri imate poziv, verovatno ne.",
    },
  },
  rest: {
    title: { en: "Doing nothing, properly", sr: "Ne raditi ništa, kako treba" },
    text: {
      en: "A day on the river has long middles. Nobody is keeping a programme and nobody will knock to ask if you are joining in.",
      sr: "Dan na reci ima duge sredine. Niko ne vodi program i niko neće kucati na vrata da pita da li se pridružujete.",
    },
  },
};

export const faq: { q: T; a: T }[] = [
  {
    q: { en: "Has the boat been chosen?", sr: "Da li je brod izabran?" },
    a: {
      en: "No. The drawings show the type we have in mind: a motor catamaran with two hulls and no sails. The actual vessel, its cabins and its facilities are undecided.",
      sr: "Nije. Crteži pokazuju tip broda koji imamo u vidu: motorni katamaran sa dva trupa, bez jedara. Konkretan brod, kabine i oprema nisu određeni.",
    },
  },
  {
    q: { en: "Where in Greece would it end?", sr: "Gde bi se u Grčkoj završilo?" },
    a: {
      en: "Somewhere on the northern Aegean coast or islands. The final harbour hasn’t been chosen. If you travel the other way, the same is true of the starting harbour.",
      sr: "Negde na severu Egejskog mora, na obali ili ostrvima. Završna luka nije odabrana. Ako putujete u suprotnom smeru, isto važi za polaznu luku.",
    },
  },
  {
    q: { en: "How long would it take?", sr: "Koliko bi trajalo?" },
    a: {
      en: "Our working estimate is 20–21 days in one direction, including time in Greece. Going to Belgrade means travelling against the current for much of the way, so the two directions may differ.",
      sr: "Okvirna procena je 20–21 dan u jednom smeru, uključujući boravak u Grčkoj. Ka Beogradu se velikim delom plovi uzvodno, pa se dva smera mogu razlikovati.",
    },
  },
  {
    q: {
      en: "Will the boat stop at every place on the chart?",
      sr: "Da li bi brod stao na svakom mestu sa karte?",
    },
    a: {
      en: "No. The chart shows possible visits, views from the water, land trips and subjects for films. Permits, weather and time would decide which of them happen.",
      sr: "Ne bi. Karta prikazuje moguće obilaske, poglede sa vode, izlete kopnom i teme za filmove. Šta će se od toga ostvariti zavisi od dozvola, vremena i raspoloživih dana.",
    },
  },
  {
    q: { en: "Would I have my own cabin?", sr: "Da li bih imao/la svoju kabinu?" },
    a: {
      en: "We don’t know yet. Sharing is possible, and so is a private cabin at extra cost. Tell us in the survey which would rule the trip out for you.",
      sr: "Još ne znamo. Moguće je deljenje, a moguća je i zasebna kabina uz doplatu. U anketi nam recite šta bi vas odvratilo od puta.",
    },
  },
  {
    q: { en: "Do I need experience on boats?", sr: "Da li mi je potrebno iskustvo na brodu?" },
    a: {
      en: "The idea is a journey for guests, and any lesson on board would be optional. Health, age and safety requirements haven’t been set yet.",
      sr: "Zamisao je putovanje za goste, a svaka obuka na brodu bila bi po želji. Zdravstveni, starosni i bezbednosni uslovi još nisu određeni.",
    },
  },
  {
    q: { en: "What would it cost?", sr: "Koliko bi koštalo?" },
    a: {
      en: "There is no price yet, so we are not showing one. First we want to know whether the idea itself makes sense to people.",
      sr: "Cena još ne postoji, pa je ne prikazujemo. Prvo želimo da saznamo da li ljudima sama ideja ima smisla.",
    },
  },
  {
    q: { en: "Can I reserve a place?", sr: "Mogu li da rezervišem mesto?" },
    a: {
      en: "No. Bookings are not open and there are no dates. What helps now is your opinion, including the reasons you wouldn’t go.",
      sr: "Ne možete. Rezervacije nisu otvorene i nema termina. Sada nam pomaže vaše mišljenje, uključujući i razloge zbog kojih ne biste išli.",
    },
  },
];

export const regions: Record<string, T> = {
  "01": {
    en: "The river leaves the city, slows down in wide bends and then squeezes between cliffs.",
    sr: "Reka napušta grad, usporava u širokim okukama, a zatim se provlači između stena.",
  },
  "02": {
    en: "Flat country and long horizons, with a different country on each bank, until the Danube breaks up into reeds.",
    sr: "Ravnica i dugi horizonti, sa po jednom državom na svakoj obali, dok se Dunav ne razlije u trsku.",
  },
  "03": {
    en: "Open water, one city on two continents, and two narrow passages with a small sea between them.",
    sr: "Otvoreno more, jedan grad na dva kontinenta i dva uska prolaza sa malim morem između.",
  },
  "04": {
    en: "Islands, coves and old towns within reach of each other. The order and the final harbour are still open.",
    sr: "Ostrva, uvale i stari gradovi nadomak jedni drugima. Redosled i završna luka još su otvoreni.",
  },
};
