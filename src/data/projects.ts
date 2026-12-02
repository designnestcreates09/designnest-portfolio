export type ProjectFilterCategory =
  | 'All'
  | 'Social Media Design'
  | 'Branding & Identity'
  | 'Presentation Decks'
  | 'Digital Products';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  filterTags: ProjectFilterCategory[];
  shortDescription: string;
  deliverables: string[];
  year: string;
  artworkType: 'coffee' | 'style-avenue' | 'academy' | 'digital-products';
  imageSrc: string;
  imageAlt: string;
  overview: string;
  creativeDirection: string;
  keyHighlights: string[];
  outcomeNote: string;
}

export const projectFilterCategories: ProjectFilterCategory[] = [
  'All',
  'Social Media Design',
  'Branding & Identity',
  'Presentation Decks',
  'Digital Products',
];

export const projects: ProjectItem[] = [
  {
    id: 'the-coffee-corner',
    index: '01',
    title: 'The Coffee Corner — Promotion Concept',
    category: 'Case Study · Social Media Campaign',
    filterTags: ['Social Media Design'],
    shortDescription:
      'High-contrast weekend promotion cards and interactive story sequences crafted for an artisanal neighborhood cafe.',
    deliverables: [
      'High-Contrast Promo Grid',
      'Interactive Story Sequence',
      'Swiggy & Zomato Order Callouts',
      'Brand Palette Cohesion',
    ],
    year: '2026',
    artworkType: 'coffee',
    imageSrc: '/src/assets/images/case_coffee_corner_1796190573082.jpg',
    imageAlt:
      'Artisanal iced cold brew coffee served on dark slate stone with warm copper rim lighting for The Coffee Corner campaign',
    overview:
      'A social media promotion campaign concept built around artisanal cold brews and weekend foot-traffic offers ("BUY 1 GET 1 FREE · Valid This Sat–Sun"), paired with mobile-first story sequences driving online delivery.',
    creativeDirection:
      'Paired rich espresso charcoal tones with crisp high-contrast typography and clear action hierarchy ("Start Your Day With Rich Aroma" -> "Swipe Up To Order") so promos stop scrolls immediately.',
    keyHighlights: [
      'High-Contrast Promo Grid: Scroll-stopping typography engineered for 3x tap-throughs.',
      'Interactive Story Sequence: Sticker-ready layouts optimized for food orders and polls.',
      'Brand Cohesion: Consistent palette creating immediate neighborhood recognition.',
    ],
    outcomeNote:
      'Featured concept case study from DesignNest Creative Portfolio 2026 — customizable for cafes, cloud kitchens, and F&B launches.',
  },
  {
    id: 'style-avenue-boutique',
    index: '02',
    title: 'Style Avenue — Luxury Fashion Boutique',
    category: 'Case Study · Brand Identity System',
    filterTags: ['Branding & Identity'],
    shortDescription:
      'Complete couture identity featuring a primary logomark, curated four-tone color palette, visiting card, and lookbook system.',
    deliverables: [
      'Primary Logomark',
      '4-Color Luxury Swatch System',
      'Executive Visiting Card',
      'Haute Couture Lookbook Spreads',
    ],
    year: '2026',
    artworkType: 'style-avenue',
    imageSrc: '/src/assets/images/case_style_avenue_1796190573099.jpg',
    imageAlt:
      'Tailored luxury black blazer and embossed stationery card on dark travertine stone for Style Avenue identity',
    overview:
      'A refined brand identity system crafted for a Mumbai luxury apparel boutique ("STYLE AVENUE · HAUTE COUTURE · EST. 2026"), uniting minimalist typography with tactile stationery and editorial lookbook layouts.',
    creativeDirection:
      'Balanced deep obsidian charcoal, royal accent tones, warm gold ochre, and soft cream to establish immediate haute-couture prestige across both print visiting cards and digital lookbooks.',
    keyHighlights: [
      'Primary Logomark & Stationery: Clean typographic lockup with Creative Director business card suite.',
      'Curated Color Architecture: High-contrast obsidian, violet, gold, and ivory brand tokens.',
      'Haute Couture Lookbook: Curated minimalist editorial spreads designed for luxury apparel launches.',
    ],
    outcomeNote:
      'Featured brand identity concept from DesignNest Creative Portfolio 2026.',
  },
  {
    id: 'bright-future-academy',
    index: '03',
    title: 'Bright Future Academy — Slide Decks',
    category: 'Case Study · Pitch & Deck Design',
    filterTags: ['Presentation Decks'],
    shortDescription:
      'Structured academic prospectus and admissions slide deck built for IIT-JEE, NEET, and Olympiad foundation courses.',
    deliverables: [
      'Academy Prospectus Cover',
      'Three-Tier Learning Breakdown',
      'Early Bird Scholarship Slide',
      'Admissions Callout System',
    ],
    year: '2026',
    artworkType: 'academy',
    imageSrc: '/src/assets/images/case_bright_academy_1796190573160.jpg',
    imageAlt:
      'Open hardcover academic prospectus and dark tablet displaying clean curriculum layout for Bright Future Academy',
    overview:
      'A multi-slide educational prospectus and admissions deck for Academic Year 2026–27, translating dense curriculum details into clear, reassuring visual slides for students and parents.',
    creativeDirection:
      'Organized course structure into scannable tiers ("1. Conceptual Clarity", "2. Daily Test Series", "3. 1-on-1 Mentorship") alongside bold scholarship callouts ("UP TO 40% · Merit Entrance Exam 2026").',
    keyHighlights: [
      'Academy Prospectus: Authoritative cover and program positioning for foundation courses.',
      'Three-Tier Learning Layout: Clean step-by-step academic structure mapped for clarity.',
      'Admissions Conversion Focus: Prominent scholarship framing and direct registration CTA.',
    ],
    outcomeNote:
      'Featured presentation deck case study from DesignNest Creative Portfolio 2026.',
  },
  {
    id: 'digital-products-templates',
    index: '04',
    title: 'Premium Digital Products & Templates',
    category: 'Ready-to-Use Assets · Digital Suite',
    filterTags: ['Digital Products', 'Social Media Design'],
    shortDescription:
      'Ready-to-use Canva templates, 30-day social media bundles, tablet planners, and small-business promo kits.',
    deliverables: [
      'Canva Templates',
      'Social Media Bundles',
      'Digital Planners',
      'Business Promo Kits',
    ],
    year: '2026',
    artworkType: 'digital-products',
    imageSrc: '/src/assets/images/case_digital_products_1796190573356.jpg',
    imageAlt:
      'Overhead dark studio view of digital tablet displaying geometric layout templates alongside notebook and cream swatch cards',
    overview:
      'A comprehensive library of editable, ready-to-deploy digital assets crafted for non-designers, creators, and small business owners who want consistent studio aesthetics on demand.',
    creativeDirection:
      'Built modular grids with locked typography proportions and swappable color themes across Instagram feeds, WhatsApp catalog cards, invoice sheets, and tablet habit journals.',
    keyHighlights: [
      'Canva Templates: 100% customizable Instagram feeds, carousels, and stories built for non-designers.',
      'Social Media Bundles: 30-day curated visual packs with consistent fonts, icons, quotes, and layouts.',
      'Digital Planners & Business Promo Kits: iPad/tablet productivity trackers plus price lists, invoices, and vouchers.',
    ],
    outcomeNote:
      'Ready-to-use digital asset collection from DesignNest Creative Portfolio 2026.',
  },
];
