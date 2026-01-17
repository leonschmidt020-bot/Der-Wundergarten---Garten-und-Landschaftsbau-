import { ServiceItem } from '../../types';
// Note: We need to handle icons in the component, so data will store icon names or keys.

export const servicesHeader = {
  backgroundImage: "https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851395/tn5uyglhy3278te4sndw.jpg",
  badge: "Kompetenz",
  title: "Leistungsspektrum"
};

export const servicesList = [
  {
    title: 'Gartenneugestaltung',
    description: 'Komplette Neuanlage Ihres Gartens nach individuellen Wünschen. Wir planen und realisieren Ihren Traumgarten von Grund auf.',
    iconKey: 'Flower2',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851393/gjngt0698sfvl0mcw1qo.jpg'
  },
  {
    title: 'Gartenpflege',
    description: 'Fachgerechte Pflege privater und öffentlicher Grünflächen. Rasenmähen, Vertikutieren, Düngen und Unkrautentfernung.',
    iconKey: 'Shovel',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/sfzt1hi9wtl2uziwrlba.jpg'
  },
  {
    title: 'Pflasterarbeiten',
    description: 'Hochwertige Pflasterungen für Wege, Terrassen und Einfahrten. Wir verlegen Naturstein, Betonstein und Klinker fachgerecht.',
    iconKey: 'Hammer',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/fao0mc9zv1od0ft36wqb.jpg'
  },
  {
    title: 'Baum- & Pflanzenpflege',
    description: 'Schnitt, Pflege und Fällungen von Bäumen sowie Neupflanzungen. Unsere Experten sorgen für gesunde Pflanzen.',
    iconKey: 'Trees',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851393/b20lfmrtyawtkgdbdrgq.jpg'
  },
  {
    title: 'Zaun- & Teichbau',
    description: 'Konstruktion von Zäunen als Sichtschutz und Gestaltungselement, sowie Bau von idyllischen Gartenteichen.',
    iconKey: 'Ruler',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/enprvf0scztoxj2lvmad.jpg'
  },
  {
    title: 'Winterdienst',
    description: 'Zuverlässige Räumung und Streuung in der kalten Jahreszeit. Wir sorgen für Sicherheit auf Ihren Wegen und Zufahrten.',
    iconKey: 'Snowflake',
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/jylucoewjpunvvwuit38.jpg'
  },
];

export const customService = {
  title: "Individuelle Wünsche?",
  text: "Wir realisieren auch Projekte, die nicht in dieser Liste stehen. Sprechen Sie uns an.",
  button: "Kontakt aufnehmen"
};
