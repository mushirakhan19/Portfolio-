import { useEffect, useState } from 'react';
import { ArrowUpRight, Pencil, RotateCcw } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolio';
import {
  ZARIYAH_DECISIONS,
  ZARIYAH_DEFAULT_METRICS,
  ZARIYAH_DEFAULT_QUOTES,
  ZARIYAH_EXISTING_JOURNEY,
  ZARIYAH_IMPACT_BUCKETS,
  ZARIYAH_LEARNINGS,
  ZARIYAH_META,
  ZARIYAH_NAV_ITEMS,
  ZARIYAH_PRIORITISATION_FACTORS,
  ZARIYAH_PROBLEM_BLOCKS,
  ZARIYAH_UPDATED_JOURNEY,
  ZARIYAH_UX_NOTES,
  type ImpactEffortQuadrant,
  type ZariyahCustomerQuote,
  type ZariyahMetricRow,
  type ZariyahRiceInputs,
  type ZariyahSectionId,
} from '../../data/zariyahCaseStudy';
import { getSafeExternalHref, updateMetricField } from '../../utils/zariyah';
import { CaseStudyBackLink, CaseStudyFooterPager } from '../CaseStudyShared';
import {
  ZariyahMetricsTable,
  ZariyahPrioritisationSection,
  ZariyahVoiceOfCustomer,
} from './ZariyahInteractiveSections';
import { ZariyahScreenshotViewer } from './ZariyahScreenshotViewer';

interface ZariyahPersistedState {
  problemNotes: Record<string, string>;
  prioritisationFactors: Record<string, string>;
  riceInputs: ZariyahRiceInputs;
  quadrant: ImpactEffortQuadrant;
  quotes: ZariyahCustomerQuote[];
  metrics: ZariyahMetricRow[];
}

const STORAGE_KEY = 'zariyah-case-study-v1';

function buildDefaultState(): ZariyahPersistedState {
  const problemNotes: Record<string, string> = {};
  for (const block of ZARIYAH_PROBLEM_BLOCKS) {
    problemNotes[block.id] = block.defaultPlaceholder;
  }

  const prioritisationFactors: Record<string, string> = {};
  for (const factor of ZARIYAH_PRIORITISATION_FACTORS) {
    prioritisationFactors[factor.id] = factor.defaultAssessment;
  }

  return {
    problemNotes,
    prioritisationFactors,
    riceInputs: { reach: '', impact: '', confidence: '', effort: '' },
    quadrant: 'unassigned',
    quotes: ZARIYAH_DEFAULT_QUOTES.map((q) => ({ ...q })),
    metrics: ZARIYAH_DEFAULT_METRICS.map((m) => ({ ...m })),
  };
}

function loadPersistedState(): ZariyahPersistedState {
  const fallback = buildDefaultState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ZariyahPersistedState>;

    return {
      problemNotes: { ...fallback.problemNotes, ...(parsed.problemNotes ?? {}) },
      prioritisationFactors: {
        ...fallback.prioritisationFactors,
        ...(parsed.prioritisationFactors ?? {}),
      },
      riceInputs: { ...fallback.riceInputs, ...(parsed.riceInputs ?? {}) },
      quadrant: parsed.quadrant ?? fallback.quadrant,
      quotes:
        Array.isArray(parsed.quotes) && parsed.quotes.length === fallback.quotes.length
          ? parsed.quotes
          : fallback.quotes,
      metrics:
        Array.isArray(parsed.metrics) && parsed.metrics.length === fallback.metrics.length
          ? parsed.metrics
          : fallback.metrics,
    };
  } catch {
    return fallback;
  }
}

export function ZariyahCaseStudy({
  onBack,
  onSelectProject,
}: {
  onBack: () => void;
  onSelectProject: (id: ProjectItem['id']) => void;
}) {
  const [state, setState] = useState<ZariyahPersistedState>(() => loadPersistedState());
  const [editingProblem, setEditingProblem] = useState(false);
  const [beforeImages, setBeforeImages] = useState<Record<string, string>>({});
  const [heroImageError, setHeroImageError] = useState(false);
  const [activeNav, setActiveNav] = useState<ZariyahSectionId>('overview');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors safely so UI remains responsive.
    }
  }, [state]);

  const scrollToSection = (id: ZariyahSectionId) => {
    setActiveNav(id);
    const el = document.getElementById(`zariyah-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const liveHref = getSafeExternalHref(ZARIYAH_META.liveUrl);

  const hasCustomProblems = ZARIYAH_PROBLEM_BLOCKS.some(
    (block) => state.problemNotes[block.id] !== block.defaultPlaceholder,
  );

  return (
    <article className="bg-[#FAF9F7] text-[#141216]">
      {/* 1. PROJECT OVERVIEW */}
      <header
        id="zariyah-overview"
        className="border-b border-[#E2DFD9] bg-[#FAF9F7]"
      >
        <div className="mx-auto max-w-[1200px] px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16 lg:px-10">
          <CaseStudyBackLink onBack={onBack} />

          <div className="mt-7 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
                {ZARIYAH_META.category}
              </p>
              <h1 className="mt-4 font-display text-[36px] leading-[1.1] font-normal tracking-[-0.025em] text-[#141216] sm:text-[46px] lg:text-[48px]">
                {ZARIYAH_META.title}
              </h1>
              <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.68] text-[#56504A]">
                {ZARIYAH_META.overviewSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                {liveHref ? (
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 bg-[#141216] px-5 py-2.5 text-[14px] font-medium text-[#FAF9F7] transition-colors hover:bg-[#5C4673]"
                  >
                    <span>Visit Live Product</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => scrollToSection('experience')}
                  className="inline-flex min-h-[44px] items-center border border-[#CBC5BC] px-5 py-2.5 text-[14px] font-medium text-[#141216] transition-colors hover:border-[#141216]"
                >
                  Jump to Live Screens
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden border border-[#DCD7CE] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] bg-[#F4F1EC] px-3.5 py-2 text-[11px] text-[#6A645E]">
                  <span className="truncate">{ZARIYAH_META.liveDomainLabel}</span>
                  <span className="shrink-0 pl-3 font-medium text-[#141216]">Live UI</span>
                </div>
                {heroImageError ? (
                  <div className="flex aspect-[16/10] items-center justify-center bg-[#F4F1EC] px-6 text-center text-[13px] text-[#6A645E]">
                    Zariyah storefront preview
                  </div>
                ) : (
                  <img
                    src="/src/assets/images/zariyah_home_live.png"
                    alt="Live Zariyah storefront homepage with search, categories, and occasion discovery."
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                )}
              </figure>
            </div>
          </div>

          {/* Metadata strip */}
          <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-[#DCD7CE] pt-7 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                Project type
              </dt>
              <dd className="mt-1.5 text-[14px] font-medium text-[#141216]">
                {ZARIYAH_META.projectType}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                My role
              </dt>
              <dd className="mt-1.5 text-[14px] font-medium text-[#141216]">
                {ZARIYAH_META.role}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                Live product
              </dt>
              <dd className="mt-1.5 text-[14px]">
                {liveHref ? (
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#5C4673] underline decoration-[#CBC5BC] underline-offset-4 hover:text-[#141216]"
                  >
                    <span>{ZARIYAH_META.liveDomainLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-[#56504A]">Unavailable</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                Focus area
              </dt>
              <dd className="mt-1.5 text-[14px] text-[#141216]">
                Smart Wishlist & Discovery
              </dd>
            </div>
          </dl>

          {/* Scope & Responsibilities */}
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E7E3DC] pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                Project scope
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#3E3A36]">
                {ZARIYAH_META.scope}
              </p>
            </div>
            <div className="lg:col-span-7">
              <h2 className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                My responsibilities
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ZARIYAH_META.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="border-t border-[#E7E3DC] pt-3 text-[14px] leading-[1.6] text-[#3E3A36]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-8 border-t border-[#E7E3DC] pt-5 text-[12px] leading-[1.6] text-[#6A645E]">
            <span className="font-medium text-[#141216]">Evidence note:</span>{' '}
            {ZARIYAH_META.disclaimer}
          </p>
        </div>
      </header>

      {/* In-page section index (buttons keep #/work/jewellery route hash intact) */}
      <nav
        aria-label="Case study sections"
        className="border-b border-[#E2DFD9] bg-[#F4F1EC]"
      >
        <div className="mx-auto flex max-w-[1200px] items-center gap-x-6 gap-y-2 overflow-x-auto px-5 py-3 sm:px-8 lg:px-10">
          {ZARIYAH_NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`shrink-0 py-1 text-[13px] transition-colors whitespace-nowrap ${
                activeNav === item.id
                  ? 'font-medium text-[#141216] underline underline-offset-4'
                  : 'text-[#6A645E] hover:text-[#141216]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 2. THE PROBLEM */}
      <section
        id="zariyah-problem"
        className="border-b border-[#E2DFD9] bg-[#FAF9F7]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[66ch]">
              <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
                02 — The Problem
              </p>
              <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
                Defining the real friction behind wishlist & discovery
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
                Each area below separates verified discovery inputs so no customer complaints or business losses are invented. Replace these editable placeholders with documented findings.
              </p>
            </div>
            <div className="flex items-center gap-4">
              {hasCustomProblems ? (
                <button
                  type="button"
                  onClick={() => {
                    const resetNotes: Record<string, string> = {};
                    for (const b of ZARIYAH_PROBLEM_BLOCKS) {
                      resetNotes[b.id] = b.defaultPlaceholder;
                    }
                    setState((prev) => ({ ...prev, problemNotes: resetNotes }));
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1.5 text-[12px] text-[#6A645E] hover:text-[#141216]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setEditingProblem((prev) => !prev)}
                className="inline-flex min-h-[34px] items-center gap-1.5 text-[13px] font-medium text-[#5C4673] transition-colors hover:text-[#141216]"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{editingProblem ? 'Done editing' : 'Edit placeholders'}</span>
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#141216] pt-8 md:grid-cols-2">
            {ZARIYAH_PROBLEM_BLOCKS.map((block) => {
              const currentText =
                state.problemNotes[block.id] ?? block.defaultPlaceholder;
              const isDefault = currentText === block.defaultPlaceholder;
              return (
                <div
                  key={block.id}
                  className="flex flex-col border-b border-[#E7E3DC] pb-8"
                >
                  <p className="text-[12px] font-medium tabular-nums text-[#6A645E]">
                    {block.number}
                  </p>
                  <h3 className="mt-2 font-display text-[21px] font-normal text-[#141216]">
                    {block.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#6A645E]">{block.prompt}</p>
                  {editingProblem ? (
                    <textarea
                      rows={4}
                      value={currentText}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          problemNotes: {
                            ...prev.problemNotes,
                            [block.id]: e.target.value,
                          },
                        }))
                      }
                      aria-label={block.title}
                      className="mt-4 w-full border border-[#CBC5BC] bg-[#FFFFFF] p-3 text-[14px] leading-[1.6] text-[#141216] focus:border-[#5C4673] focus:outline-none"
                    />
                  ) : (
                    <p
                      className={`mt-4 text-[15px] leading-[1.65] ${
                        isDefault ? 'italic text-[#6A645E]' : 'text-[#141216]'
                      }`}
                    >
                      {currentText}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY I PRIORITISED THIS PROBLEM */}
      <section
        id="zariyah-prioritisation"
        className="border-b border-[#E2DFD9] bg-[#F4F1EC]/55"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              03 — Why I Prioritised This Problem
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              Structured decision-making without fabricated scores
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
              How product discovery and wishlist work can be evaluated across customer impact, business impact, frequency, improvement opportunity, and engineering feasibility using RICE or Impact vs. Effort.
            </p>
          </div>

          <div className="mt-10">
            <ZariyahPrioritisationSection
              factors={state.prioritisationFactors}
              onChangeFactor={(id, value) =>
                setState((prev) => ({
                  ...prev,
                  prioritisationFactors: { ...prev.prioritisationFactors, [id]: value },
                }))
              }
              riceInputs={state.riceInputs}
              onChangeRice={(field, value) =>
                setState((prev) => ({
                  ...prev,
                  riceInputs: { ...prev.riceInputs, [field]: value },
                }))
              }
              quadrant={state.quadrant}
              onChangeQuadrant={(quadrant) =>
                setState((prev) => ({ ...prev, quadrant }))
              }
              onResetPrioritisation={() =>
                setState((prev) => ({
                  ...prev,
                  riceInputs: { reach: '', impact: '', confidence: '', effort: '' },
                  quadrant: 'unassigned',
                }))
              }
            />
          </div>
        </div>
      </section>

      {/* 4. VOICE OF THE CUSTOMER */}
      <section
        id="zariyah-voice-of-customer"
        className="border-b border-[#E2DFD9] bg-[#FAF9F7]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              04 — Voice of the Customer
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              Evidence log for verified shopper feedback
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
              Dedicated slots for real customer reviews, interview transcripts, and support quotes. No testimonials are invented or synthesised here.
            </p>
          </div>

          <div className="mt-10">
            <ZariyahVoiceOfCustomer
              quotes={state.quotes}
              onChangeQuote={(id, field, value) =>
                setState((prev) => ({
                  ...prev,
                  quotes: prev.quotes.map((q) => {
                    if (q.id !== id) return q;
                    const updated = { ...q, [field]: value };
                    const isNowPlaceholder =
                      field === 'quote'
                        ? value.trim().startsWith('Placeholder') || value.trim().length === 0
                        : q.isPlaceholder;
                    return { ...updated, isPlaceholder: isNowPlaceholder };
                  }),
                }))
              }
              onResetQuotes={() =>
                setState((prev) => ({
                  ...prev,
                  quotes: ZARIYAH_DEFAULT_QUOTES.map((q) => ({ ...q })),
                }))
              }
            />
          </div>
        </div>
      </section>

      {/* 5. PRODUCT DECISIONS */}
      <section
        id="zariyah-decisions"
        className="border-b border-[#E2DFD9] bg-[#F4F1EC]/55"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-[68ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              05 — Product Decisions
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              From problem hypothesis to shipped product change
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
              Every design and feature change below corresponds strictly to functionality verified on the live Zariyah website. Problem statements remain flagged where research logs still need to be attached.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border-t border-[#141216]">
            <table className="w-full min-w-[960px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#DCD7CE] text-[11px] uppercase tracking-[0.08em] text-[#6A645E]">
                  <th scope="col" className="w-[15%] py-3.5 pr-4 font-medium">
                    Decision area
                  </th>
                  <th scope="col" className="w-[18%] py-3.5 pr-4 font-medium">
                    Customer problem
                  </th>
                  <th scope="col" className="w-[18%] py-3.5 pr-4 font-medium">
                    Research insight
                  </th>
                  <th scope="col" className="w-[17%] py-3.5 pr-4 font-medium">
                    Product decision
                  </th>
                  <th scope="col" className="w-[20%] py-3.5 pr-4 font-medium">
                    Design / feature change (live)
                  </th>
                  <th scope="col" className="w-[12%] py-3.5 font-medium">
                    Success metric
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD7CE]">
                {ZARIYAH_DECISIONS.map((row) => (
                  <tr key={row.id} className="align-top text-[13px] leading-[1.6]">
                    <td className="py-5 pr-4 font-medium text-[#141216]">{row.area}</td>
                    <td className="py-5 pr-4 italic text-[#6A645E]">{row.customerProblem}</td>
                    <td className="py-5 pr-4 text-[#56504A]">{row.researchInsight}</td>
                    <td className="py-5 pr-4 text-[#141216]">{row.productDecision}</td>
                    <td className="py-5 pr-4 text-[#3E3A36]">{row.featureChange}</td>
                    <td className="py-5 text-[#5C4673]">{row.successMetric}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. SOLUTION & PRODUCT EXPERIENCE */}
      <section
        id="zariyah-experience"
        className="border-b border-[#E2DFD9] bg-[#FAF9F7]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-[68ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              06 — Solution & Product Experience
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              Live product captures & before-and-after comparison
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
              Real screenshots captured directly from the deployed Zariyah storefront. Switch screens to inspect the discovery, recommendation, wishlist, and insights views, or upload baseline screenshots to compare side by side.
            </p>
          </div>

          <div className="mt-10">
            <ZariyahScreenshotViewer
              beforeImages={beforeImages}
              onUploadBeforeImage={(viewId, dataUrl) =>
                setBeforeImages((prev) => ({ ...prev, [viewId]: dataUrl }))
              }
              onRemoveBeforeImage={(viewId) =>
                setBeforeImages((prev) => {
                  const next = { ...prev };
                  delete next[viewId];
                  return next;
                })
              }
            />
          </div>

          {/* Existing vs Updated User Journey */}
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#E2DFD9] pt-12 lg:grid-cols-2">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                Existing user journey (editable baseline)
              </p>
              <ol className="mt-5 divide-y divide-[#E7E3DC] border-t border-[#DCD7CE]">
                {ZARIYAH_EXISTING_JOURNEY.map((item) => (
                  <li key={item.step} className="grid grid-cols-12 gap-4 py-4">
                    <span className="col-span-2 text-[12px] font-medium tabular-nums text-[#6A645E]">
                      {item.step}
                    </span>
                    <div className="col-span-10">
                      <p className="text-[14px] font-medium text-[#141216]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.55] italic text-[#6A645E]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#141216]">
                Updated user journey (live product)
              </p>
              <ol className="mt-5 divide-y divide-[#E7E3DC] border-t border-[#141216]">
                {ZARIYAH_UPDATED_JOURNEY.map((item) => (
                  <li key={item.step} className="grid grid-cols-12 gap-4 py-4">
                    <span className="col-span-2 text-[12px] font-medium tabular-nums text-[#141216]">
                      {item.step}
                    </span>
                    <div className="col-span-10">
                      <p className="text-[14px] font-medium text-[#141216]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.55] text-[#3E3A36]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Detailed breakdown of interactions & requirements */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2DFD9] pt-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-[20px] font-normal text-[#141216]">
                Actual wishlist interactions
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[#3E3A36]">
                {ZARIYAH_UX_NOTES.wishlistInteractions.map((item) => (
                  <li key={item} className="border-t border-[#E7E3DC] pt-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[20px] font-normal text-[#141216]">
                Actual product discovery interactions
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[#3E3A36]">
                {ZARIYAH_UX_NOTES.discoveryInteractions.map((item) => (
                  <li key={item} className="border-t border-[#E7E3DC] pt-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[20px] font-normal text-[#141216]">
                Key UX changes
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[#3E3A36]">
                {ZARIYAH_UX_NOTES.keyUxChanges.map((item) => (
                  <li key={item} className="border-t border-[#E7E3DC] pt-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[20px] font-normal text-[#141216]">
                Product requirements & development considerations
              </h3>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.6] text-[#3E3A36]">
                {ZARIYAH_UX_NOTES.productRequirements.map((item) => (
                  <li key={item} className="border-t border-[#E7E3DC] pt-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRODUCT METRICS */}
      <section
        id="zariyah-metrics"
        className="border-b border-[#E2DFD9] bg-[#F4F1EC]/55"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-[68ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              07 — Product Metrics
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              Before-and-after measurement framework
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
              These seven metrics define how discovery and wishlist performance should be evaluated. All fields default to <span className="font-medium text-[#141216]">To measure</span> so target metrics are never misrepresented as achieved outcomes.
            </p>
          </div>

          <div className="mt-10">
            <ZariyahMetricsTable
              metrics={state.metrics}
              onChangeMetric={(id, field, value) =>
                setState((prev) => ({
                  ...prev,
                  metrics: updateMetricField(prev.metrics, id, field, value),
                }))
              }
              onResetMetrics={() =>
                setState((prev) => ({
                  ...prev,
                  metrics: ZARIYAH_DEFAULT_METRICS.map((m) => ({ ...m })),
                }))
              }
            />
          </div>
        </div>
      </section>

      {/* 8. PRODUCT IMPACT */}
      <section
        id="zariyah-impact"
        className="border-b border-[#E2DFD9] bg-[#FAF9F7]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              08 — Product Impact
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              Separating verified outcomes from future experiments
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#56504A]">
              Targets and hypotheses are explicitly separated from validated evidence so stakeholders can review what is proven versus what remains to be tested.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ZARIYAH_IMPACT_BUCKETS.map((bucket) => (
              <div
                key={bucket.id}
                className={`border p-6 sm:p-7 ${
                  bucket.tone === 'evidence'
                    ? 'border-[#141216] bg-[#FFFFFF]'
                    : 'border-[#DCD7CE] bg-[#F4F1EC]/70'
                }`}
              >
                <div className="border-b border-[#E7E3DC] pb-3.5">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[#6A645E]">
                    {bucket.statusNote}
                  </p>
                  <h3 className="mt-1 font-display text-[22px] font-normal text-[#141216]">
                    {bucket.label}
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-[14px] leading-[1.65] text-[#3E3A36]">
                  {bucket.items.map((item) => (
                    <li
                      key={item}
                      className={item.startsWith('Placeholder') ? 'italic text-[#6A645E]' : ''}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MY LEARNINGS */}
      <section
        id="zariyah-learnings"
        className="bg-[#FAF9F7]"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6A645E]">
              09 — My Learnings
            </p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.15] font-normal tracking-[-0.02em] text-[#141216] sm:text-[38px]">
              Reflections from building Zariyah
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#141216] pt-8 md:grid-cols-2 lg:grid-cols-3">
            {ZARIYAH_LEARNINGS.map((learning, idx) => (
              <div key={learning.id} className="flex flex-col">
                <span className="text-[12px] font-medium tabular-nums text-[#6A645E]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-[20px] font-normal text-[#141216]">
                  {learning.area}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#56504A]">
                  {learning.reflection}
                </p>
              </div>
            ))}
          </div>

          {/* Closing summary strip */}
          <div className="mt-16 flex flex-col gap-6 border-t border-[#DCD7CE] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                Live product reference
              </p>
              <p className="mt-1 text-[15px] text-[#141216]">
                Inspect the deployed Smart Wishlist & Discovery flows directly.
              </p>
            </div>
            {liveHref ? (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-[#141216] px-5 py-2.5 text-[14px] font-medium text-[#FAF9F7] transition-colors hover:bg-[#5C4673]"
              >
                <span>Open Zariyah Live</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <CaseStudyFooterPager
        currentId="jewellery"
        onSelectProject={onSelectProject}
        onBackToPortfolio={onBack}
      />
    </article>
  );
}
