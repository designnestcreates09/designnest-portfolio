export type SkillIconKey =
  | 'hash'
  | 'fingerprint'
  | 'presentation'
  | 'layers'
  | 'sparkles'
  | 'palette'
  | 'calendar'
  | 'briefcase'
  | 'layout'
  | 'code'
  | 'globe';

export interface CapabilityItem {
  name: string;
  description: string;
  icon: SkillIconKey;
}

export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: CapabilityItem[];
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'social-media-design',
    index: '01',
    title: 'SOCIAL MEDIA DESIGN',
    subtitle: 'Scroll-stopping digital visuals crafted to turn attention into customer action.',
    items: [
      {
        name: 'Instagram Carousels',
        description: 'Structured multi-slide storytelling designed for high saves and swipe-throughs.',
        icon: 'hash',
      },
      {
        name: 'Festival & Seasonal Banners',
        description: 'Culturally resonant campaign graphics across English, Hindi, and Marathi audiences.',
        icon: 'sparkles',
      },
      {
        name: 'Product Promos & Offers',
        description: 'High-contrast promotional layouts highlighting offers, launches, and calls to action.',
        icon: 'layout',
      },
      {
        name: 'Interactive Story Sequences',
        description: 'Sticker-ready mobile story flows optimized for polls, orders, and direct DMs.',
        icon: 'hash',
      },
    ],
  },
  {
    id: 'branding-identity',
    index: '02',
    title: 'BRANDING & IDENTITY',
    subtitle: 'Memorable, trustworthy visual systems tailored for startups, boutiques, and cafes.',
    items: [
      {
        name: 'Distinctive Brand Logos',
        description: 'Custom typographic and geometric marks built for immediate recognition.',
        icon: 'fingerprint',
      },
      {
        name: 'Purposeful Color Systems',
        description: 'Balanced brand palettes calibrated for digital contrast and print consistency.',
        icon: 'palette',
      },
      {
        name: 'Visiting Cards & Letterheads',
        description: 'Executive print and digital stationery suites for cohesive client touchpoints.',
        icon: 'briefcase',
      },
      {
        name: 'Brand Guidelines',
        description: 'Clear usage rules covering typography, spacing, and visual asset application.',
        icon: 'layers',
      },
    ],
  },
  {
    id: 'presentation-decks',
    index: '03',
    title: 'PRESENTATION DECKS',
    subtitle: 'High-impact slide systems that communicate complex ideas with executive clarity.',
    items: [
      {
        name: 'Investor Pitch Decks',
        description: 'Compelling narrative decks structured for clarity, confidence, and visual polish.',
        icon: 'presentation',
      },
      {
        name: 'Educational Academy Decks',
        description: 'Structured course prospectuses, admission highlights, and curriculum overviews.',
        icon: 'presentation',
      },
      {
        name: 'Sales & Studio Portfolios',
        description: 'Persuasive credential decks built to showcase offerings and case studies.',
        icon: 'layout',
      },
    ],
  },
  {
    id: 'digital-products',
    index: '04',
    title: 'DIGITAL PRODUCTS',
    subtitle: 'Ready-to-use, editable asset suites built for creators and growing businesses.',
    items: [
      {
        name: 'Canva Templates',
        description: '100% customizable Instagram feeds, carousels, and stories built for non-designers.',
        icon: 'sparkles',
      },
      {
        name: 'Social Media Bundles',
        description: '30-day curated visual packs with consistent fonts, icons, quotes, and layouts.',
        icon: 'layers',
      },
      {
        name: 'Digital Planners',
        description: 'Productivity trackers, habit journals, and content calendars for iPad & tablets.',
        icon: 'calendar',
      },
      {
        name: 'Business Promo Kits',
        description: 'Digital price lists, invoice sheets, WhatsApp catalog cards, and voucher kits.',
        icon: 'briefcase',
      },
    ],
  },
  {
    id: 'website-development',
    index: '05',
    title: 'WEBSITE DEVELOPMENT',
    subtitle: 'Custom responsive websites engineered around layered architecture from landing pages to full brand hubs.',
    items: [
      {
        name: 'Layered Website Builds (1–11 Layers)',
        description: 'Flexible multi-section web architecture scaled from concise 1–2 layer pages to full 11-layer sites.',
        icon: 'globe',
      },
      {
        name: 'Responsive Multi-Device UI',
        description: 'Pixel-accurate adaptation across mobile phones, tablets, laptops, and wide displays.',
        icon: 'layout',
      },
      {
        name: 'Interactive Case Studies & Forms',
        description: 'Smooth modals, category filtering, and validated enquiry forms wired to real backends.',
        icon: 'code',
      },
      {
        name: 'Custom Extra Features',
        description: 'Extendable modules such as custom animations, integrations, and CMS workflows scoped on request.',
        icon: 'sparkles',
      },
    ],
  },
];
