export const BRAND = {
  name: 'Ashvas Events',
  legalName: 'Ashvas Creations Pvt. Ltd.',
  teluguTag: 'అశ్వస్ · హైదరాబాద్',
  phoneDisplay: '+91 9063730560',
  phoneRaw: '+919063730560',
  whatsappNumber: '919063730560',
  email: 'info@ashvasevents.com',
  instagramHandle: '@ashvas_cradles_event_decor_hyd',
  instagramUrl: 'https://www.instagram.com/ashvas_cradles_event_decor_hyd/',
  address: 'Railway Stn Road, Near Hanuman Temple, Machabollaram, Hyderabad - 500010, Telangana',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=17.5133794,78.514259',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=17.5133794,78.514259&z=15&output=embed',
  dailyCapNote:
    'To give every family personal attention, Ashvas accepts up to eight events a day across Hyderabad.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MARQUEE_ITEMS = [
  'Fresh Dawn Malli Jasmine & Roses',
  'Handcrafted Silver & Carved Teak Cradles',
  '8ft Apartment Living Rooms to Grand Banquets',
  'Opening Lotus & Pearl-Shell Name Reveals',
  'Indoor-Safe Cold Pyro & Low-Lying Fog',
  'Capped at 8 Setups Per Day for Personal Care',
  'Machabollaram Studio · Serving All of Hyderabad',
] as const;

export type CeremonyId =
  | 'cradle'
  | 'baby-shower'
  | 'engagement'
  | 'birthday'
  | 'name-reveal'
  | 'grand-entry';

export interface ServiceItem {
  id: CeremonyId;
  number: string;
  title: string;
  subtitle: string;
  spaceFit: string;
  lead: string;
  body: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  ctaLabel: string;
  whatsappPrompt: string;
  plannerLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'cradle',
    number: '01',
    title: 'Cradle Ceremonies',
    subtitle: 'Barasala · Namakaran · Uyyala',
    spaceFit: '8ft Home Wall & Banquet Halls',
    lead: 'Handcrafted silver and carved wooden cradles dressed with fresh jasmine and roses.',
    body: 'Whether you are hosting an intimate 8ft living-room barasala or a grand banquet hall celebration, we pair designer silver or teak cradles with fresh floral backdrops, gold jali panels, banana-leaf accents, and sculpted pedestal urns.',
    bullets: [
      'Designer Silver & Carved Teak Cradles (Jhula)',
      'Fresh Malli Jasmine & Multicolor Rose Garlands',
      'Compact 8ft Apartment & Full Banquet Sizing',
    ],
    image: '/images/client/silver-cradle-peacock-stage.jpg',
    imageAlt: 'Carved metallic silver swing cradle beneath a fresh floral arch with golden kalash pillars',
    imagePosition: 'object-center',
    ctaLabel: 'Reserve Cradle Styling',
    whatsappPrompt:
      'Hello Ashvas Events! We are planning a Cradle Ceremony (Barasala / Namakaran) in Hyderabad and would like to inquire about silver/teak cradle styling.',
    plannerLabel: 'Cradle Ceremony (Barasala)',
  },
  {
    id: 'baby-shower',
    number: '02',
    title: 'Baby Showers',
    subtitle: 'Sreemantham & Family Blessings',
    spaceFit: 'Homes & Function Halls',
    lead: 'Traditional motifs and fresh flower walls crafted around the mother-to-be.',
    body: 'From custom maternity floral-silhouette backdrops and gold lattice panels to white-and-blush crescent chandelier stages, every Sreemantham setup is designed for warmth, comfortable seating, and timeless family photographs.',
    bullets: [
      'Custom Floral Maternity Silhouette Walls',
      'Gold Jali Lattice & Hanging Brass Bells',
      'Soft Pastel & Traditional Telugu Palettes',
    ],
    image: '/images/client/baby-shower-sreemantham.jpg',
    imageAlt: 'Sreemantham baby shower floral silhouette stage with gold jali panels and rose garlands',
    imagePosition: 'object-center',
    ctaLabel: 'Curate Sreemantham',
    whatsappPrompt:
      'Hello Ashvas Events! We are planning a Baby Shower (Sreemantham) in Hyderabad and would love to discuss floral stage options.',
    plannerLabel: 'Baby Shower (Sreemantham)',
  },
  {
    id: 'engagement',
    number: '03',
    title: 'Engagement Decorations',
    subtitle: 'Stages · Drapery · Lounge Seating',
    spaceFit: 'Banquet Halls & Terraces',
    lead: 'Layered ivory drapes, warm fairy-light backdrops, and carved teak stage seating.',
    body: 'Thoughtful stage architecture tailored to your venue proportions—layering flowing ivory drapery, warm fairy-light curtains, lush rose-and-greenery arches, crystal chandeliers, and traditional brass accents.',
    bullets: [
      'Bespoke Couple Stage & Carved Seating',
      'Layered Ivory Drapery & Fairy-Light Curtains',
      'Traditional Heritage & Modern Botanical Themes',
    ],
    image: '/images/client/engagement-ivory-teak-stage.jpg',
    imageAlt: 'Engagement stage with ivory drapery, warm fairy lights, floral arches, and carved teak seating',
    imagePosition: 'object-center',
    ctaLabel: 'Inquire for Engagement',
    whatsappPrompt:
      'Hello Ashvas Events! We are planning an Engagement ceremony in Hyderabad and would like to inquire about stage drapery and floral styling.',
    plannerLabel: 'Engagement Stage',
  },
  {
    id: 'birthday',
    number: '04',
    title: 'Birthday & Home Celebrations',
    subtitle: 'First Birthdays · Poojas · Milestones',
    spaceFit: '8ft Living Rooms & Halls',
    lead: 'Rose arches, warm uplighting, and balanced proportions sized thoughtfully to your home.',
    body: 'From compact apartment walls and first birthdays to Saree/Dhoti ceremonies and traditional pooja setups, every celebration feels inviting, uncrowded, and camera-ready from every angle.',
    bullets: [
      'Rose & Greenery Arches with Warm Uplights',
      'Brass Stands, Hanging Lanterns & Custom Frames',
      'Apartment-Friendly 8ft Footprint Engineering',
    ],
    image: '/images/client/cradle-heart-rose-stage.jpg',
    imageAlt: 'Wide fresh multicolor rose framed stage with golden accents, floral stands, and warm uplighting',
    imagePosition: 'object-center',
    ctaLabel: 'Style a Celebration',
    whatsappPrompt:
      'Hello Ashvas Events! We are planning a Birthday / Home Celebration in Hyderabad and would like decor ideas for our space.',
    plannerLabel: 'Birthday / Home Function',
  },
  {
    id: 'name-reveal',
    number: '05',
    title: 'Name Reveal Setups',
    subtitle: 'Opening Pearl-Shell · Lotus · Curtain Drops',
    spaceFit: 'Integrated into Any Stage',
    lead: 'Choreographed opening pearl-shell, blooming lotus reveals, and silk curtain drops.',
    body: 'Built seamlessly into your Barasala or Namakaran stage so the family countdown and baby name unveiling unfold smoothly on cue—framed by floral pedestals, warm spotlights, and baby portrait stands.',
    bullets: [
      'Opening Pearl-Shell & Blooming Lotus Props',
      'Silk & Fresh Jasmine Curtain Drop Reveals',
      'Coordinated Spotlight & Countdown Cues',
    ],
    image: '/images/client/name-reveal-pearl-shell.jpg',
    imageAlt: 'Opening ivory and gold pearl-shell name reveal prop on carved wooden pedestal with floral urns and Ganesha emblem',
    imagePosition: 'object-center',
    ctaLabel: 'Choreograph Your Reveal',
    whatsappPrompt:
      'Hello Ashvas Events! We are interested in an Opening Pearl-Shell or Lotus Name Reveal setup for our baby naming ceremony in Hyderabad.',
    plannerLabel: 'Name Reveal Concept',
  },
  {
    id: 'grand-entry',
    number: '06',
    title: 'Grand Entries & Special Effects',
    subtitle: 'Cold Pyro · Low Fog · Petal & Balloon Drops',
    spaceFit: 'Indoor Banquet Approved',
    lead: 'Venue-safe atmospheric effects timed by our on-site crew for couple and baby entries.',
    body: 'Quiet, heat-free indoor cold pyro spark fountains, low-lying cloud fog across the aisle, and timed rose-petal or confetti balloon blasts—synced cleanly with your entry music without overwhelming guests or indoor smoke sensors.',
    bullets: [
      'Indoor-Approved Smokeless Cold Pyro Fountains',
      'Low-Lying Cloud Fog for Dreamy Aisles',
      'Timed Rose-Petal Showers & Balloon Blasts',
    ],
    image: '/images/client/cradle-backlit-floral-arch.jpg',
    imageAlt: 'LED-backlit pink and white rose floral arch framing an illuminated indoor celebration stage',
    imagePosition: 'object-center',
    ctaLabel: 'Add Entry Effects',
    whatsappPrompt:
      'Hello Ashvas Events! We would like to add indoor-safe Cold Pyro, Low-Lying Fog, or Balloon Blast entry effects for our celebration in Hyderabad.',
    plannerLabel: 'Grand Entry & Effects',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Cradle Ceremonies'
  | 'Baby Showers'
  | 'Engagements'
  | 'Traditional & Reveals';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  image: string;
  aspect: 'landscape' | 'portrait' | 'square';
  featuredSpan?: 'wide' | 'tall' | 'normal';
  description: string;
  highlights: string[];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Cradle Ceremonies',
  'Baby Showers',
  'Engagements',
  'Traditional & Reveals',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'grand-crescent-chandelier',
    title: 'Grand Floral Crescent & Chandelier Stage',
    category: 'Baby Showers',
    location: 'Hyderabad Banquet Hall',
    image: '/images/client/grand-crescent-chandelier-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'wide',
    description:
      'An expansive ivory and blush rose floral crescent framing golden crystal chandeliers, pleated ivory drapery, and plush stage seating.',
    highlights: ['Floral Crescent Arch', 'Suspended Chandelier Halo', 'Ivory & Blush Roses'],
  },
  {
    id: 'cradle-crescent-home',
    title: 'Crescent Moon Hanging Home Cradle',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad Residence',
    image: '/images/client/cradle-crescent-home.jpg',
    aspect: 'portrait',
    featuredSpan: 'tall',
    description:
      'A suspended floral basket cradle nestled inside an illuminated rose-lined crescent moon, styled cleanly against fairy-lit sheer home curtains.',
    highlights: ['Suspended Moon Cradle', '8ft Residence Fit', 'Fairy-Lit Sheer Backdrop'],
  },
  {
    id: 'silver-cradle-peacock',
    title: 'Royal Peacock & Carved Silver Cradle',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad Hall',
    image: '/images/client/silver-cradle-peacock-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Our handcrafted metallic silver jhula cradle centered beneath a fresh floral arch with brass bells, kalash pillars, and a regal peacock backdrop.',
    highlights: ['Carved Silver Cradle', 'Hanging Brass Bells', 'Kalash Pillars'],
  },
  {
    id: 'engagement-ivory-teak',
    title: 'Ivory Fairy-Light & Carved Teak Stage',
    category: 'Engagements',
    location: 'Hyderabad',
    image: '/images/client/engagement-ivory-teak-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Soft ivory drapery layered with warm fairy-light curtains and fresh pastel rose arrangements framing carved teak couple seating.',
    highlights: ['Carved Teak Seating', 'Fairy-Light Curtain', 'Layered Ivory Drapes'],
  },
  {
    id: 'name-reveal-pearl-shell',
    title: 'Opening Pearl-Shell Name Reveal Setup',
    category: 'Traditional & Reveals',
    location: 'Hyderabad',
    image: '/images/client/name-reveal-pearl-shell.jpg',
    aspect: 'square',
    featuredSpan: 'normal',
    description:
      'An ivory-and-gold opening clam shell prop mounted on a carved lattice pedestal alongside floral pedestal urns, Ganesha emblem, and baby portraits.',
    highlights: ['Opening Pearl-Shell Prop', 'Floral Ganesha Emblem', 'Portrait Frames'],
  },
  {
    id: 'cradle-banana-leaf-jali',
    title: 'Banana Leaf & Gold Jali Uyyala Pavilion',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad',
    image: '/images/client/cradle-banana-leaf-gold-jali.jpg',
    aspect: 'landscape',
    featuredSpan: 'wide',
    description:
      'Authentic South Indian banana leaves paired with ornate gold jali arches and fresh jasmine garlands for a traditional Telugu barasala.',
    highlights: ['Fresh Banana Leaves', 'Gold Jali Panels', 'Jasmine Garlands'],
  },
  {
    id: 'baby-shower-sreemantham',
    title: 'Sreemantham Maternity Silhouette Stage',
    category: 'Baby Showers',
    location: 'Hyderabad',
    image: '/images/client/baby-shower-sreemantham.jpg',
    aspect: 'square',
    featuredSpan: 'normal',
    description:
      'A custom floral silhouette backdrop honoring the mother-to-be, flanked by gold grid walls, rose garlands, sculpted urns, and warm stage uplights.',
    highlights: ['Maternity Floral Silhouette', 'Gold Grid Panels', 'Sculpted Pedestals'],
  },
  {
    id: 'cradle-heart-rose-stage',
    title: 'Multicolor Rose Frame & Golden Cradle',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad Banquet Hall',
    image: '/images/client/cradle-heart-rose-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'A wide celebration stage bordered in lush fresh roses, featuring a carved golden cradle under a floral arch, gold wireframe stands, and stage uplighting.',
    highlights: ['Golden Carved Cradle', 'Full Rose Perimeter', 'Gold Wire Stands'],
  },
  {
    id: 'warm-fairy-light-engagement',
    title: 'Warm Fairy-Light Engagement Stage',
    category: 'Engagements',
    location: 'Hyderabad',
    image: '/images/client/warm-fairy-light-engagement-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Glowing warm fairy lights cascading behind soft drapes and lush floral clusters—balanced for crisp evening couple portraits.',
    highlights: ['Warm Glow Curtains', 'Pastel Rose Clusters', 'Evening Portrait Lighting'],
  },
  {
    id: 'cradle-backlit-floral-arch',
    title: 'Backlit Rose Arch Naming Stage',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad Hall',
    image: '/images/client/cradle-backlit-floral-arch.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'An LED-backlit pink and white rose arch framing a carved traditional wooden cradle draped in fresh roses and rose petals.',
    highlights: ['Backlit Rose Arch', 'Carved Wooden Jhula', 'Custom Gold Nameplate'],
  },
  {
    id: 'traditional-muggu-stage',
    title: 'Heritage Telugu Muggu & Floral Stage',
    category: 'Traditional & Reveals',
    location: 'Hyderabad',
    image: '/images/client/traditional-muggu-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Traditional Telugu muggu artistry integrated with fresh marigold and jasmine floral work for warm cultural family ceremonies.',
    highlights: ['Telugu Muggu Motifs', 'Fresh Marigold & Jasmine', 'Heritage Styling'],
  },
  {
    id: 'cradle-gold-jali',
    title: 'Traditional Gold Jali Cradle Stage',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad',
    image: '/images/client/cradle-gold-jali.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Classic gold lattice panels paired with dense floral borders and a traditional swing cradle proportioned for family blessings.',
    highlights: ['Gold Jali Backdrop', 'Fresh Rose Borders', 'Traditional Uyyala'],
  },
  {
    id: 'engagement-floral-arch-lounge',
    title: 'Greenery & Rose Arch Engagement Lounge',
    category: 'Engagements',
    location: 'Hyderabad',
    image: '/images/client/engagement-floral-arch-lounge.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Organic greenery and blush rose arches framing intimate lounge seating and brass accents for contemporary family gatherings.',
    highlights: ['Botanical Rose Arch', 'Lounge Seating', 'Brass Accents'],
  },
  {
    id: 'cradle-floral-wall',
    title: 'Blush & Ivory Floral Wall Uyyala',
    category: 'Cradle Ceremonies',
    location: 'Hyderabad',
    image: '/images/client/cradle-floral-wall.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'A dense wall of blush pink and ivory roses flanked by sheer white curtains, hanging birdcage accents, and a carved cradle.',
    highlights: ['Full Rose Wall', 'Hanging Birdcage Accents', 'Sheer Ivory Curtains'],
  },
  {
    id: 'baby-krishna-jasmine-stage',
    title: 'Baby Krishna & Cascading Jasmine Stage',
    category: 'Traditional & Reveals',
    location: 'Hyderabad',
    image: '/images/client/baby-krishna-jasmine-stage.jpg',
    aspect: 'landscape',
    featuredSpan: 'normal',
    description:
      'Devotional Baby Krishna backdrop framed with cascading white malli jasmine strands and warm floral accents for auspicious home rituals.',
    highlights: ['Cascading Malli Jasmine', 'Devotional Backdrop', 'Pooja & Ritual Fit'],
  },
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Share date & venue via Lotus Planner or WhatsApp',
    description:
      'Tell us your ceremony date, whether it is an 8ft home living room or a banquet hall, and any setups from our portfolio you love.',
  },
  {
    step: '02',
    title: 'Curate your cradle, florals & transparent options',
    description:
      'We recommend fresh flower palettes, silver or carved teak cradles, and reveal/entry touches tailored cleanly to your exact space.',
  },
  {
    step: '03',
    title: 'On-time setup well before your muhurtham',
    description:
      'Our Machabollaram crew handles dawn floral delivery, framing, lighting, and venue-safe entry effects smoothly before guests arrive.',
  },
] as const;

export const HYDERABAD_LOCALITIES = [
  'Machabollaram',
  'Alwal',
  'Kompally',
  'Secunderabad',
  'Sainikpuri',
  'Bowenpally',
  'Begumpet',
  'Banjara Hills',
  'Jubilee Hills',
  'Gachibowli',
  'Kondapur',
  'Madhapur',
  'Miyapur',
  'Kukatpally',
  'ECIL & Yapral',
] as const;

export const FAQS = [
  {
    question: 'Can you style a complete Barasala or Baby Shower inside an 8ft apartment living room?',
    answer:
      'Yes—compact 8ft living-room setups are one of our specialties. We scale the frame width, cradle footprint, urn placement, and lighting so your living room still has comfortable seating and clear walking space for elders and photographers.',
  },
  {
    question: 'Do you use real fresh flowers or artificial florals?',
    answer:
      'Our signature stages are crafted with fresh dawn-sourced malli jasmine, roses, and traditional banana-leaf foliage. For select budget-friendly or multi-day home setups where families request silk accents, we clearly note the floral mix beforehand.',
  },
  {
    question: 'Are Cold Pyro fountains and Low-Lying Fog safe around babies and indoor banquet halls?',
    answer:
      'Yes. We use indoor-approved, low-smoke, cool-spark cold pyro units and dry-ice/water-based low fog operated strictly by our trained on-site crew—positioned at safe aisle clearances away from cradles, drapes, and guests.',
  },
  {
    question: 'How early before the muhurtham does the Ashvas crew arrive to set up?',
    answer:
      'Home 8ft setups typically take 2 to 3 hours, while full banquet stages take 4 to 6 hours. We coordinate venue access with your family or hall manager so the entire stage is spotless and lit well ahead of your muhurtham.',
  },
  {
    question: 'How far in advance should we book silver cradles or peak auspicious dates?',
    answer:
      'Because we cap bookings at up to eight events a day across Hyderabad to protect quality, reserving 2 to 4 weeks ahead is ideal for popular muhurtham weekends—especially for our handcrafted silver cradles and opening-shell/lotus reveal props.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'Every celebration differs by wall width (8ft residence vs. 20ft+ banquet stage), fresh floral density, cradle choice (silver vs. carved teak), and add-ons like name reveals or entry effects. Use our 6-step Opening Lotus Planner above to send your exact requirements for a transparent custom quote on WhatsApp.',
  },
] as const;

// Opening Lotus Planner Options
export const PLANNER_CEREMONIES: { id: CeremonyId; label: string; sub: string }[] = [
  { id: 'cradle', label: 'Cradle Ceremony', sub: 'Barasala · Namakaran · Uyyala' },
  { id: 'baby-shower', label: 'Baby Shower', sub: 'Sreemantham & Blessings' },
  { id: 'engagement', label: 'Engagement Stage', sub: 'Drapery · Florals · Seating' },
  { id: 'birthday', label: 'Birthday / Home Event', sub: '1st Birthday · Saree · Pooja' },
  { id: 'name-reveal', label: 'Name Reveal Setup', sub: 'Opening Lotus · Pearl-Shell' },
  { id: 'grand-entry', label: 'Grand Entry & Effects', sub: 'Cold Pyro · Low Fog · Petals' },
];

export const PLANNER_SPACES = [
  {
    id: 'home-8ft',
    label: 'Apartment / 8ft Living Room',
    note: 'Compact frame · Setup ~2–3 hrs before muhurtham · Zero floor damage',
  },
  {
    id: 'home-large',
    label: 'Independent Home / Terrace',
    note: '10–14ft tailored stage · Flexible floral arch & warm uplighting',
  },
  {
    id: 'banquet',
    label: 'Banquet / Function Hall',
    note: 'Full-width grand stage · Setup ~4–6 hrs prior · Ideal for chandeliers & cold pyro',
  },
  {
    id: 'unsure',
    label: 'Still Finalizing Venue',
    note: 'We will share both 8ft home & banquet concepts so you can compare',
  },
] as const;

export const PLANNER_ADDONS = [
  'Handcrafted Silver Cradle',
  'Carved Teak Cradle',
  'Opening Lotus / Pearl-Shell Reveal',
  'Fresh Malli Jasmine & Rose Wall',
  'Gold Jali & Banana Leaf Accents',
  'Indoor Cold Pyro & Low Fog',
  'Fairy-Light & Ivory Drapery',
  'Balloon Blast / Petal Shower',
] as const;
