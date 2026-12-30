export interface EditableVisualSlot {
  id: string;
  label: string;
  caption: string;
  placeholderNote: string;
  /** Replace with your real screenshot path (e.g. "/images/my-screen.png") to display it directly. */
  imageUrl?: string;
  imageAlt?: string;
  aspectClass: string;
}

export interface EditablePrototypeLink {
  label: string;
  href: string;
  displayValue: string;
  helperNote: string;
  /** Set to false after adding your real Figma prototype URL below. */
  isPlaceholder: boolean;
}

/**
 * Editable Figma prototype link for Stayscope.
 * Paste your public Figma prototype URL into `href` and set `isPlaceholder: false`.
 */
export const CAMPUSNEST_PROTOTYPE_LINK: EditablePrototypeLink = {
  label: 'View Figma Prototype',
  href: '#stayscope-figma-prototype-placeholder',
  displayValue: 'figma.com/proto/your-stayscope-prototype',
  helperNote: 'Editable placeholder — add your Figma prototype URL in src/data/caseStudies.ts',
  isPlaceholder: true,
};

export const JEWELLERY_CASE_STUDY = {
  id: 'jewellery' as const,
  index: '01',
  title: 'Jewellery',
  subtitle: 'D2C E-commerce Product',
  statusLabel: 'Live Website Available',
  liveUrl: 'https://d2-c-jewellery-case-study.vercel.app/',
  heroImage: '/src/assets/images/cs_jewellery_hero_1798563133576.jpg',
  heroImageAlt:
    'Sculpted gold hoop earrings, a slender ring, and a delicate necklace arranged on pale travertine beside muted plum silk.',
  processImage: '/src/assets/images/cs_jewellery_process_1798563132500.jpg',
  processImageAlt:
    'Overhead view of a blank linen notebook, charcoal pen, muted plum ceramic dish, and pale stone swatches in natural daylight.',
  problem:
    'Delivering a smooth and user-friendly online jewellery shopping experience while aligning customer needs with business requirements.',
  role: {
    title: 'Associate Product Manager',
    summary:
      'Supported end-to-end requirement definition and cross-functional collaboration across discovery, documentation, design, and development.',
    focusAreas: [
      'Product discovery & requirement gathering',
      'PRD authoring & user stories',
      'UI/UX & engineering collaboration',
      'Feature planning & prioritisation',
    ],
  },
  contributions: [
    {
      step: '01',
      title: 'Product Discovery & Requirements',
      description:
        'Worked on product discovery and requirement gathering to understand both customer expectations and business priorities.',
    },
    {
      step: '02',
      title: 'PRDs & User Stories',
      description:
        'Translated business requirements into structured PRDs and clear user stories for alignment before build.',
    },
    {
      step: '03',
      title: 'Design & Development Collaboration',
      description:
        'Collaborated closely with UI/UX designers and developers to review flows, clarify edge cases, and keep intent aligned.',
    },
    {
      step: '04',
      title: 'Planning & Execution Support',
      description:
        'Supported feature planning, prioritisation, and ongoing product execution throughout the development cycle.',
    },
  ],
  competitors: [
    {
      name: 'CaratLane',
      focus:
        'Omnichannel fine jewellery D2C platform known for everyday gold and diamond collections, streamlined browsing, and online-to-store journeys.',
    },
    {
      name: 'BlueStone',
      focus:
        'Digital-first fine jewellery brand offering certified gold, diamond, and gemstone catalogues with clear return and exchange policies.',
    },
    {
      name: 'GIVA',
      focus:
        'D2C jewellery brand focused on accessible 925 sterling silver, gold, and lab-grown diamond collections with straightforward discovery and gifting flows.',
    },
  ],
  solutionSummary:
    'A structured product execution approach that connected business objectives with a smooth, user-friendly digital jewellery shopping experience—grounded in clear documentation, collaborative reviews, and disciplined prioritisation.',
  solutionHighlights: [
    {
      heading: 'Aligned Requirements',
      text: 'Shared product documentation giving design and engineering a clear, consistent reference for each decision.',
    },
    {
      heading: 'User-First Flow Reviews',
      text: 'Regular cross-functional reviews ensuring the shopping journey remains straightforward and easy to navigate.',
    },
    {
      heading: 'Prioritised Delivery',
      text: 'Thoughtful planning and sequencing so the team could execute steadily without losing sight of core goals.',
    },
  ],
  outcome:
    'Contributed to structured product requirements, improved collaboration and development of the digital shopping experience.',
  screenshotSlots: [
    {
      id: 'jewellery-storefront',
      label: 'Storefront Experience Screenshot',
      caption: 'Editable image placeholder — replace with a screenshot from the live Jewellery website.',
      placeholderNote: 'Add your storefront capture in src/data/caseStudies.ts',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'jewellery-prd',
      label: 'PRD / User Stories Preview',
      caption: 'Editable image placeholder — replace with a redacted PRD or user story board screenshot.',
      placeholderNote: 'Add your documentation visual in src/data/caseStudies.ts',
      aspectClass: 'aspect-[16/10]',
    },
  ] satisfies readonly EditableVisualSlot[],
} as const;

export const CAMPUSNEST_CASE_STUDY = {
  id: 'stayscope' as const,
  index: '02',
  title: 'Stayscope',
  subtitle: 'Student Accommodation Platform',
  statusLabel: 'Live Website Available',
  liveUrl: 'https://stayscope11.vercel.app/',
  statusDisclaimer:
    'A student accommodation platform built around room verification, pricing clarity, contract transparency, and B2B ecosystem layers.',
  heroImage: '/src/assets/images/work_campusnest_cover_1798562658311.jpg',
  heroImageAlt:
    'Sunlit minimalist student studio room with a compact oak study desk, sheer curtains, and muted lavender bedding accents.',
  blueprintImage: '/src/assets/images/cs_campusnest_blueprint_1798563135118.jpg',
  blueprintImageAlt:
    'Minimalist architectural floorplan studies resting beside a muted plum folder and stone paperweight on an oak desk.',
  problem:
    'International students face challenges with room verification, hidden costs, rental agreements, cancellation policies, refunds and accommodation availability.',
  problemAreas: [
    {
      index: '01',
      title: 'Room Verification',
      description: 'Uncertainty around whether online photos and descriptions reflect the actual room before booking.',
    },
    {
      index: '02',
      title: 'Hidden Costs',
      description: 'Difficulty understanding the full, upfront cost of living without unexpected fees appearing later.',
    },
    {
      index: '03',
      title: 'Rental Agreements',
      description: 'Complex contract language and terms that are hard for incoming international students to evaluate.',
    },
    {
      index: '04',
      title: 'Cancellation Policies',
      description: 'Unclear timelines and conditions if visa dates, courses, or living plans change.',
    },
    {
      index: '05',
      title: 'Refunds',
      description: 'Lack of visibility into refund eligibility, processes, and expected support when plans shift.',
    },
    {
      index: '06',
      title: 'Accommodation Availability',
      description: 'Friction confirming accurate, up-to-date room availability during peak intake periods.',
    },
  ],
  role: {
    title: 'Associate Product Manager',
    summary:
      'Led competitor research, problem framing, target user definition, product strategy, MVP scoping, PRD authoring, user journey mapping, and interactive prototyping.',
  },
  competitors: [
    {
      name: 'Uhome',
      focus: 'Reviewed the student booking journey, listing presentation, and information clarity across accommodation discovery.',
    },
    {
      name: 'University Living',
      focus: 'Studied property evaluation flows, pricing transparency, policy communication, and international student support touchpoints.',
    },
  ],
  approachSteps: [
    {
      step: '01',
      title: 'Competitor Research',
      description: 'Researched competitors Uhome and University Living to understand existing booking journeys and information gaps.',
    },
    {
      step: '02',
      title: 'Pain Points & Opportunities',
      description: 'Identified student pain points and mapped clear product opportunities around trust and transparency.',
    },
    {
      step: '03',
      title: 'Target Users & Requirements',
      description: 'Defined target international student personas and translated their needs into structured product requirements.',
    },
    {
      step: '04',
      title: 'Strategy, MVP Scope & PRD',
      description: 'Created product strategy, prioritised MVP scope boundaries, and authored a concise PRD.',
    },
    {
      step: '05',
      title: 'Journeys & Figma Prototype',
      description: 'Designed end-to-end user journeys and built an interactive Figma prototype to demonstrate the experience.',
    },
  ],
  solutionSummary:
    'A student accommodation experience focused on transparency, room information, pricing clarity, contract details and reliable support.',
  solutionPillars: [
    {
      index: '01',
      title: 'Transparency & Room Information',
      description: 'Structured room presentation designed to make key property details clear and straightforward to verify.',
    },
    {
      index: '02',
      title: 'Pricing Clarity',
      description: 'Upfront presentation of accommodation costs so students can compare options without guessing about hidden fees.',
    },
    {
      index: '03',
      title: 'Contract & Policy Details',
      description: 'Clear summaries of rental agreements, cancellation rules, and refund terms surfaced before commitment.',
    },
    {
      index: '04',
      title: 'Reliable Support',
      description: 'Accessible support pathways guiding international students through questions around availability and booking steps.',
    },
  ],
  b2bLayers: [
    {
      index: '01',
      label: 'Supply Layer',
      title: 'Supply-Side Onboarding',
      description:
        'Structured onboarding flows built around accommodation providers so property details, room verification standards, pricing breakdowns, and contract policies enter the platform consistently.',
    },
    {
      index: '02',
      label: 'Partner & Distribution Layer',
      title: 'Demand & Channel Partnerships',
      description:
        'B2B partner portals and distribution channels let external agencies, consultants, or institutions route student bookings through the ecosystem.',
    },
  ],
  outcome:
    'Developed a structured product strategy and interactive MVP prototype.',
  screenshotSlots: [
    {
      id: 'stayscope-journey',
      label: 'User Journey / Discovery Flow',
      caption: 'Editable image placeholder — add a screenshot of your Stayscope user journey map or listing screen.',
      placeholderNote: 'Insert screen export in src/data/caseStudies.ts',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'stayscope-prototype',
      label: 'Interactive Prototype Screens',
      caption: 'Editable image placeholder — add a screenshot of your pricing clarity and contract details prototype.',
      placeholderNote: 'Insert prototype preview in src/data/caseStudies.ts',
      aspectClass: 'aspect-[16/10]',
    },
  ] satisfies readonly EditableVisualSlot[],
} as const;

export const SCENTARO_CASE_STUDY = {
  id: 'scentaro' as const,
  index: '03',
  title: 'Scentaro',
  subtitle: 'D2C Fragrance Product',
  statusLabel: 'Live Website Available',
  liveUrl: 'https://d2c-di9aidm8r-project-ec2d.vercel.app/',
  heroImage: '/src/assets/images/cs_scentaro_hero_1798563135596.jpg',
  heroImageAlt:
    'Sculptural glass fragrance bottle with matte muted plum cap on a dark charcoal slate plinth against a deep matte backdrop.',
  collectionImage: '/src/assets/images/cs_scentaro_collection_1798563133601.jpg',
  collectionImageAlt:
    'Three unlabelled minimalist glass fragrance bottles with dried eucalyptus on pale limestone in soft dappled daylight.',
  problem:
    'Customers need a better way to discover fragrances matching their preferences, while businesses need stronger repeat-purchase experiences.',
  role: {
    title: 'Associate Product Manager',
    summary:
      'Worked across guided discovery, wishlist re-engagement, replenishment triggers, subscription modelling, and navigation UX improvements to connect customer discovery with repeat-purchase journeys.',
  },
  approach: [
    {
      step: '01',
      title: 'Discovery Friction',
      description: 'Addressed the challenge of choosing a fragrance online by introducing guided preference capture.',
    },
    {
      step: '02',
      title: 'Engagement Loops',
      description: 'Connected browsing and saving behaviour into a clearer Wishlist experience for return visits.',
    },
    {
      step: '03',
      title: 'Retention & Repeat Purchase',
      description: 'Designed replenishment triggers and a membership subscription model to support repeat buying.',
    },
    {
      step: '04',
      title: 'Simplified UX',
      description: 'Refined navigation and product discovery flows so the storefront remains intuitive from first visit to reorder.',
    },
  ],
  competitors: [
    {
      name: 'Bella Vita Luxury',
      focus:
        'D2C fragrance brand offering accessible Eau de Parfum collections with bundle-led discovery and mass-premium positioning.',
    },
    {
      name: 'Skinn by Titan',
      focus:
        'Indian fragrance brand focused on curated scent families, dermatologically tested formulations, and everyday gifting clarity.',
    },
    {
      name: 'House of EM5',
      focus:
        'Indie D2C perfume house specialising in travel-friendly sprays, solid perfumes, and broad scent-profile exploration.',
    },
  ],
  solutions: [
    {
      id: 'scent-quiz',
      index: '01',
      title: 'Scent Quiz',
      category: 'Discovery & Personalisation',
      description:
        'Designed and launched an interactive quiz to capture fragrance preferences and support personalised recommendations.',
      focus: 'Turning preference inputs into guided fragrance discovery.',
    },
    {
      id: 'wishlist',
      index: '02',
      title: 'Wishlist',
      category: 'Discovery & Engagement',
      description:
        'Revamped the Wishlist experience to support product discovery and repeat engagement.',
      focus: 'Making saved fragrances easier to revisit and act upon.',
    },
    {
      id: 'smart-replenishment',
      index: '03',
      title: 'Smart Replenishment',
      category: 'Repeat Purchase Triggers',
      description:
        'Introduced replenishment and notification triggers to encourage repeat purchases.',
      focus: 'Timely reminders designed to support natural reorder cycles.',
    },
    {
      id: 'subscription-model',
      index: '04',
      title: 'Subscription Model',
      category: 'Auto-Replenishment & Membership',
      description:
        'Conceptualised and shipped an auto-replenishment and membership subscription model.',
      focus: 'Building a predictable repeat-purchase experience for returning customers.',
    },
    {
      id: 'ui-ux-redesign',
      index: '05',
      title: 'UI/UX Redesign',
      category: 'Navigation & Experience',
      description:
        'Worked on navigation and user experience improvements to simplify product discovery.',
      focus: 'Streamlined hierarchy making fragrance exploration clearer and calmer.',
    },
  ],
  outcome:
    'Delivered personalisation, wishlist, replenishment and subscription experiences focused on customer engagement and repeat purchases.',
  screenshotSlots: [
    {
      id: 'scentaro-quiz',
      label: 'Scent Quiz & Wishlist Screenshot',
      caption: 'Editable image placeholder — replace with captures of the Scent Quiz and revamped Wishlist.',
      placeholderNote: 'Add live Scentaro screenshots in src/data/caseStudies.ts',
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'scentaro-subscription',
      label: 'Replenishment & Subscription Screenshot',
      caption: 'Editable image placeholder — replace with captures of replenishment triggers or subscription options.',
      placeholderNote: 'Add live Scentaro screenshots in src/data/caseStudies.ts',
      aspectClass: 'aspect-[16/10]',
    },
  ] satisfies readonly EditableVisualSlot[],
} as const;

export const JOB_APP_CASE_STUDY = {
  id: 'job-app' as const,
  index: '04',
  title: 'Job App',
  subtitle: 'Native Mobile App · All States',
  statusLabel: 'End-to-End Native Mobile Product',
  summary:
    'An end-to-end native job platform designed for users across all states, combining core job discovery and application journeys with a subscription-based AI Interviewer module.',
  heroImage: '/src/assets/images/work_jobapp_cover_1798643774184.jpg',
  heroImageAlt:
    'Matte charcoal smartphone showing clean slate-blue abstract mobile job cards beside a navy linen notebook and silver pen on pale travertine stone.',
  problem:
    'Job seekers across different states need one reliable, mobile-first native experience to discover opportunities, apply smoothly, and practise structured interviews—without fragmented tools or inconsistent screening feedback.',
  role: {
    title: 'Associate Product Manager',
    summary:
      'Owned end-to-end product execution across the native mobile Job App—spanning user journeys, requirement definition, feature planning, and the subscription-based AI Interviewer experience.',
  },
  highlights: [
    {
      index: '01',
      title: 'End-to-End Native App',
      description:
        'Built as a native mobile experience covering the complete candidate journey from onboarding and job discovery through application flows.',
    },
    {
      index: '02',
      title: 'Built for All States',
      description:
        'Structured to serve candidates across all states with clear navigation, accessible mobile workflows, and consistent hiring journeys.',
    },
    {
      index: '03',
      title: 'Subscription AI Interviewer',
      description:
        'The AI Interviewer sits inside the Job App as a subscription-based module offering guided interview practice and structured evaluation.',
    },
    {
      index: '04',
      title: 'Structured Assessment Flow',
      description:
        'Defined prompt workflows, evaluation logic, and human-review touchpoints so interview assessments stay relevant and consistent.',
    },
  ],
  approach: [
    {
      step: '01',
      title: 'Core Job Journey',
      description:
        'Mapped the end-to-end native mobile flow from candidate onboarding and discovery to applying with minimal friction.',
    },
    {
      step: '02',
      title: 'All-State Accessibility',
      description:
        'Designed clear, scalable structures suited to candidates searching for roles across every state.',
    },
    {
      step: '03',
      title: 'Subscription AI Module',
      description:
        'Defined how the AI Interviewer integrates naturally into the app as a value-added subscription tier.',
    },
    {
      step: '04',
      title: 'Prompt & Evaluation Design',
      description:
        'Shaped question flows, response capture, and structured assessment criteria focused on reliable interview readiness.',
    },
  ],
  competitors: [
    {
      name: 'Naukri',
      focus:
        'Large-scale job portal offering personalised job alerts, recruiter messaging, resume tools, and broad corporate hiring coverage.',
    },
    {
      name: 'Apna',
      focus:
        'Mobile-first job app focused on rapid hiring across Tier-1, Tier-2, and Tier-3 cities with role-based listings and community features.',
    },
    {
      name: 'Indeed',
      focus:
        'Job search platform combining multi-source listings, resume-based quick apply, company reviews, and salary estimates.',
    },
  ],
  outcome:
    'Delivered an end-to-end native job app foundation for candidates across all states, paired with a subscription-based AI Interviewer workflow.',
} as const;
