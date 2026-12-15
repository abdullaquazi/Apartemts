export interface InteriorPhoto {
  src: string;
  label: string;
}

export interface ResidenceConfig {
  id: string;
  type: string;
  area: string;
  tagline: string;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  whatsappMessage: string;
  youtubeId?: string;
  photos: InteriorPhoto[];
}

export interface ArchitectureStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: 'Exterior' | 'Amenities';
  caption: string;
}

export const PROPERTY = {
  brandName: 'SOLSTICE',
  fullName: 'Solstice Residences',
  subtitle: 'HARBORVIEW ROAD · MANGALORE',
  developer: 'Solstice Harbor Developments LLP',
  address: 'Harborview Road, Mangalore - 575001, Karnataka',
  city: 'Mangalore, Karnataka, India',
  phoneDisplay: '+91 99999999----',
  phoneHref: 'tel:+9199999999----',
  whatsappUrl: 'https://wa.me/9199999999----',
  email: 'hello@solsticeresidences-example.com',
  mapsUrl: 'https://maps.google.com/?q=Harborview+Road+Mangalore+Karnataka+575001',
  hero: {
    image: '/assets/exterior-drone.jpg',
    headline: 'Where Better Living Takes Shape.',
    subcopy:
      'Discover Solstice Residences, a contemporary residential address on Harborview Road, Mangalore.',
  },
  introduction: {
    eyebrow: '01 · Project Introduction',
    title: 'Coastal Architecture Grounded in Proportion',
    elevationSvg: '/assets/building-elevation.svg',
    paragraphs: [
      'Conceived by Solstice Harbor Developments LLP, Solstice Residences brings quiet architectural discipline to Harborview Road in Mangalore. Fourteen residential floors rise above a landscaped stone podium, oriented to capture natural cross-ventilation and coastal light.',
      'Offering thoughtfully proportioned 2, 3 & 4 BHK residences, the building pairs warm limestone cladding and recessed glazed balconies with dedicated rooftop and podium lifestyle spaces.',
    ],
    facts: [
      { label: 'Developer', value: 'Solstice Harbor Developments LLP' },
      { label: 'Location', value: 'Harborview Road, Mangalore' },
      { label: 'Configurations', value: '2, 3 & 4 BHK Residences' },
    ],
  },
  architectureStages: [
    {
      number: '01',
      title: 'Rooftop Swimming Pool',
      subtitle: 'Skyline Horizon Deck',
      description:
        'A temperature-balanced infinity pool crowning the tower, framed by honed travertine decking, shaded cabanas, and uninterrupted views toward the harbor.',
      image: '/assets/amenity-pool.jpg',
    },
    {
      number: '02',
      title: 'Separate Gym Facilities',
      subtitle: 'Private Wellness Studio',
      description:
        'Floor-to-ceiling glazing brings natural coastal daylight into a dedicated strength and cardio studio finished in matte charcoal and warm oak.',
      image: '/assets/amenity-gym.jpg',
    },
    {
      number: '03',
      title: 'Indoor Gaming Room',
      subtitle: 'Evening Recreation Lounge',
      description:
        'An acoustically tuned indoor lounge featuring a bespoke billiard table, table-tennis zone, and warm bronze lighting for unhurried evenings.',
      image: '/assets/amenity-gaming.jpg',
    },
    {
      number: '04',
      title: 'Community Party Hall',
      subtitle: 'Private Banquet & Gatherings',
      description:
        'A double-height travertine and timber gathering hall opening onto a landscaped terrace, tailored for milestone celebrations and resident events.',
      image: '/assets/amenity-party-hall.jpg',
    },
  ] satisfies ArchitectureStage[],
  residences: [
    {
      id: '2bhk',
      type: '2 BHK Apartment',
      area: '1,320 sq ft',
      tagline: 'Balanced Two-Bedroom Coastal Home',
      description:
        'Designed for effortless daily living, the 2 BHK residence pairs an open living-dining expanse with a wide covered balcony, two serene bedrooms, and honed stone finishes throughout.',
      specs: [
        { label: 'Area', value: '1,320 sq ft' },
        { label: 'Bedrooms', value: '2 Bedrooms' },
        { label: 'Living & Baths', value: 'Open Living + 2 Baths' },
        { label: 'Balcony', value: 'Wide Coastal Deck' },
      ],
      whatsappMessage:
        'Hello, I would like to enquire about the 2 BHK Apartment (1,320 sq ft) at Solstice Residences, Harborview Road, Mangalore.',
      photos: [
        { src: '/assets/interiors/living-room.jpg', label: 'Living Room' },
        { src: '/assets/interiors/kitchen-dining.jpg', label: 'Kitchen & Dining' },
        { src: '/assets/interiors/master-bedroom.jpg', label: 'Bedroom 1 (Master)' },
        { src: '/assets/interiors/bedroom-2.jpg', label: 'Bedroom 2' },
        { src: '/assets/exterior-drone.jpg', label: 'Coastal Orientation' },
        { src: '/assets/interiors/bathroom.jpg', label: 'Master Bath' },
        { src: '/assets/interiors/foyer-study.jpg', label: 'Entrance Foyer' },
        { src: '/assets/amenity-pool.jpg', label: 'Rooftop Horizon Deck' },
      ],
    },
    {
      id: '3bhk',
      type: '3 BHK Apartment',
      area: '1,875 sq ft',
      tagline: 'Expansive Family Residence with Dual Aspect Light',
      description:
        'Generous room proportions define the 3 BHK layout, featuring a corner living pavilion, dedicated dining bay, three private bedrooms, and seamless indoor-outdoor flow onto a sunset terrace.',
      specs: [
        { label: 'Area', value: '1,875 sq ft' },
        { label: 'Bedrooms', value: '3 Bedrooms' },
        { label: 'Living & Baths', value: 'Corner Living + 3 Baths' },
        { label: 'Balcony', value: 'Wrap-Around Sit-Out' },
      ],
      whatsappMessage:
        'Hello, I would like to enquire about the 3 BHK Apartment (1,875 sq ft) at Solstice Residences, Harborview Road, Mangalore.',
      photos: [
        { src: '/assets/interiors/kitchen-dining.jpg', label: 'Dining & Kitchen' },
        { src: '/assets/interiors/living-room.jpg', label: 'Corner Living Room' },
        { src: '/assets/interiors/foyer-study.jpg', label: 'Foyer & Study Nook' },
        { src: '/assets/interiors/master-bedroom.jpg', label: 'Master Suite' },
        { src: '/assets/interiors/bedroom-2.jpg', label: 'Bedroom 2' },
        { src: '/assets/interiors/bathroom.jpg', label: 'Travertine Bath' },
        { src: '/assets/amenity-pool.jpg', label: 'Rooftop Pool Access' },
        { src: '/assets/exterior-night.jpg', label: 'Evening Facade' },
        { src: '/assets/exterior-drone.jpg', label: 'Harborview Orientation' },
      ],
    },
    {
      id: '4bhk',
      type: '4 BHK Apartment',
      area: '3,270 sq ft',
      tagline: 'Full-Floor Signature Sky Residence',
      description:
        'Our flagship 3,270 sq ft residence commands panoramic views across Mangalore. A private arrival foyer opens to expansive formal living, four en-suite bedrooms, a bespoke study, and direct access to signature building amenities.',
      specs: [
        { label: 'Area', value: '3,270 sq ft' },
        { label: 'Bedrooms', value: '4 En-Suite Bedrooms' },
        { label: 'Living & Baths', value: 'Formal Living + 4.5 Baths' },
        { label: 'Balcony', value: 'Panoramic Sky Terrace' },
      ],
      whatsappMessage:
        'Hello, I would like to enquire about the 4 BHK Apartment (3,270 sq ft) at Solstice Residences, Harborview Road, Mangalore.',
      photos: [
        { src: '/assets/interiors/living-room.jpg', label: 'Grand Living Pavilion' },
        { src: '/assets/interiors/kitchen-dining.jpg', label: 'Chef Kitchen & Dining' },
        { src: '/assets/interiors/foyer-study.jpg', label: 'Private Arrival Foyer' },
        { src: '/assets/interiors/master-bedroom.jpg', label: 'Primary Suite' },
        { src: '/assets/interiors/bedroom-2.jpg', label: 'Guest Suite 2' },
        { src: '/assets/interiors/bathroom.jpg', label: 'Spa Master Bath' },
        { src: '/assets/amenity-pool.jpg', label: 'Rooftop Pool Access' },
        { src: '/assets/amenity-gym.jpg', label: 'Private Fitness Studio' },
        { src: '/assets/amenity-gaming.jpg', label: 'Indoor Gaming Lounge' },
        { src: '/assets/amenity-party-hall.jpg', label: 'Community Party Hall' },
        { src: '/assets/exterior-drone.jpg', label: 'Aerial Tower View' },
        { src: '/assets/exterior-night.jpg', label: 'Evening Facade' },
      ],
    },
  ] satisfies ResidenceConfig[],
  gallery: [
    {
      id: 'ext-day',
      src: '/assets/exterior-drone.jpg',
      title: 'Aerial Coastal Perspective',
      category: 'Exterior',
      caption: 'Golden-hour aerial view over Harborview Road, Mangalore.',
    },
    {
      id: 'ext-night',
      src: '/assets/exterior-night.jpg',
      title: 'Evening Illumination',
      category: 'Exterior',
      caption: 'Architectural facade lighting and landscaped podium at twilight.',
    },
    {
      id: 'ext-facade',
      src: '/assets/exterior-facade.jpg',
      title: 'Upper Crown & Glazing',
      category: 'Exterior',
      caption: 'Contemporary steel, stone, and corner glazing detail.',
    },
    {
      id: 'amen-pool',
      src: '/assets/amenity-pool.jpg',
      title: 'Rooftop Infinity Pool',
      category: 'Amenities',
      caption: 'Travertine sun deck overlooking the coastal skyline.',
    },
    {
      id: 'amen-gym',
      src: '/assets/amenity-gym.jpg',
      title: 'Private Fitness Studio',
      category: 'Amenities',
      caption: 'Daylit strength and conditioning studio with oak flooring.',
    },
    {
      id: 'amen-gaming',
      src: '/assets/amenity-gaming.jpg',
      title: 'Indoor Gaming Lounge',
      category: 'Amenities',
      caption: 'Billiard and recreation lounge with acoustic timber paneling.',
    },
    {
      id: 'amen-party',
      src: '/assets/amenity-party-hall.jpg',
      title: 'Community Party Hall',
      category: 'Amenities',
      caption: 'Double-height private banquet and resident gathering space.',
    },
  ] satisfies GalleryItem[],
  projectMetrics: [
    { target: 1320, suffix: ' sq ft', label: '2 BHK Residence' },
    { target: 1875, suffix: ' sq ft', label: '3 BHK Residence' },
    { target: 3270, suffix: ' sq ft', label: '4 BHK Residence' },
    { target: 3, suffix: ' Types', label: 'Curated Floor Plans' },
  ],
  buildingAmenities: [
    'Rooftop Infinity Swimming Pool',
    'Separate Men & Women Gym Facilities',
    'Indoor Gaming & Billiards Room',
    'Community Party & Banquet Hall',
    '24/7 Concierge & Access-Controlled Lobby',
    'Covered Multi-Level Basement Parking',
    '100% Acoustic DG Power Backup',
    'Rainwater Harvesting & Solar Lighting',
  ],
};
