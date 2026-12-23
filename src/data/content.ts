import { ASSETS } from './assets';

export const BRAND = {
  name: 'Editable Creative Studio',
  wordmark: 'editable',
  tagline: 'Bringing Purpose to Pixels.',
  manifesto:
    'We design digital artifacts that endure. Zero clutter. Zero boilerplate. Just pure intention.',
  heroSubline: 'UI/UX Design · Website Development · Video Editing · Custom Software',
  locationShort: 'Kanchipuram, Tamil Nadu, India',
  phoneDisplay: '+91 7904499815',
  phoneRaw: '91790499815',
  phoneHref: 'tel:+917904499815',
  secondaryPhoneDisplay: '+91 7604969891',
  secondaryPhoneRaw: '917604969891',
  secondaryPhoneHref: 'tel:+917604969891',
  email: 'hello@editablecompany.co.in',
  website: 'https://editablecompany.co.in/',
  linkedin: 'https://www.linkedin.com/company/editable-creative-studio',
  founded: '2025',
  copyright: '© 2025 Editable Creative Studio. All rights reserved.',
  responseNote: 'Custom quote within 1 business day.',
} as const;

export const NAV_LINKS = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'customers', label: 'Clients', href: '#customers' },
  { id: 'internship', label: 'Team', href: '#internship' },
  { id: 'contact', label: 'Enquiry', href: '#contact' },
] as const;

export const SECTION_DOTS = [
  { id: 'hero', label: 'Intro' },
  { id: 'customers', label: 'Clients' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Selected Work' },
  { id: 'why-editable', label: 'Why Editable' },
  { id: 'process', label: 'Process' },
  { id: 'tech-craft', label: 'Tech & Craft' },
  { id: 'internship', label: 'Team & Internship' },
  { id: 'contact', label: 'Enquiry' },
] as const;

export const CLIENT_HIGHLIGHTS = [
  {
    value: '10',
    suffix: '+',
    label: 'Happy Customers',
    subline: 'Founders, retail brands & teams',
    featured: true,
  },
  {
    value: '4',
    suffix: '',
    label: 'Core Services',
    subline: 'UI/UX · Web · Video · Software',
  },
  {
    value: '100',
    suffix: '%',
    label: 'IP Handover',
    subline: 'Full commercial ownership per scope',
  },
  {
    value: 'Global',
    suffix: '',
    label: 'India & Worldwide',
    subline: 'Kanchipuram studio · Est. 2025',
  },
] as const;

export interface ServicePackage {
  id: 'ui-ux' | 'website-dev' | 'video-editing' | 'custom-software';
  number: string;
  title: string;
  eyebrow: string;
  subline: string;
  deliverables: string[];
  image: (typeof ASSETS.services)[keyof typeof ASSETS.services];
}

export const SERVICES: ServicePackage[] = [
  {
    id: 'ui-ux',
    number: '01',
    eyebrow: 'Product Interfaces',
    title: 'UI/UX Design',
    subline: 'Intuitive interfaces, interactive prototypes & scalable design systems.',
    deliverables: ['UX Flows', 'High-Fidelity UI', 'Prototypes', 'Design Systems'],
    image: ASSETS.services.uiux,
  },
  {
    id: 'website-dev',
    number: '02',
    eyebrow: 'Modern Web',
    title: 'Website Development',
    subline: 'Fast, responsive business, portfolio, and e-commerce websites.',
    deliverables: ['Business Sites', 'E-Commerce', 'Landing Pages', 'SEO & Launch'],
    image: ASSETS.services.website,
  },
  {
    id: 'video-editing',
    number: '03',
    eyebrow: 'Visual Storytelling',
    title: 'Video Editing',
    subline: 'Cinema-grade commercial edits, reels, motion graphics & colour.',
    deliverables: ['Brand Films', 'Reels & Shorts', 'Colour Grading', 'Motion Graphics'],
    image: ASSETS.services.video,
  },
  {
    id: 'custom-software',
    number: '04',
    eyebrow: 'Bespoke Engineering',
    title: 'Custom Software Development',
    subline: 'Tailored web apps, SaaS platforms, dashboards & business workflows.',
    deliverables: ['Web Apps', 'SaaS Platforms', 'Dashboards', 'Workflow Tools'],
    image: ASSETS.services.software,
  },
];

export interface DifferentiatorItem {
  number: string;
  title: string;
  subline: string;
  featured?: boolean;
}

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    number: '01',
    title: 'Direct Collaboration',
    subline: 'Work straight with the designers and engineers.',
  },
  {
    number: '02',
    title: 'Strategic Minimalism',
    subline: 'Zero clutter. Every pixel serves a purpose.',
  },
  {
    number: '03',
    title: 'Design + Code Together',
    subline: 'Visual craft and engineering under one roof.',
  },
  {
    number: '04',
    title: 'Complete Project Handover',
    subline: 'Full commercial IP ownership per agreed scope.',
    featured: true,
  },
  {
    number: '05',
    title: 'Modern Stack',
    subline: 'React, TypeScript, Tailwind & design tokens.',
  },
  {
    number: '06',
    title: 'Custom Tailored Scope',
    subline: 'Transparent quotes built around your exact goals.',
  },
  {
    number: '07',
    title: 'Rapid Execution',
    subline: 'Focused delivery without agency drag.',
  },
];

export const TARGET_AUDIENCE = [
  'Entrepreneurs',
  'Solopreneurs',
  'Small Businesses',
  'Startups',
  'SaaS & Tech Teams',
  'Established Brands',
] as const;

export interface ProcessStep {
  number: string;
  title: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Discovery', deliverable: 'Goals & custom quote' },
  { number: '02', title: 'Planning', deliverable: 'Wireframes & architecture' },
  { number: '03', title: 'Production', deliverable: 'Design, edit & engineering' },
  { number: '04', title: 'Refinement', deliverable: 'QA & direct polish' },
  { number: '05', title: 'Handover', deliverable: 'Launch & full IP transfer' },
];

export interface PortfolioProject {
  id: string;
  index: string;
  name: string;
  industry: string;
  type: string;
  url: string;
  displayUrl: string;
  shot: (typeof ASSETS.portfolioShots)[keyof typeof ASSETS.portfolioShots];
}

export const PORTFOLIO: PortfolioProject[] = [
  {
    id: 'arasan-gold-silver',
    index: '01',
    name: 'Arasan Gold & Silver',
    industry: 'Jewellery & Retail',
    type: 'Business Website',
    url: 'https://arasangoldandsilver.com/',
    displayUrl: 'arasangoldandsilver.com',
    shot: ASSETS.portfolioShots.arasan,
  },
  {
    id: 'sack-apparels',
    index: '02',
    name: 'Sack Apparels',
    industry: 'Fashion & Apparel',
    type: 'Apparel Website',
    url: 'https://sackapparels.netlify.app/',
    displayUrl: 'sackapparels.netlify.app',
    shot: ASSETS.portfolioShots.sackApparels,
  },
  {
    id: 'thurika-school-of-arts',
    index: '03',
    name: 'Thurika School of Arts',
    industry: 'Education & Arts',
    type: 'Creative Website',
    url: 'https://thurikaschoolofarts.netlify.app/',
    displayUrl: 'thurikaschoolofarts.netlify.app',
    shot: ASSETS.portfolioShots.thurika,
  },
  {
    id: 'editable-creative-studio',
    index: '04',
    name: 'Editable Creative Studio',
    industry: 'Creative Technology',
    type: 'Studio Website',
    url: 'https://editablecompany.co.in/',
    displayUrl: 'editablecompany.co.in',
    shot: ASSETS.portfolioShots.editableOfficial,
  },
  {
    id: 'kwickbill-pro',
    index: '05',
    name: 'KwickBill Pro',
    industry: 'Software & SaaS',
    type: 'Billing Software',
    url: 'https://kwickbill-pro.ai.studio/',
    displayUrl: 'kwickbill-pro.ai.studio',
    shot: ASSETS.portfolioShots.kwickbill,
  },
];

export const TECH_STACK = [
  { name: 'React', iconKey: 'react' as const, category: 'UI Architecture' },
  { name: 'TypeScript', iconKey: 'typescript' as const, category: 'Type Safety' },
  { name: 'Tailwind CSS', iconKey: 'tailwindcss' as const, category: 'Design Systems' },
  { name: 'Figma', iconKey: 'figma' as const, category: 'UI/UX Prototyping' },
  { name: 'Design Tokens', iconKey: 'tokens' as const, category: 'Visual Consistency' },
  { name: 'Component Libraries', iconKey: 'components' as const, category: 'Modular UI' },
  { name: 'Motion & Edit', iconKey: 'motion' as const, category: 'Cinema & Transitions' },
  { name: 'Performance', iconKey: 'performance' as const, category: 'Speed Optimisation' },
] as const;

export interface TeamMember {
  name: string;
  initials: string;
  label: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Bharani Dharan T.', initials: 'BD', label: 'Studio Team' },
  { name: 'Chitharth S.', initials: 'CS', label: 'Studio Team' },
  { name: 'Dharani M.', initials: 'DM', label: 'Studio Team' },
  { name: 'Sujit Kamaraj', initials: 'SK', label: 'UI/UX Design Intern' },
];

export const INTERNSHIP = {
  title: 'UI/UX Design Internship Programme',
  benefits: [
    'Practical studio workflows',
    'Real-world project exposure',
    'Direct mentorship & critiques',
    'Portfolio case-study guidance',
    'Completion certificate',
    'Best-performer stipend',
  ],
  note: 'Availability and terms are confirmed on application.',
} as const;

export const CONTACT_SERVICES_OPTIONS = [
  'UI/UX Design',
  'Website Development',
  'Video Editing',
  'Custom Software Development',
  'UI/UX Design Internship Programme',
  'Multiple Services / General Enquiry',
] as const;
