export type ZariyahSectionId =
  | 'overview'
  | 'problem'
  | 'prioritisation'
  | 'voice-of-customer'
  | 'decisions'
  | 'experience'
  | 'metrics'
  | 'impact'
  | 'learnings';

export interface ZariyahNavItem {
  id: ZariyahSectionId;
  label: string;
}

export interface ZariyahProblemBlock {
  id: 'customer-struggles' | 'journey-friction' | 'business-importance' | 'supporting-evidence';
  number: string;
  title: string;
  prompt: string;
  defaultPlaceholder: string;
}

export interface ZariyahPrioritisationFactor {
  id: 'customer-impact' | 'business-impact' | 'frequency' | 'opportunity' | 'feasibility';
  label: string;
  guidingQuestion: string;
  defaultAssessment: string;
}

export interface ZariyahCustomerQuote {
  id: string;
  userLabel: string;
  quote: string;
  source: string;
  problemIndicated: string;
  resultingInsight: string;
  isPlaceholder: boolean;
}

export interface ZariyahDecisionRow {
  id: string;
  area: string;
  customerProblem: string;
  researchInsight: string;
  productDecision: string;
  featureChange: string;
  successMetric: string;
}

export interface ZariyahScreenshotView {
  id: 'home' | 'discovery' | 'wishlist' | 'insights';
  tabLabel: string;
  title: string;
  urlLabel: string;
  liveImage: string;
  liveAlt: string;
  caption: string;
  verifiedHighlights: readonly string[];
  beforePlaceholderPrompt: string;
}

export interface ZariyahJourneyStep {
  step: string;
  title: string;
  detail: string;
}

export interface ZariyahMetricRow {
  id: string;
  name: string;
  definition: string;
  baseline: string;
  postLaunch: string;
  period: string;
  source: string;
}

export interface ZariyahImpactBucket {
  id: 'verified' | 'qualitative' | 'opportunities' | 'experiments';
  label: string;
  statusNote: string;
  tone: 'evidence' | 'forward';
  items: readonly string[];
}

export interface ZariyahLearningItem {
  id: string;
  area: string;
  reflection: string;
}

export interface ZariyahRiceInputs {
  reach: string;
  impact: string;
  confidence: string;
  effort: string;
}

export type ImpactEffortQuadrant =
  | 'unassigned'
  | 'quick-win'
  | 'major-project'
  | 'fill-in'
  | 'reconsider';

export const ZARIYAH_META = {
  title: 'Zariyah — Improving Jewellery Product Discovery & Wishlist Experience',
  category: 'D2C | Jewellery E-commerce | Product Discovery',
  projectType: 'Professional client project',
  role: 'Associate Product Manager',
  liveUrl: 'https://d2-c-jewellery-case-study.vercel.app/',
  liveDomainLabel: 'd2-c-jewellery-case-study.vercel.app',
  overviewSummary:
    'Zariyah is a D2C jewellery e-commerce experience focused on Smart Wishlist and personalised product discovery. The live product brings together category and occasion browsing, preference-led recommendations, organised wishlist collections, price-drop savings cues, restock alerts, and a device-local shopping insights view.',
  scope:
    'Product discovery flows, shopping preference capture, recommendation surfaces, wishlist organisation and return-intent interactions, plus requirement documentation supporting design and engineering execution.',
  responsibilities: [
    'Supported product discovery and requirement gathering across jewellery browsing and wishlist journeys.',
    'Translated business requirements into structured PRDs, user stories, and clear acceptance criteria.',
    'Collaborated with UI/UX designers and developers during review, handoff, and feature execution.',
    'Helped prioritise core discovery and wishlist capabilities against user value and delivery feasibility.',
  ],
  disclaimer:
    'Features and live screenshots reflect the deployed Zariyah product. Customer quotes, problem evidence, prioritisation scores, and performance metrics are kept as editable placeholders until verified data is added.',
} as const;

export const ZARIYAH_NAV_ITEMS: readonly ZariyahNavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'prioritisation', label: 'Prioritisation' },
  { id: 'voice-of-customer', label: 'Voice of Customer' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'experience', label: 'Experience' },
  { id: 'metrics', label: 'Metrics' },
  { id: 'impact', label: 'Impact' },
  { id: 'learnings', label: 'Learnings' },
];

export const ZARIYAH_PROBLEM_BLOCKS: readonly ZariyahProblemBlock[] = [
  {
    id: 'customer-struggles',
    number: '01',
    title: 'What customers were struggling with',
    prompt: 'Document verified customer pain points observed during browsing, saving, and revisiting jewellery.',
    defaultPlaceholder:
      'Placeholder — add verified customer pain points from interviews, usability sessions, or product reviews explaining what shoppers struggled with when discovering or revisiting jewellery pieces.',
  },
  {
    id: 'journey-friction',
    number: '02',
    title: 'Where the shopping journey had friction',
    prompt: 'Pinpoint the exact drop-off or hesitation steps in discovery, wishlist management, or moving to bag.',
    defaultPlaceholder:
      'Placeholder — document specific friction points observed between landing on the storefront, browsing categories or occasions, saving items to the wishlist, comparing options, and adding to bag.',
  },
  {
    id: 'business-importance',
    number: '03',
    title: 'Why the issue mattered to the business',
    prompt: 'Connect the customer problem to repeat visits, product discovery depth, conversion, or retention.',
    defaultPlaceholder:
      'Placeholder — capture the business rationale agreed with stakeholders (for example, lost purchase intent when saved jewellery cannot be organised or revisited easily) without citing unverified revenue figures.',
  },
  {
    id: 'supporting-evidence',
    number: '04',
    title: 'What evidence supported prioritising this problem',
    prompt: 'List the qualitative or quantitative sources reviewed before locking the product scope.',
    defaultPlaceholder:
      'Placeholder — link or summarise the actual evidence used (analytics exports, session recordings, support logs, competitor audits, or stakeholder discovery notes).',
  },
];

export const ZARIYAH_PRIORITISATION_FACTORS: readonly ZariyahPrioritisationFactor[] = [
  {
    id: 'customer-impact',
    label: 'Customer impact',
    guidingQuestion: 'How strongly does resolving this improve browsing clarity, saving, and revisiting confidence?',
    defaultAssessment: 'To be assessed with verified user research.',
  },
  {
    id: 'business-impact',
    label: 'Business impact',
    guidingQuestion: 'How directly does this support wishlist-to-cart progression and repeat discovery?',
    defaultAssessment: 'To be aligned against baseline funnel metrics.',
  },
  {
    id: 'frequency',
    label: 'Frequency of the issue',
    guidingQuestion: 'How often do shoppers encounter discovery or wishlist friction across sessions?',
    defaultAssessment: 'Pending session / analytics count.',
  },
  {
    id: 'opportunity',
    label: 'Potential improvement opportunity',
    guidingQuestion: 'How meaningful is the gap between the baseline experience and the intended journey?',
    defaultAssessment: 'To be validated against baseline benchmarks.',
  },
  {
    id: 'feasibility',
    label: 'Development feasibility',
    guidingQuestion: 'Can the first release ship cleanly using structured catalogue rules and client state?',
    defaultAssessment: 'To be sized with engineering (story points or person-weeks).',
  },
];

export const ZARIYAH_DEFAULT_QUOTES: readonly ZariyahCustomerQuote[] = [
  {
    id: 'quote-1',
    userLabel: 'Anonymised Shopper A',
    quote: 'Placeholder — paste verbatim customer quote from an interview, survey response, or verified review.',
    source: 'To be added (e.g. Interview / Review / Support log)',
    problemIndicated: 'To be tagged after reviewing the verified quote.',
    resultingInsight: 'To be documented as the actionable takeaway.',
    isPlaceholder: true,
  },
  {
    id: 'quote-2',
    userLabel: 'Anonymised Shopper B',
    quote: 'Placeholder — paste verbatim customer quote describing wishlist saving, organising, or return-visit behaviour.',
    source: 'To be added (e.g. Usability session / Post-purchase survey)',
    problemIndicated: 'To be tagged after reviewing the verified quote.',
    resultingInsight: 'To be documented as the actionable takeaway.',
    isPlaceholder: true,
  },
  {
    id: 'quote-3',
    userLabel: 'Anonymised Shopper C',
    quote: 'Placeholder — paste verbatim customer quote highlighting discovery by occasion, price sensitivity, or restock interest.',
    source: 'To be added (e.g. On-site feedback / WhatsApp / Support ticket)',
    problemIndicated: 'To be tagged after reviewing the verified quote.',
    resultingInsight: 'To be documented as the actionable takeaway.',
    isPlaceholder: true,
  },
];

export const ZARIYAH_DECISIONS: readonly ZariyahDecisionRow[] = [
  {
    id: 'discovery-entry',
    area: 'Category & Occasion Discovery',
    customerProblem:
      'Placeholder — confirm whether shoppers struggled to narrow the catalogue by jewellery type or wearing occasion.',
    researchInsight:
      'Jewellery selection often starts with context (wedding, office, daily wear) rather than SKU name alone. Verify against shopper interviews.',
    productDecision:
      'Expose multi-path browsing directly from the storefront home across search, category, and occasion entry points.',
    featureChange:
      'Search bar ("Search jewellery, styles, or occasions"), Shop by Category (Earrings, Necklaces, Rings, Bracelets), and Discover by Occasion (Wedding, Party Wear, Office Wear, Daily Wear, Festive Collection).',
    successMetric: 'Product discovery click-through rate',
  },
  {
    id: 'rule-based-recs',
    area: 'Preference-Led Recommendations',
    customerProblem:
      'Placeholder — confirm whether shoppers found generic catalogue ordering overwhelming or irrelevant.',
    researchInsight:
      'Capturing explicit style preferences alongside wishlist and browsing signals enables transparent picks without requiring heavy ML infrastructure.',
    productDecision:
      'Introduce a rule-based Recommended for You section paired with editable shopping preferences.',
    featureChange:
      'Set Preferences / Personalise picks flow feeding a Recommended for You shelf with quick wishlist save and add-to-bag controls.',
    successMetric: 'Product discovery click-through rate & product page-to-add-to-cart conversion',
  },
  {
    id: 'wishlist-collections',
    area: 'Structured Wishlist Collections',
    customerProblem:
      'Placeholder — confirm whether flat saved lists made comparing and revisiting shortlisted pieces difficult.',
    researchInsight:
      'Separating saved jewellery by occasion or intent reduces clutter when returning to evaluate finalists.',
    productDecision:
      'Turn the wishlist into an organised workspace with custom collections, filters, sorting, and direct bag actions.',
    featureChange:
      'My Wishlist with custom collection tabs (All Saved, Wedding, Daily Wear, Party Wear), + New Collection, Move to collection dropdown, Sort by (Newest first, Price Low–High, High–Low), Category filter, Share Wishlist, and direct Add to Bag.',
    successMetric: 'Wishlist revisit rate & wishlist-to-cart conversion',
  },
  {
    id: 'return-intent-cues',
    area: 'Price-Drop & Restock Cues',
    customerProblem:
      'Placeholder — confirm whether shoppers lost track of price changes or out-of-stock favourites.',
    researchInsight:
      'Surfacing value changes and restock opt-ins directly on product and wishlist cards gives shoppers concrete reasons to return.',
    productDecision:
      'Add clear price-drop savings displays and an out-of-stock Notify me action directly inside browsing and wishlist flows.',
    featureChange:
      'Strikethrough pricing with savings callouts on eligible pieces, Notify me restock button on out-of-stock items, and a Notifications panel in top navigation.',
    successMetric: 'Wishlist-to-purchase conversion & wishlist revisit rate',
  },
  {
    id: 'shopping-insights',
    area: 'Device-Local Shopping Insights',
    customerProblem:
      'Placeholder — confirm whether shoppers wanted a quick recap of what they recently explored or saved.',
    researchInsight:
      'A consolidated summary of recent browsing activity keeps discovery momentum intact across a shopping session.',
    productDecision:
      'Provide a dedicated Shopping Insights view summarising device-local saved and explored patterns.',
    featureChange:
      'Shopping Insights page displaying Saved pieces, Recently viewed, Collections, Restock alerts, Most Explored Categories, Explored Occasions, Your Collections, and Recently Viewed.',
    successMetric: 'Wishlist addition rate & overall purchase conversion',
  },
];

export const ZARIYAH_SCREENSHOT_VIEWS: readonly ZariyahScreenshotView[] = [
  {
    id: 'home',
    tabLabel: 'Home & Discovery',
    title: 'Multi-path storefront entry & occasion browsing',
    urlLabel: 'd2-c-jewellery-case-study.vercel.app',
    liveImage: '/src/assets/images/zariyah_home_live.png',
    liveAlt: 'Live Zariyah storefront home showing search bar, category tiles, and occasion browsing.',
    caption: 'Live capture of the Zariyah storefront showing search, Explore Collection, Set Preferences, categories, and occasions.',
    verifiedHighlights: [
      'Top navigation with Home, Collection, Wishlist, Insights, Notifications, Shopping preferences, and Bag.',
      'Search bar targeting jewellery, styles, or occasions.',
      'Shop by Category (Earrings, Necklaces, Rings, Bracelets) and Discover by Occasion (Wedding, Party Wear, Office Wear, Daily Wear, Festive Collection).',
    ],
    beforePlaceholderPrompt:
      'Upload or reference the pre-redesign storefront homepage screenshot to enable a side-by-side baseline comparison.',
  },
  {
    id: 'discovery',
    tabLabel: 'Recommended & Collection',
    title: 'Personalised picks & curated catalogue cards',
    urlLabel: 'd2-c-jewellery-case-study.vercel.app · Collection',
    liveImage: '/src/assets/images/zariyah_discovery_live.png',
    liveAlt: 'Live Zariyah Recommended for You shelf and Curated Collection product cards with wishlist toggles and price-drop indicators.',
    caption: 'Live capture showing rule-based Recommended for You picks and the Curated Collection with wishlist toggles, savings callouts, and restock cues.',
    verifiedHighlights: [
      'Recommended for You section powered by wishlist, browsing history, and style preferences with a Personalise picks trigger.',
      'Product cards with quick wishlist toggle, Add to Bag action, and price-drop savings indicators.',
      'Out-of-stock pieces display a Notify me restock alert button instead of a dead end.',
    ],
    beforePlaceholderPrompt:
      'Upload or reference the previous collection or product listing page to compare card density and discovery cues.',
  },
  {
    id: 'wishlist',
    tabLabel: 'My Wishlist',
    title: 'Collection-based wishlist workspace',
    urlLabel: 'd2-c-jewellery-case-study.vercel.app · Wishlist',
    liveImage: '/src/assets/images/zariyah_wishlist_live.png',
    liveAlt: 'Live Zariyah My Wishlist view showing two saved pieces, custom collection tabs, sorting, category filtering, move dropdown, and add to bag button.',
    caption: 'Live capture of a populated My Wishlist view with custom collections, filters, sorting, share action, and direct move-to-bag controls.',
    verifiedHighlights: [
      'Custom collection tabs (All Saved, Wedding, Daily Wear, Party Wear) plus + New Collection creation and Share Wishlist action.',
      'Sort by (Newest first, Price: Low to High, Price: High to Low) and Category filter (All, Earrings, Necklaces, Rings, Bracelets).',
      'Per-item Move to collection selector, price-drop savings display, direct Add to Bag, and remove action.',
    ],
    beforePlaceholderPrompt:
      'Upload or reference the baseline wishlist view (for example, a flat uncategorised saved list) for direct comparison.',
  },
  {
    id: 'insights',
    tabLabel: 'Shopping Insights',
    title: 'Device-local browsing & saved summary',
    urlLabel: 'd2-c-jewellery-case-study.vercel.app · Insights',
    liveImage: '/src/assets/images/zariyah_insights_live.png',
    liveAlt: 'Live Zariyah Shopping Insights screen displaying saved pieces, recently viewed items, collections, restock alerts, explored categories, and occasions.',
    caption: 'Live capture of Shopping Insights summarising a shopper’s device-local activity across saved pieces, categories, and occasions.',
    verifiedHighlights: [
      'Summary counters for Saved pieces, Recently viewed, Collections, and Restock alerts (device-local state).',
      'Visual breakdown of Most Explored Categories and Explored Occasions.',
      'Quick access to Your Collections and Recently Viewed jewellery items.',
    ],
    beforePlaceholderPrompt:
      'Note whether a prior browsing summary existed, or mark this as a net-new capability introduced in the updated experience.',
  },
];

export const ZARIYAH_EXISTING_JOURNEY: readonly ZariyahJourneyStep[] = [
  {
    step: '01',
    title: 'Entry & broad browsing',
    detail: 'Placeholder — document how shoppers previously entered the storefront and navigated product listings.',
  },
  {
    step: '02',
    title: 'Evaluating options',
    detail: 'Placeholder — capture where users lost context or struggled to filter by occasion, price, or preference.',
  },
  {
    step: '03',
    title: 'Saving for later',
    detail: 'Placeholder — note limitations of the prior wishlist flow (e.g., whether items lacked collections, filters, or restock states).',
  },
  {
    step: '04',
    title: 'Returning & purchasing',
    detail: 'Placeholder — describe friction between revisiting saved jewellery and moving a piece into the shopping bag.',
  },
];

export const ZARIYAH_UPDATED_JOURNEY: readonly ZariyahJourneyStep[] = [
  {
    step: '01',
    title: 'Guided discovery entry',
    detail: 'Shoppers start via search, category tiles (Earrings, Necklaces, Rings, Bracelets), occasion tiles, or Set Preferences.',
  },
  {
    step: '02',
    title: 'Relevant shortlist cues',
    detail: 'Recommended for You surfaces picks using wishlist, browsing, and preference signals alongside price-drop callouts and Notify me states.',
  },
  {
    step: '03',
    title: 'Organised wishlist workspace',
    detail: 'Saved pieces move into custom collections (Wedding, Daily Wear, Party Wear, or new ones) with sort, category filter, and share controls.',
  },
  {
    step: '04',
    title: 'Continuity & bag progression',
    detail: 'Shopping Insights and Notifications recap saved pieces and activity, while direct Add to Bag buttons shorten the step to purchase.',
  },
];

export const ZARIYAH_UX_NOTES = {
  wishlistInteractions: [
    'Save or remove items directly from discovery shelves and Curated Collection cards.',
    'Organise pieces across default and user-created collections using Move to collection dropdowns and + New Collection.',
    'Narrow saved lists by category or sort by newest first, price low to high, or price high to low.',
    'Share Wishlist link and move items directly into the Bag without navigating away.',
  ],
  discoveryInteractions: [
    'Search across jewellery names, styles, or wearing occasions from the storefront header area.',
    'Browse directly via Shop by Category or Discover by Occasion shelves.',
    'Adjust style preferences through Set Preferences / Personalise picks to tune Recommended for You.',
    'Spot eligible price-drop savings and register restock interest with Notify me on out-of-stock cards.',
  ],
  keyUxChanges: [
    'Unified navigation connecting Home, Collection, Wishlist, Insights, Notifications, Shopping preferences, and Bag.',
    'Clearer differentiation between active Add to Bag items and out-of-stock Notify me items.',
    'Collection-level organisation replacing an unsorted flat saved list.',
    'Device-local Shopping Insights view connecting recently viewed items back to wishlist collections.',
  ],
  productRequirements: [
    'State model handling collections, category filters, sorting order, restock subscriptions, and bag counts consistently across views.',
    'Graceful empty states for unpopulated wishlists and device-local persistence clarity (noting prototype scope vs. account-synced production).',
    'Rule-based recommendation logic referencing saved items, recently viewed items, and explicit shopping preferences.',
    'Instrumentation readiness: define clear event tracking hooks for discovery clicks, preference updates, wishlist adds/moves, restock opt-ins, and wishlist-to-bag transfers before measuring post-launch impact.',
  ],
} as const;

export const ZARIYAH_DEFAULT_METRICS: readonly ZariyahMetricRow[] = [
  {
    id: 'wishlist-addition-rate',
    name: 'Wishlist addition rate',
    definition: 'Sessions or product views that result in at least one item saved to the wishlist.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
  {
    id: 'wishlist-revisit-rate',
    name: 'Wishlist revisit rate',
    definition: 'Share of users who saved an item and returned to open My Wishlist in a subsequent visit.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
  {
    id: 'wishlist-to-cart',
    name: 'Wishlist-to-cart conversion',
    definition: 'Percentage of wishlisted items moved directly to the shopping bag via Add to Bag.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
  {
    id: 'wishlist-to-purchase',
    name: 'Wishlist-to-purchase conversion',
    definition: 'Percentage of wishlisted items that convert into a completed order.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
  {
    id: 'discovery-ctr',
    name: 'Product discovery click-through rate',
    definition: 'Clicks from category, occasion, search, or Recommended for You shelves into product views.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
  {
    id: 'pdp-to-atc',
    name: 'Product page-to-add-to-cart conversion',
    definition: 'Share of product views that progress to adding the piece to the shopping bag.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
  {
    id: 'overall-purchase-conversion',
    name: 'Overall purchase conversion',
    definition: 'Completed orders divided by total qualified storefront sessions.',
    baseline: '',
    postLaunch: '',
    period: '',
    source: '',
  },
];

export const ZARIYAH_IMPACT_BUCKETS: readonly ZariyahImpactBucket[] = [
  {
    id: 'verified',
    label: 'Verified outcomes',
    statusNote: 'Evidence required',
    tone: 'evidence',
    items: [
      'Delivered a working Smart Wishlist & Personalised Discovery experience accessible on the live Zariyah site.',
      'Placeholder — add verified post-launch metric deltas only after completing the agreed measurement window and validating analytics sources.',
    ],
  },
  {
    id: 'qualitative',
    label: 'Qualitative feedback',
    statusNote: 'Pending customer input',
    tone: 'evidence',
    items: [
      'Placeholder — summarise recurring themes from post-release interviews, usability checks, or support conversations once collected.',
      'Placeholder — include notable stakeholder review feedback separate from end-customer evidence.',
    ],
  },
  {
    id: 'opportunities',
    label: 'Proposed improvement opportunities',
    statusNote: 'Next-iteration ideas',
    tone: 'forward',
    items: [
      'Connect wishlist collections, restock alerts, and shopping preferences to authenticated cross-device accounts instead of device-local state.',
      'Add explicit "why this was recommended" explanations on Recommended for You cards to increase shopper trust.',
      'Instrument full funnel events (discovery shelf click → wishlist save → collection move → add to bag → purchase) for clean attribution.',
    ],
  },
  {
    id: 'experiments',
    label: 'Future experiments',
    statusNote: 'To test (not shipped results)',
    tone: 'forward',
    items: [
      'Test occasion-first recommendation ordering vs. category-first ordering on storefront discovery click-through rate.',
      'Test collection prompts on save (quick picker vs. silent save to All Saved) on wishlist organisation and revisit rate.',
      'Test price-drop and restock notification delivery cadence across email/WhatsApp once backend triggers are integrated.',
    ],
  },
];

export const ZARIYAH_LEARNINGS: readonly ZariyahLearningItem[] = [
  {
    id: 'customer-behaviour',
    area: 'Customer shopping behaviour',
    reflection:
      'Jewellery purchases often involve multi-session comparison and occasion planning rather than single-visit impulse buying. Designing for continuity matters as much as the initial browse.',
  },
  {
    id: 'product-discovery',
    area: 'Product discovery',
    reflection:
      'Giving shoppers distinct entry paths — search, category, occasion, and explicit preferences — accommodates both goal-directed buyers and exploratory browsers without relying on opaque algorithms.',
  },
  {
    id: 'wishlist-engagement',
    area: 'Wishlist engagement',
    reflection:
      'A flat saved list quickly becomes passive storage. Structuring it with collections, filters, sorting, price-drop visibility, and restock alerts keeps intent organised and actionable.',
  },
  {
    id: 'feature-prioritisation',
    area: 'Feature prioritisation',
    reflection:
      'Keeping early recommendations rule-based and state local lowers build risk while validating core workflows before investing in heavy backend personalisation or automated messaging.',
  },
  {
    id: 'ux-business-balance',
    area: 'Balancing UX and business outcomes',
    reflection:
      'Return-intent cues such as savings indicators and Notify me actions serve customers genuinely while aligning with business conversion goals — provided they remain honest and uncluttered.',
  },
  {
    id: 'measuring-success',
    area: 'Measuring product success',
    reflection:
      'Defining the exact numerator, denominator, baseline window, and event source up front prevents vanity metrics and ensures product decisions can be evaluated credibly after launch.',
  },
];

export const ZARIYAH_QUADRANT_OPTIONS: readonly {
  id: ImpactEffortQuadrant;
  label: string;
  description: string;
}[] = [
  {
    id: 'quick-win',
    label: 'High Impact · Low Effort',
    description: 'Prioritise first once verified reach and engineering estimate confirm quick value.',
  },
  {
    id: 'major-project',
    label: 'High Impact · High Effort',
    description: 'Phase into scoped milestones with clear validation checkpoints.',
  },
  {
    id: 'fill-in',
    label: 'Lower Impact · Low Effort',
    description: 'Bundle only if capacity remains after higher-impact customer problems.',
  },
  {
    id: 'reconsider',
    label: 'Lower Impact · High Effort',
    description: 'Defer or cut until stronger customer evidence emerges.',
  },
];
