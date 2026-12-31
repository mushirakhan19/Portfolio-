export interface PrdMvpData {
  id: 'jewellery' | 'stayscope' | 'scentaro' | 'job-app' | 'ai-interviewer' | 'ai-studio';
  productTitle: string;
  docLabel: string;
  objective: string;
  targetUsers: string;
  userStories: readonly string[];
  successMetrics: readonly string[];
  outOfScope: readonly string[];
  mvpMustHave: readonly string[];
  postMvpNext: readonly string[];
}

export const PRD_MVP_BY_ID: Record<PrdMvpData['id'], PrdMvpData> = {
  jewellery: {
    id: 'jewellery',
    productTitle: 'Jewellery (D2C E-commerce)',
    docLabel: 'One-Page PRD & MVP',
    objective:
      'Simplify online jewellery browsing, comparison, and saving so customers can discover pieces confidently while supporting clear business priorities.',
    targetUsers:
      'Everyday fine and fashion jewellery shoppers seeking a calm, trustworthy mobile and desktop storefront.',
    userStories: [
      'As a shopper, I want clean category and filter navigation so that I can find relevant pieces without visual clutter.',
      'As a returning visitor, I want to shortlist favourite pieces in a wishlist so that I can compare options before deciding.',
      'As a buyer, I want clear product imagery and policy details so that I feel confident placing an online order.',
    ],
    successMetrics: [
      'Product detail view to wishlist save rate',
      'Add-to-cart and checkout initiation rate',
      'Search / filter usage and zero-result drop-off rate',
    ],
    outOfScope: [
      'Live video try-on and AR ring sizing in v1',
      'Custom bespoke jewellery configurator',
      'Multi-currency international checkout',
    ],
    mvpMustHave: [
      'Responsive storefront with structured category hierarchy',
      'Product detail page covering specs, pricing, and policies',
      'Wishlist save/remove flow for returning shoppers',
      'Clean cart summary and streamlined checkout flow',
    ],
    postMvpNext: [
      'Personalised occasion-based gifting collections',
      'Price-drop and back-in-stock reminders',
      'Store-visit or assisted shopping handoff',
    ],
  },
  stayscope: {
    id: 'stayscope',
    productTitle: 'Stayscope (B2C & B2B Student Living)',
    docLabel: 'One-Page PRD & MVP',
    objective:
      'Reduce booking anxiety for international students through verified room details, upfront pricing breakdowns, readable policies, and structured B2B partner layers.',
    targetUsers:
      'International students moving for study, accommodation suppliers onboarding inventory, and external agency/university partners routing bookings.',
    userStories: [
      'As an international student, I want all-inclusive upfront pricing and policy summaries so that I avoid hidden costs before booking.',
      'As an accommodation supplier, I want structured onboarding templates so that my room details and verification docs stay consistent.',
      'As a B2B partner or consultant, I want a dedicated channel flow so that I can route and track student accommodation enquiries.',
    ],
    successMetrics: [
      'Listing view to enquiry / booking initiation rate',
      'Policy & pricing clarity feedback score from test users',
      'Supplier onboarding completion rate across required fields',
    ],
    outOfScope: [
      'Automated international escrow settlement in v1',
      'Native roommate matching social feed',
      'In-app visa advisory tooling',
    ],
    mvpMustHave: [
      'Verified room listing layout with transparent cost breakdown',
      'Clear summaries for rental agreements, cancellations, and refunds',
      'Guided enquiry / support pathway for intake questions',
      'Basic supply-side onboarding checklist and B2B partner intake layer',
    ],
    postMvpNext: [
      'Partner portal dashboards with commission & booking tracking',
      'Automated availability sync with property managers',
      'Multi-city student guides and intake comparisons',
    ],
  },
  scentaro: {
    id: 'scentaro',
    productTitle: 'Scentaro (D2C Fragrance)',
    docLabel: 'One-Page PRD & MVP',
    objective:
      'Help shoppers pick fragrances online with confidence via guided preference capture while driving repeat purchases through wishlist, replenishment, and subscriptions.',
    targetUsers:
      'First-time online fragrance buyers seeking guidance and returning customers looking for predictable refills and memberships.',
    userStories: [
      'As a new shopper, I want a short scent quiz so that I can discover fragrances matching my preferences without smelling in person.',
      'As a returning customer, I want timely replenishment reminders so that I can reorder before my bottle runs out.',
      'As a loyal buyer, I want an optional auto-replenishment subscription so that I receive favourites effortlessly.',
    ],
    successMetrics: [
      'Scent Quiz start-to-completion conversion rate',
      'Wishlist revisit to reorder conversion rate',
      'Repeat purchase rate and subscription opt-in share',
    ],
    outOfScope: [
      'Custom formula blending per individual order in v1',
      'Offline retail kiosk hardware integration',
      'Complex tiered loyalty points marketplace',
    ],
    mvpMustHave: [
      'Interactive Scent Quiz translating preferences into matched picks',
      'Revamped Wishlist designed for easy revisit and quick add-to-bag',
      'Smart replenishment notification trigger logic',
      'Flexible subscription / auto-replenishment checkout option',
    ],
    postMvpNext: [
      'Discovery sample-set to full-bottle credit loop',
      'Seasonal scent rotation suggestions inside subscriptions',
      'Gift-finder flow for occasions and recipients',
    ],
  },
  'job-app': {
    id: 'job-app',
    productTitle: 'Job App (Native · All States)',
    docLabel: 'One-Page PRD & MVP',
    objective:
      'Provide a unified, mobile-first native job finding experience across all states paired with a subscription-based AI Interviewer module for structured interview readiness.',
    targetUsers:
      'Job seekers across all states searching via mobile, subscribers preparing with AI mock interviews, and recruiters seeking structured screening signals.',
    userStories: [
      'As a candidate, I want fast mobile-first job discovery and simple applications across states so that I can apply without friction.',
      'As a subscriber, I want role-specific AI mock interviews with structured feedback so that I can practise before real interviews.',
      'As a reviewer, I want consistent evaluation criteria paired with human oversight so that assessments stay fair and reliable.',
    ],
    successMetrics: [
      'Onboarding completion to first job application rate',
      'Free-to-subscription conversion on the AI Interviewer module',
      'Mock interview session completion and repeat usage rate',
    ],
    outOfScope: [
      'Full ATS / payroll suite replacement for employers in v1',
      'Autonomous final hiring decisions without human review',
      'Live multi-panel video conferencing built from scratch',
    ],
    mvpMustHave: [
      'End-to-end native onboarding, profile setup, and job discovery',
      'One-tap / streamlined mobile application flow across states',
      'Subscription gate and paywall UX for the AI Interviewer module',
      'Live AI Interviewer question generation + rubric-based feedback',
    ],
    postMvpNext: [
      'Regional language interview practice and prompts',
      'Voice-mode live mock interviews inside the native app',
      'Recruiter-facing shortlisted assessment summaries',
    ],
  },
  'ai-interviewer': {
    id: 'ai-interviewer',
    productTitle: 'AI Interviewer (Subscription Module)',
    docLabel: 'One-Page PRD & MVP',
    objective:
      'Deliver structured, consistent, role-specific interview practice and evaluation feedback as a subscription module inside the native Job App—with human review in the loop.',
    targetUsers:
      'Job App subscribers preparing for interviews across roles and experience levels, plus recruiters reviewing structured assessment outputs.',
    userStories: [
      'As a candidate, I want realistic questions matched to my target role and level so that my practice reflects real screening.',
      'As a candidate, I want clear strengths and actionable improvement tips so that I know exactly how to sharpen my answers.',
      'As a reviewer, I want transparent evaluation hints and human oversight so that AI outputs support rather than replace judgement.',
    ],
    successMetrics: [
      'Question generation latency and successful completion rate',
      'Answer submission to structured feedback completion rate',
      'User helpfulness rating on evaluation feedback',
    ],
    outOfScope: [
      'Automated hire/reject decisions without human sign-off',
      'Psychometric personality profiling',
      'Storing raw user prompts indefinitely on servers',
    ],
    mvpMustHave: [
      'Role and experience-level selector for prompt framing',
      'Live AI question generation with competency hints',
      'Structured JSON evaluation (score 1–5, strengths, improvements)',
      'Clear human-review disclaimer on every evaluation',
    ],
    postMvpNext: [
      'Multi-question session transcripts and progress trends',
      'Follow-up probing questions based on previous answers',
      'Exportable practice summary for mentors/recruiters',
    ],
  },
  'ai-studio': {
    id: 'ai-studio',
    productTitle: 'AI Studio (Personalisation Preview)',
    docLabel: 'One-Page PRD & MVP',
    objective:
      'Enable users to turn a rough product idea, audience, and tone into a tailored, refined concept preview—moving beyond generic static outputs.',
    targetUsers:
      'Product managers, founders, and brand teams exploring personalised messaging, layouts, and interactive preview drafts.',
    userStories: [
      'As a creator, I want to specify target audience and tone so that the generated preview matches my intended positioning.',
      'As a user, I want to refine an output with quick follow-up instructions so that I can iterate rapidly without starting over.',
      'As a reviewer, I want a short rationale explaining why choices were made so that I can evaluate alignment quickly.',
    ],
    successMetrics: [
      'Preview generation completion rate',
      'Refinement iteration rate per session',
      'Copy/export acceptance rate of generated drafts',
    ],
    outOfScope: [
      'Automated production code deployment from preview cards',
      'Multi-user real-time collaborative canvas in v1',
      'Permanent server-side storage of user drafts',
    ],
    mvpMustHave: [
      'Structured input form (product idea, target audience, brand tone)',
      'Live AI concept preview card with headline, tagline, highlights, and CTA',
      'One-step refinement loop applying user feedback to the concept',
      'Personalisation rationale summary explaining tone/audience fit',
    ],
    postMvpNext: [
      'Side-by-side A/B tone comparisons',
      'Preset templates for D2C, B2C, and B2B launch pages',
      'Direct export to slide or PRD draft formats',
    ],
  },
};
