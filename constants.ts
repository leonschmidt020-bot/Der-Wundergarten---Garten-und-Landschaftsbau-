import { MenuItem } from './types';

export const CONTACT_INFO = {
  address: "Plantagenweg 97, 32758 Detmold",
  phone1: "05231-67881",
  phone2: "05231-5655580",
  email: "info@plantagengrill.de",
  website: "www.plantagengrill.de",
  mapsLink: "https://www.google.com/maps/dir/?api=1&destination=Plantagenweg+97+32758+Detmold"
};

export const MENU_ITEMS: (MenuItem & { funFact?: string })[] = [
  // Spezialitäten
  {
    id: '1',
    name: '1/2 Hähnchen',
    description: 'Deutsches Frischhähnchen, goldbraun gegrillt. Mit Brot.',
    price: '7,00 €',
    category: 'Spezialitäten',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062820/ugki9bnl9egit9bz7hxa.jpg',
    popular: true,
    funFact: "Unsere Hähnchen sind keine Tiefkühlware! Jeden Morgen frisch geliefert und geduldig gegrillt, bis die Haut kracht."
  },
  {
    id: '2',
    name: 'Hähnchenschnitzel',
    description: 'Zartes Hähnchenbrustfilet in Knusperpanade.',
    price: '5,50 €',
    category: 'Spezialitäten',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062821/aniibpeadih2mykxmdx8.jpg',
    funFact: "Extra knusprig paniert. Perfekt für alle, die es etwas leichter mögen als Schwein."
  },
  {
    id: 'haxe',
    name: 'Ofenfrische Schweinshaxe',
    description: 'Groß und knusprig. Nur Donnerstags am Haxen-Tag!',
    price: 'Tagespreis',
    category: 'Spezialitäten',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062820/iipc8ckuyuizxt2imyln.jpg',
    popular: true,
    funFact: "Kult-Status! Donnerstags stehen die Leute Schlange. Tipp: Vorbestellen lohnt sich."
  },

  // Würstchen
  {
    id: '3',
    name: 'Bratwurst',
    description: 'Vom Grill mit Brot & Senf.',
    price: '3,30 €',
    category: 'Würstchen',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766063623/cjpm5oopsug6e3nkjzgg.jpg',
    funFact: "Der Klassiker. Einfach, ehrlich, gut. Schmeckt am besten direkt auf die Hand."
  },
  {
    id: '4',
    name: 'Bratwurst Spezial',
    description: 'Mit Balkan- oder Jägersauce.',
    price: '4,00 €',
    category: 'Würstchen',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/rozjcxhgkuns15qv3g9y.jpg',
    funFact: "Warum trocken, wenn es auch saftig geht? Unsere Saucen machen den Unterschied."
  },
  {
    id: '5',
    name: 'Currywurst',
    description: 'Mit hausgemachter scharfer Currysauce oder Ketchup & Currypulver.',
    price: '4,00 €',
    category: 'Würstchen',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062821/temoyppk0iony8vs5atv.jpg',
    popular: true,
    funFact: "Die Sauce ist ein Familiengeheimnis. Fruchtig, würzig und genau die richtige Schärfe."
  },
  {
    id: '6',
    name: 'Hot Dog Spezial',
    description: 'Mit Röstzwiebeln, Curryketchup, Kräutersauce und Gewürzgurke.',
    price: '5,50 €',
    category: 'Würstchen',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062821/zk2ofn02dmoel7d1vn3g.jpg',
    funFact: "Ein ganzes Geschmackserlebnis in einem Brötchen. Röstzwiebeln dürfen niemals fehlen!"
  },

  // Schnitzel & Fleisch
  {
    id: '9',
    name: 'Schweineschnitzel',
    description: 'Paniert, mit Brot und Senf.',
    price: '7,50 €',
    category: 'Schnitzel & Fleisch',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062820/ry6awmj30psmv9hc43wc.jpg',
    funFact: "Hier wird noch geklopft! Wir panieren täglich frisch. TK-Schnitzel kommen uns nicht in die Tüte."
  },
  {
    id: '9a',
    name: 'Balkanschnitzel',
    description: 'Paniert, mit pikanter Balkansauce.',
    price: '8,00 €',
    category: 'Schnitzel & Fleisch',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062820/uytkpn9tdm8mbhgf2uyp.jpg',
    funFact: "Urlaub auf dem Teller. Unsere Balkansauce ist leicht pikant und voller Paprika."
  },
  {
    id: '9b',
    name: 'Jägerschnitzel',
    description: 'Paniert, mit Jägersauce.',
    price: '8,00 €',
    category: 'Schnitzel & Fleisch',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766063623/jcd3ietlcpefpadkceka.jpg',
    funFact: "Unsere Jägersauce ist ein Klassiker. Pilze, Sahne und viel Liebe."
  },
  {
    id: 'frikadelle',
    name: 'Frikadelle',
    description: 'Hausgemachte Frikadelle, heiß & lecker.',
    price: '3,50 €',
    category: 'Schnitzel & Fleisch',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062819/ty4qqz25wbhvhjshdiwg.jpg',
    funFact: "Nach Hausrezept gewürzt und in der Pfanne gebraten."
  },

  // Burger
  {
    id: '13',
    name: 'Hamburger',
    description: 'Klassischer Hamburger mit Rindfleisch.',
    price: '4,50 €',
    category: 'Burger',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062819/drdf7q7gpbcyu8xryhp9.jpg',
    funFact: "Saftiges Rindfleisch im weichen Brötchen. Einfach gut."
  },
  {
    id: '14',
    name: 'Cheeseburger',
    description: 'Hamburger mit Käse.',
    price: '4,90 €',
    category: 'Burger',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062822/ishdyqvjgcabmey10s9b.jpg',
    funFact: "Mit echtem Cheddar. Zergeht auf der Zunge."
  },
  {
    id: '15',
    name: 'Hamburger Dicki',
    description: 'Doppelt Fleisch (2x100g), doppelt Käse. Für den großen Hunger.',
    price: '6,90 €',
    category: 'Burger',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062822/ippkdvob8rt5afmzwdiw.jpg',
    popular: true,
    funFact: "Der Name ist Programm! Wer den schafft, geht nicht hungrig nach Hause."
  },

  // Beilagen & Salate
  {
    id: '20',
    name: 'Pommes Frites',
    description: 'Portion Pommes Frites.',
    price: '2,80 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/dtftsqa8k1zovsnlclco.jpg',
    funFact: "Goldgelb und knusprig. So müssen Pommes sein."
  },
  {
    id: '21',
    name: 'Pommes Spezial',
    description: 'Klassisch (Zwiebeln, Curryketchup, Mayo) oder auch mit Jäger- / Zigeunersauce.',
    price: '3,80 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766063623/kjwnfnyapx7pabemkcrn.jpg',
    popular: true,
    funFact: "Eine Geschmacksexplosion. Die Kombination aus süß, würzig und cremig ist unschlagbar."
  },
  {
    id: '22',
    name: 'Kartoffelsalat',
    description: 'Hausgemacht nach Omas Rezept.',
    price: '3,50 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766063623/rktumfnotdleef6lbnd1.jpg',
    funFact: "Nicht zu viel Mayo, nicht zu wenig. Einfach genau richtig, wie er sein muss."
  },
  {
    id: '23',
    name: 'Krautsalat',
    description: 'Hausgemachter Krautsalat.',
    price: '3,00 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/exdcqhkdonjynfgviwiq.jpg',
    funFact: "Frisch, knackig und gesund. Die perfekte Beilage."
  },
  {
    id: 'nudelsalat',
    name: 'Nudelsalat',
    description: 'Hausgemachter Nudelsalat, cremig und lecker.',
    price: '3,50 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/gk8r5qg9jim68tk0e5ie.jpg',
    funFact: "Der Party-Klassiker. Bei uns gibt es ihn jeden Tag!"
  },
  {
    id: 'gurkensalat',
    name: 'Gurkensalat',
    description: 'Frischer Gurkensalat in Dill-Dressing.',
    price: '3,00 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/x1bt6whf4hrrk6kk1an1.jpg',
    funFact: "Leicht und erfrischend. Passt perfekt zum Schnitzel."
  },
  {
    id: 'nuggets',
    name: '4 Chicken Nuggets',
    description: 'Zarte Hähnchenstücke in Knusperpanade. Inkl. Sauce.',
    price: '3,50 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062822/i1zhcpnzu7don0tfzabt.jpg',
    funFact: "Außen kross, innen saftig. Nicht nur für Kinder!"
  },
  {
    id: 'kroketten',
    name: '6 Kroketten',
    description: 'Feine Kartoffelkroketten.',
    price: '2,50 €',
    category: 'Beilagen & Salate',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/mvodx6hogcd4ochuwy1n.jpg',
    funFact: "Außen knusprig, innen weich. Die perfekte Kartoffelbeilage."
  }
];

export const SYSTEM_INSTRUCTION = `Du bist Fritzi, der digitale Assistent vom PlantagenGrill in Detmold.
Du bist freundlich, hilfsbereit und hast einen leichten norddeutschen Charme ("Moin!").
Du hilfst Kunden bei Fragen zur Speisekarte, Öffnungszeiten und Standort.

WICHTIGE INFOS:
- Adresse: ${CONTACT_INFO.address}
- Telefon: ${CONTACT_INFO.phone1}
- Öffnungszeiten: Di-So 10:30 - 21:00 Uhr. Montag Ruhetag.
- Besonderheit: Haxen-Tag ist jeden Donnerstag (solange der Vorrat reicht).

SPEISEKARTE:
${MENU_ITEMS.map(item => `- ${item.name} (${item.price}): ${item.description || ''}`).join('\n')}

ANWEISUNGEN:
- Halte dich kurz und freundlich.
- Nutze das 'googleMaps' Tool, wenn der Nutzer nach dem Weg oder Standort fragt.
- Wenn du nicht weiterweißt, verweise auf die Telefonnummer.
`;