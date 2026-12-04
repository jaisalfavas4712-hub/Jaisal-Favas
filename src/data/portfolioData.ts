export type ProjectCategory =
  | 'All'
  | 'Website Design'
  | 'Shopify Store Design'
  | 'Personal Branding'
  | 'Social Media Campaigns'
  | 'E-commerce Marketing'
  | 'Graphic Design';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  featured: boolean;
  deliverables: string[];
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  projectType: 'Concept Project' | 'Portfolio Case Study';
  description: string;
  detailedBrief: string;
  approach: string[];
  tools: string[];
  image: string;
  imageAlt: string;
  relatedService: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const CONTACT_INFO = {
  email: 'jaisalfavas4712@gmail.com',
  emailHref: 'mailto:jaisalfavas4712@gmail.com',
  whatsappDisplay: '+91 9061965880',
  whatsappHref: 'https://wa.me/919061965880',
  instagramHref: 'https://www.instagram.com/_jaisaapii_?lqvp=bjdwbHVtd25wOXN2&utm_source=qr',
  linkedinHref: 'https://www.linkedin.com/in/jaisal-favas-931b33450',
};

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Social Media Marketing',
    description:
      'Consistent, audience-aligned social calendars, platform strategies, and community growth systems built to earn trust and expand visibility.',
    featured: true,
    deliverables: ['Content Pillars & Calendars', 'Platform Growth Strategy', 'Audience Engagement'],
  },
  {
    number: '02',
    title: 'Content Marketing',
    description:
      'Purposeful written, visual, and short-form content creation that communicates expertise, tells your brand story, and drives ongoing engagement.',
    featured: true,
    deliverables: ['Creative Content Production', 'Editorial Storytelling', 'Carousel & Reel Concepts'],
  },
  {
    number: '03',
    title: 'Personal Branding',
    description:
      'Strategic positioning, visual identity direction, and content-led digital presence systems crafted for founders, consultants, and creators.',
    featured: true,
    deliverables: ['Brand Positioning & Voice', 'Digital Identity System', 'LinkedIn & Social Presence'],
  },
  {
    number: '04',
    title: 'Website Design & Development',
    description:
      'Custom, responsive websites built with strong typography, clear messaging hierarchy, and fast performance to turn visitors into enquiries.',
    featured: false,
    deliverables: ['Responsive UI Architecture', 'SEO-Ready Semantic Code'],
  },
  {
    number: '05',
    title: 'Shopify Store Design & Development',
    description:
      'Conversion-focused Shopify storefronts tailored for modern brands—combining clean product storytelling, mobile usability, and streamlined checkout.',
    featured: false,
    deliverables: ['Custom Storefront Layout', 'Mobile Shopping Optimization'],
  },
  {
    number: '06',
    title: 'Search Engine Optimization (SEO)',
    description:
      'On-page optimization, clean site structure, and search-aligned content foundations to improve organic discoverability.',
    featured: false,
    deliverables: ['On-Page & Technical SEO', 'Metadata & Structure'],
  },
  {
    number: '07',
    title: 'E-commerce Marketing',
    description:
      'Full-funnel retention and acquisition strategies designed to attract qualified shoppers and improve online store performance.',
    featured: false,
    deliverables: ['Storefront Funnel Alignment', 'Product Launch Campaigns'],
  },
  {
    number: '08',
    title: 'Meta & Google Ads',
    description:
      'Structured paid acquisition campaigns with clear targeting, compelling ad creatives, and landing page alignment.',
    featured: false,
    deliverables: ['Campaign Structure', 'Ad Creative Direction'],
  },
  {
    number: '09',
    title: 'Graphic Design & Creative Content',
    description:
      'Cohesive visual assets, brand collateral, and digital campaign graphics tailored to elevate brand perception.',
    featured: false,
    deliverables: ['Campaign Visuals', 'Brand Collateral'],
  },
  {
    number: '10',
    title: 'Video Promotion',
    description:
      'Short-form video concepts, promotional hooks, and distribution strategies built for modern social feeds and product launches.',
    featured: false,
    deliverables: ['Short-Form Campaign Concepts', 'Launch Promo Strategy'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Web Development',
    subtitle: 'Foundational Architecture & Storefronts',
    items: ['Website Design', 'Responsive Development', 'Shopify', 'E-commerce Websites'],
  },
  {
    title: 'Digital Marketing',
    subtitle: 'Visibility, Search & Acquisition',
    items: ['Social Media Marketing', 'SEO', 'Meta Ads', 'Google Ads', 'Content Strategy'],
  },
  {
    title: 'Creative Branding',
    subtitle: 'Identity, Visuals & Storytelling',
    items: ['Personal Branding', 'Graphic Design', 'Creative Content', 'Video Promotion'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Website Design',
  'Shopify Store Design',
  'Personal Branding',
  'Social Media Campaigns',
  'E-commerce Marketing',
  'Graphic Design',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'arlo-cole-editorial-web',
    title: 'Arlo & Cole — Editorial Studio Website',
    category: 'Website Design',
    projectType: 'Concept Project',
    description:
      'A calm, typography-led digital flagship designed for a boutique architectural & interior consultancy, balancing editorial whitespace with clear inquiry paths.',
    detailedBrief:
      'Designed as a refined digital flagship concept for an independent studio seeking to replace a cluttered template with a calm editorial web presence that showcases spatial work without visual distraction.',
    approach: [
      'Structured a serif-led typographic hierarchy with generous cream and warm stone whitespace',
      'Designed a clean case-study navigation pattern with intuitive mobile responsiveness',
      'Built clear service framing and frictionless consultation inquiry sections',
    ],
    tools: ['UI/UX Design', 'HTML & CSS', 'Tailwind CSS', 'Responsive Architecture'],
    image: '/src/assets/images/project_website_design_1796361578831.jpg',
    imageAlt:
      'Laptop mockup on a travertine stone desk displaying the Arlo & Cole minimalist architectural website design in cream and forest green.',
    relatedService: 'Website Design & Development',
  },
  {
    id: 'verdant-wellness-shopify',
    title: 'Verdant Wellness — Botanical Shopify Store',
    category: 'Shopify Store Design',
    projectType: 'Concept Project',
    description:
      'A responsive Shopify storefront concept for a clean botanical skincare line, engineered for effortless product discovery across desktop and mobile.',
    detailedBrief:
      'A direct-to-consumer e-commerce concept focused on translating natural product craftsmanship into an intuitive, trust-building Shopify shopping journey.',
    approach: [
      'Crafted a clean above-the-fold hero banner paired with a curated 4-column product shelf',
      'Prioritized mobile-first thumb reachability for Add-to-Cart actions and navigation',
      'Balanced warm neutral product photography against deep forest-green primary CTAs',
    ],
    tools: ['Shopify', 'Storefront UX', 'Liquid Structure', 'Mobile Conversion Design'],
    image: '/src/assets/images/project_shopify_store_1796361580230.jpg',
    imageAlt:
      'Desktop monitor and smartphone displaying the Verdant Wellness botanical skincare Shopify storefront mockup.',
    relatedService: 'Shopify Store Design & Development',
  },
  {
    id: 'executive-personal-brand-system',
    title: 'Founder Identity & Digital Presence Kit',
    category: 'Personal Branding',
    projectType: 'Concept Project',
    description:
      'A cohesive personal branding system pairing bespoke monogram stationery, editorial typography guidelines, and a conversion-ready portfolio website.',
    detailedBrief:
      'Created to demonstrate how founders, consultants, and independent specialists can unify their offline stationery, social profile aesthetics, and web presence under one memorable visual language.',
    approach: [
      'Developed an interlocking monogram mark with a disciplined forest-green and champagne palette',
      'Documented typography pairings and tone-of-voice principles in a concise brand guide',
      'Translated the identity into an authoritative personal website layout',
    ],
    tools: ['Personal Branding', 'Brand Guidelines', 'Editorial Layout', 'Visual Identity'],
    image: '/src/assets/images/project_personal_brand_1796361580178.jpg',
    imageAlt:
      'Personal branding flatlay featuring dark green monogram cards, brand guideline book, and tablet website mockup.',
    relatedService: 'Personal Branding',
  },
  {
    id: 'elevate-luxe-social-system',
    title: 'Curated Lifestyle Social Campaign System',
    category: 'Social Media Campaigns',
    projectType: 'Concept Project',
    description:
      'A modular Instagram grid and carousel content framework built for lifestyle brands seeking consistent visual storytelling and higher brand recall.',
    detailedBrief:
      'A strategic social media content system showing how alternating editorial photography, typographic statements, and product frames create a recognizable feed rhythm.',
    approach: [
      'Mapped three repeating content pillars: editorial story, craftsmanship detail, and brand perspective',
      'Created cohesive typography templates for multi-slide educational carousels',
      'Aligned visual cadence for organic feed consistency and paid social creatives',
    ],
    tools: ['Social Media Strategy', 'Content Calendar', 'Creative Direction', 'Carousel Design'],
    image: '/src/assets/images/project_social_campaign_1796361579743.jpg',
    imageAlt:
      'Three smartphone mockups displaying a cohesive forest green and cream social media campaign grid.',
    relatedService: 'Social Media Marketing',
  },
  {
    id: 'luna-skincare-launch-funnel',
    title: 'Luna Skincare — E-Commerce Product Funnel',
    category: 'E-commerce Marketing',
    projectType: 'Concept Project',
    description:
      'A dedicated product landing page and packaging alignment concept built to connect paid Meta and Google Ads traffic to a focused conversion page.',
    detailedBrief:
      'Designed around e-commerce marketing fundamentals—eliminating checkout distractions and aligning ad creative messaging directly with the product landing experience.',
    approach: [
      'Structured clear benefit highlights, ingredient trust cues, and a single primary bag action',
      'Maintained visual continuity between physical product packaging and digital storefront UI',
      'Prepared creative variations suited for Meta Ads and Google Shopping funnels',
    ],
    tools: ['E-commerce Marketing', 'Landing Page Design', 'Meta Ads Creative', 'Conversion UX'],
    image: '/src/assets/images/project_ecommerce_marketing_1796361580303.jpg',
    imageAlt:
      'Tablet displaying Luna Skincare product landing page next to matte forest green serum packaging box.',
    relatedService: 'E-commerce Marketing',
  },
  {
    id: 'arbor-stone-brand-collateral',
    title: 'Arbor & Stone — Brand Collateral & Print',
    category: 'Graphic Design',
    projectType: 'Concept Project',
    description:
      'Minimalist lookbook spreads, product packaging labels, and typographic posters designed for an artisanal home & botanical apothecary brand.',
    detailedBrief:
      'An exploration in restrained graphic design where paper texture, balanced spacing, and disciplined color contrast communicate luxury without visual noise.',
    approach: [
      'Combined classic serif headings with clean sans-serif specifications across packaging and print',
      'Built modular lookbook grid layouts adaptable for digital PDFs and printed catalogs',
      'Ensured consistent brand recognition across labels, stationery, and display posters',
    ],
    tools: ['Graphic Design', 'Packaging Layout', 'Editorial Print', 'Brand Collateral'],
    image: '/src/assets/images/project_graphic_design_1796361580322.jpg',
    imageAlt:
      'Editorial graphic design flatlay showing Arbor & Stone lookbook, framed poster, and green packaging boxes.',
    relatedService: 'Graphic Design & Creative Content',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the brand, business and audience.',
  },
  {
    number: '02',
    title: 'Strategize',
    description: 'Develop a suitable creative and marketing strategy.',
  },
  {
    number: '03',
    title: 'Create',
    description: 'Design and implement digital solutions.',
  },
  {
    number: '04',
    title: 'Grow',
    description: 'Improve visibility and support sustainable digital growth.',
  },
];
