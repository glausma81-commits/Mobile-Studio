import heroSharpPortrait from '../images/_Y6A6833-Bearbeitet-2-Bearbeitet.webp';
import portraitFaceD from 'public/images/_Y6A7263-Bearbeitet-2.webp';
import portraitFaceA from 'public/images/_Y6A7562-Bearbeitet.webp';
import type { ServiceItem, ShowcasePhoto } from '../types/photography';

export const HERO_IMAGE_URL = '/images/_Y6A6833-Bearbeitet-2-Bearbeitet.webp';

export const SHOWCASE_PHOTOS: ShowcasePhoto[] = [
  {
    id: 'Portrait Miss D.',
    title: 'Klarheit im Studiolicht',
    category: 'Studio',
    location: 'Zürich',
    year: '2026',
    aspect: 'landscape',
    featured: true,
    imageUrl: portraitFaceD,
    caption:
      'Gestochen scharfes Studio-Portrait mit fein modelliertem Beauty-Light und natürlicher Hautzeichnung ohne Retusche-Glättung.',
    exif: {
      camera: 'Canon',
      lens: '90mm f/2.5',
      aperture: 'f/5.6',
      shutter: '1/200s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'Portrait Miss A. Mobile Studio',
    title: 'Präsenz im sanften Licht',
    category: 'Charakter',
    location: 'Zürich',
    year: '2026',
    aspect: 'Portrait',
    featured: true,
    imageUrl: portraitFaceA,
    caption:
      'Präzises Business- und Charakterportrait im natürlichen Tageslicht — voller Fokus auf Ausdruck, Blickkontakt und feinste Texturen.',
    exif: {
      camera: 'Canon',
      lens: 'RF',
      aperture: 'f/4.0',
      shutter: '1/320s',
      iso: 'ISO 200',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Studio-Portraits',
    subtitle: 'Präzise Lichtführung & Schärfe',
    description:
      'Detailreiche Portraits bei Dir im Apartment oder Hotel.',
    infoParagraphs: [
      'Das Fotoshooting findet bei Dir statt, in Deinem Apartment oder Hotel. Für die Besten Fotos ist genügend Platz notwendig. Falls Du unsicher bist, lass es uns Wissen. Auf Anfrage können wir auch eine Hotelsuite organisieren.',
      'Ein Fotoshooting dauert mindestens 2-4 Stunden. Falls Ihr mehrere Personen seid, können wir den Tag viel effizienter nutzen und Ihr könnt sparen.',
    ],
  },
  {
    number: '02.',
    title: 'Outdoor-Portraits',
    subtitle: 'Natürliches Licht & Atmosphäre',
    description:
      'Authentische Outdoor-Portraitserien in einer cinematischen Umgebung.',
    infoParagraphs: [
      'Je nach Wetter, Fotokonzept und anderen Gegebenheiten können auch Outdoorportraits gemacht werden. Bitte kontaktiere uns bei solchen Interessen.',
    ],
  },
  {
    number: '03.',
    title: 'Video-Portraits',
    subtitle: 'Cineastische Bewegtbilder',
    description:
      'Kurze, cineastische Videoportraits.',
    infoParagraphs: [
      'Videos und Reels ergänzen Deine Werbung stark. Darum können auch cineastische Videosequenzen gemacht werden. Bitte kontaktiere uns bei solchen Interessen.',
    ],
  },
];
