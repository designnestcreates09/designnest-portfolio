export interface DisciplineItem {
  id: string;
  label: string;
  summary: string;
}

export interface AdvantageEntry {
  id: string;
  index: string;
  title: string;
  category: 'Craft & Quality' | 'Client Experience' | 'Delivery';
  description: string;
}

export interface PackageOffering {
  number: string;
  tier: string;
  price: string;
  unit: string;
  popular?: boolean;
  summary: string;
  deliverables: string[];
  bestFor: string;
  ctaLabel: string;
  subjectPreset: string;
}

export interface WebsiteMakingPackage {
  number: string;
  layers: string;
  price: string;
  unit: string;
  popular?: boolean;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  subjectPreset: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  designation: string;
  organization: string;
}

export const studioProfile = {
  brandName: 'DesignNest',
  studioLabel: 'Creative Design Studio',
  portfolioEdition: 'Creative Portfolio 2026',
  location: 'Based in India · Serving Worldwide',
  languages: 'English · हिन्दी · मराठी',
  languagesShort: 'English, Hindi & Marathi',
  email: 'desi.gennestcreates09@gmail.com',
  phone: '9356719861',
  instagramHandle: '@desi.gnnestcreates',
  instagramUrl: 'https://www.instagram.com/desi.gnnestcreates/',
  heroHeadline: ['TRANSFORMING', 'IDEAS INTO', 'IDENTITIES.'] as const,
  heroSubheadline:
    'Social Media Design · Branding · Presentations · Website Development',
  heroIntro:
    'DesignNest is a multidisciplinary creative studio dedicated to helping emerging startups, retail boutiques, cafes, and creators build memorable visual presences and custom websites.',
  aboutHeading: 'EMPOWERING GROWTH WITH HIGH-CALIBER DESIGN.',
  aboutIntro:
    'DesignNest is a multidisciplinary creative studio dedicated to helping emerging startups, retail boutiques, cafes, and creators build memorable, trustworthy visual presences.',
  aboutStoryTitle: 'Crafting Unique Stories',
  aboutStoryBody:
    'Every brand receives custom typography, purposeful palette balancing, and tailored visual assets.',
  aboutPillars: [
    'Agency-grade aesthetic at accessible rates',
    'Goal-driven designs built for customer conversion',
    'Seamless regional support: English, Hindi, and Marathi',
  ],
  tagline: 'TRANSFORMING IDEAS INTO ICONIC VISUAL IDENTITIES.',
} as const;

export const disciplines: DisciplineItem[] = [
  {
    id: 'social-media',
    label: 'SOCIAL MEDIA',
    summary:
      'Viral Instagram carousels, festival banners, product promos, and interactive story sequences engineered for engagement.',
  },
  {
    id: 'branding',
    label: 'BRANDING',
    summary:
      'Distinctive brand logos, curated color systems, visiting cards, letterheads, and cohesive brand guidelines.',
  },
  {
    id: 'presentations',
    label: 'PRESENTATIONS',
    summary:
      'Investor pitch decks, educational academy presentations, and high-impact sales portfolios built for clarity.',
  },
  {
    id: 'website-development',
    label: 'WEB DEVELOPMENT',
    summary:
      'Responsive, layer-structured websites engineered for brands, cafes, portfolios, and growing businesses.',
  },
  {
    id: 'digital-products',
    label: 'DIGITAL ASSETS',
    summary:
      'Editable Canva templates, 30-day social media bundles, digital daily planners, and business promo kits.',
  },
  {
    id: 'identity',
    label: 'VISUAL SYSTEMS',
    summary:
      'Consistent, recognizable palettes and editorial guidelines that scale seamlessly from stories to print and web.',
  },
  {
    id: 'iconic-identities',
    label: 'ICONIC IDENTITIES',
    summary:
      'Agency-grade visual storytelling crafted for emerging startups, boutiques, cafes, and ambitious creators.',
  },
];

export const advantageEntries: AdvantageEntry[] = [
  {
    id: 'adv-1',
    index: '01',
    title: 'Modern & Clean Aesthetics',
    category: 'Craft & Quality',
    description:
      'Contemporary layouts aligned with 2026 digital trends, balancing bold visual hierarchy with clean negative space.',
  },
  {
    id: 'adv-2',
    index: '02',
    title: 'Transparent & Fair Pricing',
    category: 'Client Experience',
    description:
      'Exceptional studio quality starting at beginner-friendly introductory rates with clear scope upfront.',
  },
  {
    id: 'adv-3',
    index: '03',
    title: 'Tailored Brand Solutions',
    category: 'Craft & Quality',
    description:
      'Custom graphics, typography, and palettes made specifically for your target audience rather than generic templates.',
  },
  {
    id: 'adv-4',
    index: '04',
    title: 'English, Hindi & Marathi Support',
    category: 'Client Experience',
    description:
      'Effortless communication and multilingual creative execution in your preferred language.',
  },
  {
    id: 'adv-5',
    index: '05',
    title: 'Reliable Delivery & Turnaround',
    category: 'Delivery',
    description:
      'Disciplined milestones, responsive updates, and structured delivery from 48-hour promos to full brand kits.',
  },
  {
    id: 'adv-6',
    index: '06',
    title: 'Agreed Iteration Cycles',
    category: 'Delivery',
    description:
      'Refining every visual detail through structured, transparent revision rounds tailored to each package.',
  },
];

export const packages: PackageOffering[] = [
  {
    number: '01',
    tier: 'STARTER',
    price: '₹499',
    unit: '/project',
    summary: 'Essential visuals for single promos and announcements.',
    deliverables: [
      '2 High-Res Social Media Posts',
      '1 Story Matching Creative',
      '1 Round of Revisions',
      '48 Hours Turnaround',
    ],
    bestFor: 'Quick announcements',
    ctaLabel: 'Select Starter Package',
    subjectPreset: 'Starter Package Inquiry (₹499)',
  },
  {
    number: '02',
    tier: 'PROFESSIONAL',
    price: '₹999',
    unit: '/package',
    popular: true,
    summary: 'Complete monthly creative starter for small brands.',
    deliverables: [
      '5 Creative Posts & Carousel Slides',
      '3 Story Promotional Banners',
      '2 Rounds of Focused Revisions',
      'Custom Font & Color Palette',
    ],
    bestFor: 'Cafes & Fashion Boutiques',
    ctaLabel: 'Select Professional Package',
    subjectPreset: 'Professional Package Inquiry (₹999)',
  },
  {
    number: '03',
    tier: 'PREMIUM',
    price: '₹1,999',
    unit: '/package',
    summary: 'Extensive branding or multi-slide presentation kit.',
    deliverables: [
      'Full Identity (Logo + Business Card) OR',
      '8-Slide Deck or 10-Post Bundle',
      '3 Rounds of Refinement Revisions',
      'Editable Source File Access',
    ],
    bestFor: 'Full Launches & Academies',
    ctaLabel: 'Select Premium Package',
    subjectPreset: 'Premium Package Inquiry (₹1,999)',
  },
];

export const websitePackages: WebsiteMakingPackage[] = [
  {
    number: '01',
    layers: 'Layers 1–2',
    price: '₹5,000',
    unit: '/website',
    summary: 'Focused 1 to 2 layer landing page or single-purpose digital showcase.',
    highlights: [
      '1–2 Structured Sections / Layers',
      'Responsive Mobile & Desktop Layout',
      'Clean Typography & Brand Styling',
      'Direct Enquiry / Contact Link',
    ],
    ctaLabel: 'Select 1–2 Layers',
    subjectPreset: 'Website Making — Layers 1–2 (₹5,000)',
  },
  {
    number: '02',
    layers: 'Layers 3–6',
    price: '₹10,000',
    unit: '/website',
    popular: true,
    summary: 'Multi-section brand or portfolio website tailored for growing businesses.',
    highlights: [
      '3–6 Structured Sections / Layers',
      'Interactive Showcase & Smooth Motion',
      'Responsive Across Mobile, Tablet & Desktop',
      'Contact Form & Social Channel Integration',
    ],
    ctaLabel: 'Select 3–6 Layers',
    subjectPreset: 'Website Making — Layers 3–6 (₹10,000)',
  },
  {
    number: '03',
    layers: 'Layers 7–11',
    price: '₹16,000',
    unit: '/website',
    summary: 'Comprehensive full-scale website architecture with rich multi-section storytelling.',
    highlights: [
      '7–11 Structured Sections / Layers',
      'Detailed Case Studies & Service Architecture',
      'Custom Visual Layouts & Interactive Modals',
      'Complete Multi-Device Polish & SEO Basics',
    ],
    ctaLabel: 'Select 7–11 Layers',
    subjectPreset: 'Website Making — Layers 7–11 (₹16,000)',
  },
];

/**
 * Add verified client testimonials here when supplied.
 * Keep empty until real client feedback is available—never fabricate reviews.
 */
export const testimonials: Testimonial[] = [];
