export type RoomCategory =
  | 'All'
  | 'Living Room'
  | 'Home Office'
  | 'Bedroom'
  | 'Decor & Accents';

export type AestheticDirection =
  | 'All'
  | 'Warm Minimalist'
  | 'Smoked Walnut'
  | 'Sculpted Plaster';

export type RoomPriority =
  | 'Warm Hosting'
  | 'Calm & Restorative'
  | 'Focused Work';

export interface MaterialSwatch {
  name: string;
  hex: string;
  note: string;
}

export interface HeroPillar {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetCategory: RoomCategory;
  image: string;
  imageAlt: string;
}

export interface CollectionRoom {
  id: string;
  title: string;
  category: Exclude<RoomCategory, 'All'>;
  subtitle: string;
  description: string;
  projectScope: string;
  leadTime: string;
  image: string;
  imageAlt: string;
  palette: MaterialSwatch[];
}

export interface CuratedPiece {
  id: string;
  name: string;
  category: Exclude<RoomCategory, 'All'>;
  aesthetic: Exclude<AestheticDirection, 'All'>;
  priority: RoomPriority;
  materialSummary: string;
  dimensions: string;
  leadTime: string;
  price: number;
  priceDisplay: string;
  description: string;
  architectNote: string;
  image: string;
  imageAlt: string;
  swatches: MaterialSwatch[];
}

export interface ProcessStage {
  step: string;
  title: string;
  timeline: string;
  detail: string;
}

export interface ClientStory {
  id: string;
  clientName: string;
  roleAndLocation: string;
  projectScope: string;
  outcomeMetric: string;
  quote: string;
}

export const STUDIO_INFO = {
  brand: 'Archinter',
  tagline: 'Architecture, Interior Design & Turnkey Construction',
  address: 'Basement Floor, 12-D Commercial Area, EME Sector (DHA Phase 12), Canal Road, Lahore, Pakistan',
  mapsUrl: 'https://maps.app.goo.gl/oNFJD56RwhPxnH1v5',
  reviewsLabel: '49 Google Reviews',
  hours: 'Mon – Sat: 11 AM – 8 PM',
  primaryPhoneDisplay: '0321-9448463',
  primaryPhoneHref: 'tel:+923219448463',
  secondaryPhoneDisplay: '0343-4256212',
  secondaryPhoneHref: 'tel:+923434256212',
  whatsappHref:
    'https://wa.me/923219448463?text=Hello%20Archinter%2C%20I%20would%20like%20to%20discuss%20an%20interior%20design%20project.',
  email: 'info@archinter-lhr.com',
  social: {
    instagram: 'https://www.instagram.com/archinter.lhr/',
    tiktok: 'https://www.tiktok.com/@archinter.lhr',
    facebook: 'https://www.facebook.com/archinter.lhr/',
    youtube: 'https://www.youtube.com/@Archinter',
  },
};

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_archinter_living_1796467930527.jpg',
  alt: 'Sunlit architectural living room by Archinter featuring fluted plaster arches, cream linen sectional, and smoked oak table',
};

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: 'bespoke-furniture',
    title: 'Bespoke Furniture',
    description:
      'Custom-upholstered seating, solid timber tables, and millwork proportioned to your exact room plan.',
    ctaLabel: 'Explore Pieces',
    targetCategory: 'Living Room',
    image: '/src/assets/images/product_velvet_armchair_1796467929123.jpg',
    imageAlt: 'Midnight velvet lounge armchair with smoked walnut legs on limestone floor',
  },
  {
    id: 'architectural-decor',
    title: 'Decor Accents',
    description:
      'Honed travertine luminaires, handmade stoneware vessels, and recessed plaster niches with warm glow.',
    ctaLabel: 'View Accents',
    targetCategory: 'Decor & Accents',
    image: '/src/assets/images/collection_plaster_niches_1796467930549.jpg',
    imageAlt: 'Sculpted plaster wall niches with travertine lamp and stoneware ceramic vessels',
  },
  {
    id: 'turnkey-interiors',
    title: 'Inspired Living',
    description:
      'End-to-end interior architecture from 2D spatial zoning and lighting plans through turnkey site handover.',
    ctaLabel: 'See Spaces',
    targetCategory: 'All',
    image: '/src/assets/images/collection_living_atelier_1796467928482.jpg',
    imageAlt: 'Walnut paneled living salon with curved bouclé sofa and stone coffee table',
  },
];

export const FEATURED_COLLECTIONS: CollectionRoom[] = [
  {
    id: 'col-living-room',
    title: 'Living Room',
    category: 'Living Room',
    subtitle: 'Gathering & Architectural Flow',
    description:
      'Layered walnut millwork, low-profile linen seating, and recessed cove lighting balanced around natural daylight.',
    projectScope: 'Full Spatial Plan · Custom Millwork',
    leadTime: '6–8 weeks execution',
    image: '/src/assets/images/collection_living_atelier_1796467928482.jpg',
    imageAlt: 'Contemporary walnut-paneled living room designed by Archinter',
    palette: [
      { name: 'Smoked Walnut', hex: '#4E3626', note: 'Vertical wall cladding & plinths' },
      { name: 'Oatmeal Bouclé', hex: '#DFD6C7', note: 'Deep modular lounge seating' },
      { name: 'Honed Travertine', hex: '#C7BCB0', note: 'Monolithic low coffee table' },
    ],
  },
  {
    id: 'col-home-office',
    title: 'Home Office',
    category: 'Home Office',
    subtitle: 'Focused Private Study',
    description:
      'Floor-to-ceiling oak cabinetry, acoustic wall finishes, and glare-free brass task lighting built for quiet focus.',
    projectScope: 'Built-In Joinery · Ergonomic Spec',
    leadTime: '4–6 weeks execution',
    image: '/src/assets/images/collection_executive_study_1796467928402.jpg',
    imageAlt: 'Modern oak study and home office with integrated warm shelving illumination',
    palette: [
      { name: 'Natural White Oak', hex: '#B48A5A', note: 'Full-height library shelving' },
      { name: 'Brushed Brass', hex: '#9E8255', note: 'Dome task lamp & hardware' },
      { name: 'Raw Linen', hex: '#E8E0D4', note: 'Framed acoustic wall panels' },
    ],
  },
  {
    id: 'col-bedroom-suite',
    title: 'Bedroom',
    category: 'Bedroom',
    subtitle: 'Restorative Sanctuary',
    description:
      'Tall channeled linen headboards, breathable limewash plaster walls, and warm pendant pools beside solid oak.',
    projectScope: 'Wall Finishes · Soft Furnishings',
    leadTime: '5–7 weeks execution',
    image: '/src/assets/images/collection_master_bedroom_1796467929940.jpg',
    imageAlt: 'Serene master bedroom with channeled linen headboard and warm pendant lamps',
    palette: [
      { name: 'Warm Limewash', hex: '#CBBBA6', note: 'Hand-troweled matte plaster' },
      { name: 'Channeled Flax', hex: '#DDD5C9', note: 'Custom full-wall headboard' },
      { name: 'European Oak', hex: '#9C7853', note: 'Wide-plank brushed flooring' },
    ],
  },
  {
    id: 'col-decor-accessories',
    title: 'Decor Accessories',
    category: 'Decor & Accents',
    subtitle: 'Tactile Objects & Light',
    description:
      'Organic plaster alcoves, porous travertine table lamps, and wheel-thrown ceramics curated to soften clean geometry.',
    projectScope: 'Styling & Lighting · Curated Objects',
    leadTime: '1–3 weeks delivery',
    image: '/src/assets/images/collection_plaster_niches_1796467930549.jpg',
    imageAlt: 'Curved plaster wall niches with handmade ceramic vessels and travertine lamp',
    palette: [
      { name: 'Chalk Plaster', hex: '#EFECE6', note: 'Hand-sculpted alcove relief' },
      { name: 'Kiln Stoneware', hex: '#6E5A49', note: 'Raw unglazed vessel glaze' },
      { name: 'Porous Travertine', hex: '#D2C5B4', note: 'Turned stone lamp cylinder' },
    ],
  },
];

export const CURATED_FEED_PIECES: CuratedPiece[] = [
  {
    id: 'piece-midnight-armchair',
    name: 'Kensington Velvet Armchair',
    category: 'Living Room',
    aesthetic: 'Smoked Walnut',
    priority: 'Warm Hosting',
    materialSummary: 'Midnight Cotton Velvet · Solid Walnut',
    dimensions: '84 × 88 × 76 cm',
    leadTime: '3–4 weeks',
    price: 1480,
    priceDisplay: '$1,480',
    description:
      'Deep curved shell upholstered in Belgian cotton velvet over turned smoked walnut legs, tailored for reading corners and conversation groupings.',
    architectNote:
      'Pair opposite a low cream linen sectional to ground open-plan living rooms with rich tonal depth.',
    image: '/src/assets/images/product_velvet_armchair_1796467929123.jpg',
    imageAlt: 'Midnight blue velvet armchair with walnut legs on limestone floor',
    swatches: [
      { name: 'Midnight Velvet', hex: '#1B2840', note: 'Stain-resistant Belgian cotton pile' },
      { name: 'Smoked Walnut', hex: '#4E3626', note: 'Hand-oiled solid timber frame' },
      { name: 'Warm Sand Linen', hex: '#D8CEBE', note: 'Optional neutral weave upholstery' },
    ],
  },
  {
    id: 'piece-travertine-lamp',
    name: 'Tivoli Travertine Table Lamp',
    category: 'Decor & Accents',
    aesthetic: 'Sculpted Plaster',
    priority: 'Calm & Restorative',
    materialSummary: 'Honed Roman Travertine · Linen Shade',
    dimensions: '32 × 32 × 54 cm',
    leadTime: '1–2 weeks',
    price: 420,
    priceDisplay: '$420',
    description:
      'Turned solid travertine cylinder base retaining natural stone pores, topped with an oatmeal linen drum shade casting 2700K ambient light.',
    architectNote:
      'Ideal on console shelves or beside beds where soft indirect warmth replaces harsh overhead fixtures.',
    image: '/src/assets/images/collection_plaster_niches_1796467930549.jpg',
    imageAlt: 'Minimalist travertine table lamp beside sculpted plaster niches',
    swatches: [
      { name: 'Honed Travertine', hex: '#D4C7B6', note: 'Unfilled matte stone cylinder' },
      { name: 'Oatmeal Linen', hex: '#E5DDD0', note: 'Soft-diffusing fabric shade' },
      { name: 'Aged Brass', hex: '#8F734D', note: 'Concealed rotary dimmer stem' },
    ],
  },
  {
    id: 'piece-walnut-sofa-salon',
    name: 'Atrium Curved Bouclé Sofa',
    category: 'Living Room',
    aesthetic: 'Smoked Walnut',
    priority: 'Warm Hosting',
    materialSummary: 'Belgian Bouclé · Walnut Plinth',
    dimensions: '245 × 98 × 74 cm',
    leadTime: '5–6 weeks',
    price: 3850,
    priceDisplay: '$3,850',
    description:
      'Gentle radial back profile wrapped in textured ivory wool bouclé with an integrated smoked walnut base trim that anchors wide living bays.',
    architectNote:
      'Works effortlessly in floating floor plans where the curved rear timber apron remains visible from dining zones.',
    image: '/src/assets/images/collection_living_atelier_1796467928482.jpg',
    imageAlt: 'Curved cream bouclé sofa inside walnut-paneled living salon',
    swatches: [
      { name: 'Ivory Wool Bouclé', hex: '#EAE3D7', note: 'High-rub commercial weave' },
      { name: 'Smoked Walnut', hex: '#4B3324', note: 'Steam-bent lower plinth' },
      { name: 'Espresso Travertine', hex: '#63594F', note: 'Recommended companion table' },
    ],
  },
  {
    id: 'piece-atelier-study-desk',
    name: 'Montclair Travertine & Oak Desk',
    category: 'Home Office',
    aesthetic: 'Warm Minimalist',
    priority: 'Focused Work',
    materialSummary: 'Honed Stone Top · White Oak Legs',
    dimensions: '170 × 80 × 75 cm',
    leadTime: '4–5 weeks',
    price: 2390,
    priceDisplay: '$2,390',
    description:
      'Architectural writing and studio table featuring a bullnose honed travertine slab resting on fluted solid oak pillars with concealed cable routing.',
    architectNote:
      'Position perpendicular to tall windows so daylight washes across the stone grain without screen glare.',
    image: '/src/assets/images/collection_executive_study_1796467928402.jpg',
    imageAlt: 'Travertine and oak studio desk with bouclé chair and brass dome lamp',
    swatches: [
      { name: 'Ivory Travertine', hex: '#DFD4C4', note: 'Sealed matte work surface' },
      { name: 'Quarter-Sawn Oak', hex: '#B48A5A', note: 'Concealed cord channel legs' },
      { name: 'Saddle Leather', hex: '#8A5A36', note: 'Inset desk blotter option' },
    ],
  },
  {
    id: 'piece-channeled-bed-suite',
    name: 'Siena Channeled Linen Bed',
    category: 'Bedroom',
    aesthetic: 'Warm Minimalist',
    priority: 'Calm & Restorative',
    materialSummary: 'Belgian Flax Linen · Solid Oak Frame',
    dimensions: '215 × 225 × 142 cm',
    leadTime: '5–6 weeks',
    price: 3200,
    priceDisplay: '$3,200',
    description:
      'Extended architectural headboard panels upholstered in breathable flax linen, engineered to absorb bedroom acoustics while framing bedside pendants.',
    architectNote:
      'Set the headboard wall in warm mineral limewash and drop brushed brass pendants 45 cm above the nightstand.',
    image: '/src/assets/images/collection_master_bedroom_1796467929940.jpg',
    imageAlt: 'Tall channeled oatmeal linen headboard with brass pendant lights',
    swatches: [
      { name: 'Unbleached Flax', hex: '#DDD5C9', note: 'Removable tailored slip panels' },
      { name: 'Mineral Clay Wash', hex: '#C6B7A4', note: 'Recommended wall plaster tone' },
      { name: 'Brushed Brass', hex: '#9D8156', note: 'Conical pendant finish' },
    ],
  },
  {
    id: 'piece-fluted-arch-package',
    name: 'Fluted Plaster Archway Millwork',
    category: 'Decor & Accents',
    aesthetic: 'Sculpted Plaster',
    priority: 'Warm Hosting',
    materialSummary: 'Hand-Troweled Gypsum · 2700K Cove',
    dimensions: 'Custom to Site Elevation',
    leadTime: '4–6 weeks on-site',
    price: 4600,
    priceDisplay: 'From $4,600',
    description:
      'Custom CNC-templated and hand-finished fluted lime plaster arches with concealed perimeter LED grazing for living portals and foyers.',
    architectNote:
      'Transforms flat drywall corridors into soft daylight transitions that diffuse evening warm light across adjacent rooms.',
    image: '/src/assets/images/hero_archinter_living_1796467930527.jpg',
    imageAlt: 'Fluted plaster architectural arches with warm indirect lighting in living room',
    swatches: [
      { name: 'Alabaster Limewash', hex: '#EFEBE3', note: 'Zero-VOC mineral plaster coat' },
      { name: 'Warm Cove 2700K', hex: '#F3C88B', note: 'Dimmable recessed grazing strip' },
      { name: 'Smoked Oak', hex: '#543F30', note: 'Adjacent flooring & shelving' },
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Spatial Discovery & Site Brief',
    timeline: 'Week 1',
    detail:
      'On-site architectural measurements, daylight mapping, and lifestyle interviews to define circulation, storage, and budget clarity.',
  },
  {
    step: '02',
    title: 'Material Palette & 3D Concept',
    timeline: 'Weeks 2–3',
    detail:
      'Physical timber, stone, and textile sample boards paired with scaled elevations and photorealistic lighting studies before any fabrication begins.',
  },
  {
    step: '03',
    title: 'Joinery Fabrication & Turnkey Handover',
    timeline: 'Weeks 4–10',
    detail:
      'Dedicated artisan millwork, plaster finishes, custom furniture installation, and final art and luminaire placement supervised by our lead architect.',
  },
];

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: 'story-1',
    clientName: 'Tariq & Sana Mahmood',
    roleAndLocation: 'Private Residence · 4,200 sq ft Full Interior',
    projectScope: 'Architectural Millwork, Lighting & Custom Seating',
    outcomeMetric: 'Completed in 9 Weeks · 100% Custom Joinery',
    quote:
      'Archinter turned a fragmented open floor plan into rooms that actually feel calm to live in. Every timber panel, plaster arch, and fabric sample they brought to site matched the finished space down to the millimeter.',
  },
  {
    id: 'story-2',
    clientName: 'Dr. Omar Qureshi',
    roleAndLocation: 'Executive Study & Reception · 1,650 sq ft',
    projectScope: 'Acoustic Oak Shelving, Task Lighting & Lounge Suite',
    outcomeMetric: 'Delivered on Fixed Budget · Zero Site Delays',
    quote:
      'Clients notice the warmth of the room the moment they step in. Archinter balanced practical acoustic privacy with natural oak and travertine surfaces that age gracefully.',
  },
];
