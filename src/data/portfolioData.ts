import type { ServiceItem, ShowcasePhoto } from '../types/photography';

export const HERO_IMAGE_URL = '/images/_Y6A6833-Bearbeitet-2-Bearbeitet.webp';

export const SHOWCASE_PHOTOS: ShowcasePhoto[] = [
  {
    id: 'Portrait Miss D.',
    title: 'Klarheit im weichen Licht',
    category: 'Studio',
    location: 'Zürich',
    year: '2026',
    aspect: 'landscape',
    featured: true,
    imageUrl: '/images/_Y6A7263-Bearbeitet-2.webp',
    caption:
      'Gestochen scharfes Studio-Portrait mit fein modelliertem Beauty-Light und weicher Hautzeichnung.',
    exif: {
      camera: 'Canon',
      lens: 'RF 28-70mm F2.0',
      aperture: 'f/4.0',
      shutter: '1/250s',
      iso: 'ISO 200',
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
    imageUrl: '/images/_Y6A7562-Bearbeitet.webp',
    caption:
      'Präzises Charakter und Fashionportrait im Studiolicht — voller Fokus auf Ausdruck, Blickkontakt und feinste Texturen.',
    exif: {
      camera: 'Canon',
      lens: 'RF 28-70mm F2.0',
      aperture: 'f/4.0',
      shutter: '1/250s',
      iso: 'ISO 200',
    },
  },
  {
    id: 'Motion-Portrait mit Akzent Miss A.',
    title: 'Motion-Portrait mit Akzent Miss A.',
    category: 'Studio', // 'Studio' oder 'Charakter'
    location: 'Zürich',
    year: '2026',
    aspect: 'portrait', // 'portrait' (Hochformat) oder 'landscape' (Querformat) – immer kleingeschrieben!
    featured: true,
    imageUrl: '/images/_Y6A6780-Bearbeitet-2.webp',
    caption:
      'Wenn die Haare fliegen, und dazu akzentuierte Haarspitzen.',
    exif: {
      camera: 'Canon',
      lens: 'RF 28-70mm F2.0',
      aperture: 'f/2.0',
      shutter: '1/250s',
      iso: 'ISO 200',
    },
  },
  {
    id: 'Charakterportrait mit starkem Hintergrundakzent Miss A.',
    title: 'Charakterportrait mit starkem Hintergrundakzent Miss A.',
    category: 'Charakter',
    location: 'Zürich',
    year: '2026',
    aspect: 'landscape',
    featured: true,
    imageUrl: '/images/_14A4593-Bearbeitet.webp',
    caption:
      'Farbliche Abhebung vom Hintergrund.',
    exif: {
      camera: 'Canon',
      lens: 'RF 28-70mm f/2.0',
      aperture: 'f/2.2',
      shutter: '1/250s',
      iso: 'ISO 200',
    },
  },
  {
    id: 'Bokehportrait Miss D.',
    title: 'Bokehportrait Miss D.',
    category: 'Charakter',
    location: 'Zürich',
    year: '2026',
    aspect: 'portrait',
    featured: true,
    imageUrl: '/images/_14A3076 Kopie.webp',
    caption:
      'Freigestellt durch ein Unschärfebokeh.',
    exif: {
      camera: 'Canon',
      lens: 'RF 85mm f/1.2',
      aperture: 'f/2.0',
      shutter: '1/250s',
      iso: 'ISO 200',
    },
  },
  {
    id: 'Studioportrait mit Akzent im Haar Miss A.',
    title: 'Studioportrait mit Akzent im Haar Miss A.',
    category: 'Studio',
    location: 'Zürich',
    year: '2026',
    aspect: 'portrait',
    featured: true,
    imageUrl: '/images/_Y6A6765-Bearbeitet-2.webp',
    caption:
      'Farbliche Akzente im Haar.',
    exif: {
      camera: 'Canon',
      lens: 'RF 28-70mm f/2.0',
      aperture: 'f/2.2',
      shutter: '1/250s',
      iso: 'ISO 200',
    },
  },
  
  {
    id: 'Studioportrait mit sanftfarbenem Hintergrund Miss M.',
    title: 'Studioportrait mit farblichem Hintergrund Miss M.',
    category: 'Studio',
    location: 'Zürich',
    year: '2026',
    aspect: 'portrait',
    featured: true,
    imageUrl: '/images/_14A6692-Bearbeitet.webp',
    caption:
      'Gestochen scharfes Portrait auf Sanftrosa Hintergrund.',
    exif: {
      camera: 'Canon',
      lens: 'RF 85mm f/1.2',
      aperture: 'f/4.5',
      shutter: '1/200s',
      iso: 'ISO 200',
    },
  },
 
  {
    id: 'Schulterportrait auf sanftfarbenem Hintergrund Miss M.',
    title: 'Studioportrait über die Schulter auf sanftfarbenem Hintergrund Miss M.',
    category: 'Studio',
    location: 'Zürich',
    year: '2026',
    aspect: 'portrait',
    featured: true,
    imageUrl: '/images/_14A6694-Bearbeitet.webp',
    caption:
      'Portrait über die Schulter auf Sanftrosa Hintergrund.',
    exif: {
      camera: 'Canon',
      lens: 'RF 85mm f/1.2',
      aperture: 'f/4.5',
      shutter: '1/200s',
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
