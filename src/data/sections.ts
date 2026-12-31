import { RESUME_PDF_URL } from './portfolio';

export interface ProcessStage {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'search' | 'layers' | 'file-text' | 'target' | 'users' | 'trending-up';
}

export interface AiWorkflowProject {
  id: 'ai-interviewer' | 'ai-studio';
  index: string;
  title: string;
  category: string;
  problem: string;
  contributions: readonly string[];
  workflowSteps: readonly string[];
  workflowNote: string;
  considerations: readonly string[];
  placeholderLabel: string;
  placeholderCaption: string;
}

export interface ConnectOption {
  id: 'email' | 'phone' | 'linkedin' | 'resume' | 'github';
  eyebrow: string;
  label: string;
  displayValue: string;
  ctaLabel: string;
  href: string;
  helperNote: string;
  isPlaceholder: boolean;
}

export const PRODUCT_BUILDING_PROCESS = {
  heading: 'How I Turn Problems Into Products',
  subtitle:
    'My approach combines user understanding, rapid prototyping and structured product execution.',
  highlightStatement: 'Prototype First. Document Clearly. Build What Matters.',
  stages: [
    {
      id: 'problem-solving',
      number: '01',
      title: 'Problem Solving',
      description:
        'Understand the user problem, business objective, target audience and existing challenges.',
      icon: 'search',
    },
    {
      id: 'rapid-prototyping',
      number: '02',
      title: 'Rapid Prototyping',
      description:
        'Explore potential solutions by creating an initial interactive prototype. Validate the concept visually and practically before finalising detailed documentation.',
      icon: 'layers',
    },
    {
      id: 'one-page-prd',
      number: '03',
      title: 'One-Page PRD',
      description:
        'Use ChatGPT and Claude as AI assistants to structure product requirements, problem statements, user stories, acceptance criteria and success metrics. Review and refine all generated content before use.',
      icon: 'file-text',
    },
    {
      id: 'mvp-definition',
      number: '04',
      title: 'MVP Definition',
      description:
        'Identify the core value proposition, prioritise essential features and define the initial MVP scope using RICE, ICE, MoSCoW and Impact vs. Effort.',
      icon: 'target',
    },
    {
      id: 'development-collaboration',
      number: '05',
      title: 'Development & Collaboration',
      description:
        'Coordinate with designers and developers, clarify requirements, review design handoffs, track execution and support product delivery.',
      icon: 'users',
    },
    {
      id: 'validation-improvement',
      number: '06',
      title: 'Validation & Improvement',
      description:
        'Review user feedback, product behaviour and relevant success metrics. Identify friction points and continuously improve the product experience.',
      icon: 'trending-up',
    },
  ] satisfies readonly ProcessStage[],
} as const;

export const AI_PRODUCT_WORKFLOWS = {
  heading: 'AI to Solve Real Product Problems',
  subtitle:
    'From defining AI-powered user experiences to designing prompt workflows, evaluation logic and product interactions.',
  projects: [
    {
      id: 'ai-interviewer',
      index: '01',
      title: 'AI Interviewer',
      category: 'Subscription Module · Native Job App (All States) · 0-to-1 AI Product',
      problem:
        'Traditional candidate screening and assessment workflows can involve repetitive manual effort and inconsistent evaluation processes.',
      contributions: [
        'Worked on the AI Interviewer as a subscription-based feature inside the end-to-end native Job App (built for all states).',
        'Defined user journeys and product workflows.',
        'Worked on prompt workflows for interview interactions.',
        'Structured evaluation logic and assessment criteria.',
        'Considered candidate experience and recruiter requirements.',
        'Designed the product flow around structured candidate assessment.',
      ],
      workflowSteps: [
        'Candidate Information',
        'Interview Workflow',
        'AI Prompt and Question Flow',
        'Candidate Responses',
        'Evaluation Logic',
        'Structured Assessment',
        'Human Review',
      ],
      workflowNote:
        'Illustrative product workflow stages focused on user interaction and evaluation logic—not a backend architecture diagram.',
      considerations: [
        'Prompt quality and consistency.',
        'Relevance of generated questions.',
        'Assessment criteria.',
        'Output quality and reliability.',
        'Human oversight and review.',
      ],
      placeholderLabel: 'Interview Flow Interface Preview',
      placeholderCaption:
        'Editable interface placeholder — attach wireframes or workflow mockups for AI Interviewer.',
    },
    {
      id: 'ai-studio',
      index: '02',
      title: 'AI Studio',
      category: 'AI Product · Personalisation · Interactive Experience',
      problem:
        'Users need more personalised and interactive experiences instead of generic outputs.',
      contributions: [
        'Worked on the AI Studio product experience.',
        'Designed user interactions and input flows.',
        'Explored prompt workflows for personalised outputs.',
        'Worked on AI-generated previews and user-facing experiences.',
        'Focused on usability, output relevance and feature adoption.',
      ],
      workflowSteps: [
        'User Input',
        'Preference Selection',
        'Prompt Workflow',
        'AI-Generated Output / Preview',
        'User Review and Refinement',
        'Final Personalised Experience',
      ],
      workflowNote:
        'Illustrative product workflow stages focused on personalisation and preview refinement—not a backend architecture diagram.',
      considerations: [
        'User input quality.',
        'Output relevance.',
        'Personalisation.',
        'User experience.',
        'Evaluation and feedback.',
      ],
      placeholderLabel: 'Personalised Studio Preview',
      placeholderCaption:
        'Editable interface placeholder — attach screen mockups or preview flows for AI Studio.',
    },
  ] satisfies readonly AiWorkflowProject[],
  toolsHeading: 'AI Tools I Work With',
  tools: ['ChatGPT', 'Claude', 'Gemini', 'Lovable', 'Bolt.ai', 'Figma'] as const,
  toolsNote:
    'I use AI tools to accelerate product thinking, prototyping, documentation and product workflow exploration.',
} as const;

/**
 * Connect options for the final Contact & Let's Connect section.
 * Replace each placeholder value and set `isPlaceholder: false` when publishing.
 */
export const CONNECT_OPTIONS: readonly ConnectOption[] = [
  {
    id: 'email',
    eyebrow: 'EMAIL',
    label: "Let's Talk",
    displayValue: 'mushirakhan070@gmail.com',
    ctaLabel: 'Send an Email',
    href: 'mailto:mushirakhan070@gmail.com',
    helperNote: 'Direct email contact',
    isPlaceholder: false,
  },
  {
    id: 'phone',
    eyebrow: 'PHONE',
    label: 'Call Directly',
    displayValue: '+91 77238 33942',
    ctaLabel: 'Call Now',
    href: 'tel:+917723833942',
    helperNote: 'Direct phone number',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    eyebrow: 'LINKEDIN',
    label: 'Connect Professionally',
    displayValue: 'linkedin.com/in/mushirakhan',
    ctaLabel: 'Visit LinkedIn',
    href: 'https://www.linkedin.com/in/mushirakhan/',
    helperNote: 'Live LinkedIn profile link',
    isPlaceholder: false,
  },
  {
    id: 'resume',
    eyebrow: 'RESUME',
    label: 'View My Resume',
    displayValue: 'Mushira_Khan_PM_CV.pdf',
    ctaLabel: 'Download CV',
    href: RESUME_PDF_URL,
    helperNote: 'View or download PDF resume',
    isPlaceholder: false,
  },
  {
    id: 'github',
    eyebrow: 'GITHUB',
    label: 'Explore My Work',
    displayValue: 'github.com/mushirakhan19',
    ctaLabel: 'Visit GitHub',
    href: 'https://github.com/mushirakhan19',
    helperNote: 'Live GitHub profile link',
    isPlaceholder: false,
  },
] as const;

/**
 * Form submission endpoint (e.g. Formspree, Web3Forms, or an HTTPS API route).
 * Note: This standalone React/Vite site is not hosted inside Framer, so
 * Framer's native form backend is unavailable here. Leave empty until you
 * connect an HTTPS form endpoint so the UI never fakes a successful send.
 */
export const CONTACT_FORM_ENDPOINT = '';
