export interface ProjectItem {
  id: 'jewellery' | 'stayscope' | 'scentaro' | 'job-app';
  index: string;
  title: string;
  category: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  /** Only populated for real deployed websites; omitted for portfolio-only projects. */
  liveUrl?: string;
}

export interface ApproachStage {
  id: string;
  step: string;
  title: string;
  focus: string;
  deliverable: string;
}

export interface ContactLinkItem {
  id: 'linkedin' | 'email' | 'resume';
  label: string;
  displayValue: string;
  href: string;
  helperNote: string;
  /** Editable placeholder flag so links clearly indicate what to update before publishing. */
  isPlaceholder: boolean;
}

export const SITE_PROFILE = {
  name: 'Mushira Khan',
  role: 'Associate Product Manager',
  specialisation: 'D2C, B2C, B2B & AI Products',
  headline: 'Turning User Problems into Meaningful Product Experiences.',
  description:
    'I work across product discovery, rapid prototyping, MVP development, D2C, B2C & B2B experiences, and AI-powered product initiatives.',
  heroImage: '/src/assets/images/hero_studio_real_1798621427101.jpg',
  heroImageAlt:
    'Sunlit modern product studio walnut desk beside tall steel windows showing an open laptop with clean product wireframes, an open flow-diagram sketchbook, a matte black fountain pen, a ceramic espresso cup, and a muted plum leather cardholder.',
  aboutParagraphs: [
    'I am Mushira Khan, an Associate Product Manager focused on shaping thoughtful D2C, B2C, B2B, and AI-powered products. My work sits at the intersection of user understanding, structured problem solving, and practical product execution.',
    'From framing the right user problem to aligning around a crisp one-page PRD and guiding an MVP toward launch, I enjoy bringing clarity to ambiguity and turning early ideas into usable digital experiences.',
  ],
  focusAreas: [
    {
      title: 'D2C Experiences',
      description: 'Customer-facing commerce journeys shaped with clarity, hierarchy, and care.',
    },
    {
      title: 'B2C Platforms',
      description: 'Everyday digital products structured around intuitive discovery and decision-making.',
    },
    {
      title: 'B2B Ecosystems',
      description: 'Partner workflows, supply onboarding, and channel tooling built for multi-stakeholder clarity.',
    },
    {
      title: 'AI Product Initiatives',
      description: 'Exploring practical, human-centred applications of AI within real workflows.',
    },
  ],
} as const;

export const SELECTED_WORK: readonly ProjectItem[] = [
  {
    id: 'jewellery',
    index: '01',
    title: 'Jewellery',
    category: 'D2C E-commerce Product',
    summary:
      'A direct-to-consumer jewellery shopping experience focused on calm presentation, product discovery, and saving favourite pieces.',
    coverImage: '/src/assets/images/work_jewellery_cover_1798562656576.jpg',
    coverAlt:
      'Sculpted gold hoop earrings and a curved gold ring arranged on pale travertine stone with a muted plum silk ribbon.',
    liveUrl: 'https://d2-c-jewellery-case-study.vercel.app/',
  },
  {
    id: 'stayscope',
    index: '02',
    title: 'Stayscope',
    category: 'Student Accommodation Platform',
    summary:
      'A student accommodation platform designed to help students explore, verify, and evaluate living options with pricing and contract clarity.',
    coverImage: '/src/assets/images/work_campusnest_cover_1798562658311.jpg',
    coverAlt:
      'Sunlit minimalist student studio interior with an oak study desk, sheer curtains, and muted lavender bedding accents.',
    liveUrl: 'https://stayscope11.vercel.app/',
  },
  {
    id: 'scentaro',
    index: '03',
    title: 'Scentaro',
    category: 'D2C Fragrance Product',
    summary:
      'A direct-to-consumer fragrance storefront designed around editorial storytelling and straightforward product exploration.',
    coverImage: '/src/assets/images/work_scentaro_cover_1798562657859.jpg',
    coverAlt:
      'Clear glass fragrance bottle with pale amber liquid and a matte muted plum cap on a limestone plinth in soft botanical shadow.',
    liveUrl: 'https://d2c-app-7bcq.vercel.app/',
  },
  {
    id: 'job-app',
    index: '04',
    title: 'Job App',
    category: 'Native Mobile App · All States',
    summary:
      'An end-to-end native job application built for candidates across all states, including a subscription-based AI Interviewer module.',
    coverImage: '/src/assets/images/work_jobapp_cover_1798643774184.jpg',
    coverAlt:
      'Matte charcoal smartphone showing clean slate-blue abstract mobile job cards beside a navy linen notebook and silver pen on pale travertine stone.',
  },
] as const;

export const PRODUCT_APPROACH: readonly ApproachStage[] = [
  {
    id: 'problem-solving',
    step: '01',
    title: 'Problem Solving',
    focus:
      'Define who is affected, uncover the core friction behind the symptom, and frame the problem worth solving before jumping to features.',
    deliverable: 'Clear problem framing',
  },
  {
    id: 'prototype',
    step: '02',
    title: 'Prototype',
    focus:
      'Translate early hypotheses into tangible flows and low-friction prototypes so ideas can be evaluated and refined quickly.',
    deliverable: 'Interactive concept flow',
  },
  {
    id: 'one-page-prd',
    step: '03',
    title: 'One-page PRD',
    focus:
      'Distil goals, scope boundaries, key user journeys, and open questions into a concise document that keeps everyone aligned.',
    deliverable: 'Focused product spec',
  },
  {
    id: 'mvp',
    step: '04',
    title: 'MVP',
    focus:
      'Prioritise the smallest cohesive experience that delivers genuine value and allows learning from real usage.',
    deliverable: 'Prioritised release scope',
  },
  {
    id: 'development',
    step: '05',
    title: 'Development',
    focus:
      'Collaborate closely through build decisions, edge cases, and trade-offs to protect both product intent and usability.',
    deliverable: 'Reviewed product build',
  },
  {
    id: 'launch',
    step: '06',
    title: 'Launch',
    focus:
      'Ship thoughtfully, observe how users interact with the live product, and turn feedback into the next iteration.',
    deliverable: 'Live release & iteration notes',
  },
] as const;

/**
 * Single source of truth for the live CV PDF served from public/assets/aistudio/.
 */
export const RESUME_PDF_URL = '/assets/aistudio/Mushira_Khan_PM_CV1__5__03f49d01.pdf';

/**
 * Contact links shown in navigation and resume actions.
 */
export const CONTACT_LINKS: readonly ContactLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/mushirakhan',
    href: 'https://www.linkedin.com/in/mushirakhan/',
    helperNote: 'Live LinkedIn profile link',
    isPlaceholder: false,
  },
  {
    id: 'email',
    label: 'Email',
    displayValue: 'mushirakhan070@gmail.com',
    href: 'mailto:mushirakhan070@gmail.com',
    helperNote: 'Direct email contact',
    isPlaceholder: false,
  },
  {
    id: 'resume',
    label: 'Resume',
    displayValue: 'Mushira_Khan_PM_CV.pdf',
    href: RESUME_PDF_URL,
    helperNote: 'View or download PDF resume',
    isPlaceholder: false,
  },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'AI Product', href: '#ai-workflows' },
  { label: 'My Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
] as const;
