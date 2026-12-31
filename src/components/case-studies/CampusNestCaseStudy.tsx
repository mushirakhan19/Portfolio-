import { ArrowUpRight } from 'lucide-react';
import {
  CAMPUSNEST_CASE_STUDY,
  CAMPUSNEST_PROTOTYPE_LINK,
  type EditablePrototypeLink,
} from '../../data/caseStudies';
import { PRD_MVP_BY_ID } from '../../data/prdMvp';
import type { ProjectItem } from '../../data/portfolio';
import {
  CaseStudyBackLink,
  CaseStudyFooterPager,
  EditableScreenshotFrame,
  EditorialImage,
} from '../CaseStudyShared';
import { OnePagePrdMvp } from '../OnePagePrdMvp';

interface CampusNestCaseStudyProps {
  onBack: () => void;
  onSelectProject: (id: ProjectItem['id']) => void;
  onPrototypePlaceholderClick: (link: EditablePrototypeLink) => void;
}

export function CampusNestCaseStudy({
  onBack,
  onSelectProject,
  onPrototypePlaceholderClick,
}: CampusNestCaseStudyProps) {
  const study = CAMPUSNEST_CASE_STUDY;
  const proto = CAMPUSNEST_PROTOTYPE_LINK;


  return (
    <article className="bg-[#F8F9FA] text-[#1F2937]">
      {/* Structured Blueprint Split Hero */}
      <header className="border-b border-[#E5E7EB] bg-[#F1F5F9]">
        <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-10">
          <CaseStudyBackLink onBack={onBack} />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-[13px] text-[#334155]">
                <span className="tabular-nums text-[#2563EB]">{study.index}</span>
                <span aria-hidden="true" className="mx-2.5 text-[#CBD5E1]">
                  ·
                </span>
                <span>{study.subtitle}</span>
              </p>

              <p className="mt-2 text-[13px] font-medium text-[#2563EB]">
                {study.statusLabel}
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.06] tracking-[-0.03em] text-[#1F2937]">
                {study.title}
              </h1>

              <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.7] text-[#334155]">
                {study.statusDisclaimer}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-7 py-3 text-[14px] font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Visit Live Website</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('stayscope-problem')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#CBD5E1] bg-[#F8F9FA]/60 px-7 py-3 text-[14px] font-medium text-[#1F2937] whitespace-nowrap transition-colors hover:border-[#1F2937] hover:bg-white"
                >
                  Explore Blueprint
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#64748B]">
                <span>stayscope11.vercel.app</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  ·
                </span>
                {proto.isPlaceholder ? (
                  <button
                    type="button"
                    onClick={() => onPrototypePlaceholderClick(proto)}
                    className="underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#1F2937]"
                  >
                    {proto.label} (editable placeholder)
                  </button>
                ) : (
                  <a
                    href={proto.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:text-[#1F2937]"
                  >
                    {proto.label}
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full max-w-[430px] overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#E2E8F0] lg:ml-auto lg:max-h-[260px]">
                <EditorialImage
                  src={study.heroImage}
                  alt={study.heroImageAlt}
                  fallbackTitle={study.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Problem Breakdown Matrix */}
      <section
        id="stayscope-problem"
        aria-labelledby="stayscope-problem-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">Problem</p>
            <h2
              id="stayscope-problem-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
            >
              Friction points faced by international students.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
              {study.problem}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {study.problemAreas.map((area) => (
              <div
                key={area.index}
                className="flex flex-col rounded-lg border border-[#E5E7EB] bg-white p-6"
              >
                <span className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                  {area.index}
                </span>
                <h3 className="mt-3 font-display text-[21px] font-normal text-[#1F2937]">
                  {area.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#334155]">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* My Role & Competitive Research */}
      <section
        aria-labelledby="stayscope-role-heading"
        className="border-y border-[#E5E7EB] bg-[#F1F5F9]/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#2563EB]">My Role</p>
            <h2
              id="stayscope-role-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#1F2937]"
            >
              {study.role.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#334155]">
              {study.role.summary}
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#2563EB]">
              Competitive Research
            </p>
            <div className="mt-4 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {study.competitors.map((comp) => (
                <div
                  key={comp.name}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <h3 className="font-display text-[22px] font-normal text-[#1F2937] sm:col-span-4">
                    {comp.name}
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#334155] sm:col-span-8">
                    {comp.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section
        aria-labelledby="stayscope-approach-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[60ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">Approach</p>
            <h2
              id="stayscope-approach-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
            >
              Research, strategy, and interactive prototyping.
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {study.approachSteps.map((step) => (
              <li
                key={step.step}
                className="flex flex-col rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5"
              >
                <span className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                  Step {step.step}
                </span>
                <h3 className="mt-3 font-display text-[19px] font-normal leading-[1.25] text-[#1F2937]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[#334155]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Solution & Prototype Visuals */}
      <section
        aria-labelledby="stayscope-solution-heading"
        className="border-t border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#EFF6FF] lg:col-span-5">
              <EditorialImage
                src={study.blueprintImage}
                alt={study.blueprintImageAlt}
                fallbackTitle="Product Strategy Blueprint"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-[13px] font-medium text-[#2563EB]">Solution</p>
              <h2
                id="stayscope-solution-heading"
                className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]"
              >
                Built around transparency and confidence.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
                {study.solutionSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2">
                {study.solutionPillars.map((pillar) => (
                  <div key={pillar.index}>
                    <p className="tabular-nums text-[12px] text-[#2563EB]">
                      {pillar.index}
                    </p>
                    <h3 className="mt-1.5 font-display text-[19px] font-normal text-[#1F2937]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#334155]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {study.screenshotSlots.map((slot) => (
              <EditableScreenshotFrame key={slot.id} slot={slot} tone="blueprint" />
            ))}
          </div>
        </div>
      </section>

      {/* B2B Platform Layers */}
      <section
        aria-labelledby="stayscope-b2b-heading"
        className="border-t border-[#E5E7EB] bg-[#F1F5F9]/80 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">
              B2B Ecosystem Layers
            </p>
            <h2
              id="stayscope-b2b-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#1F2937]"
            >
              Built across supply-side onboarding and partner demand channels.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
              Alongside the student-facing experience, Stayscope defines two B2B layers connecting verified accommodation supply and external booking partners inside one ecosystem.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {study.b2bLayers.map((layer) => (
              <div
                key={layer.index}
                className="flex flex-col rounded-lg border border-[#E5E7EB] bg-white p-7"
              >
                <div className="flex items-center gap-2.5 text-[12px]">
                  <span className="tabular-nums font-medium text-[#2563EB]">
                    {layer.index}
                  </span>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <span className="font-medium text-[#2563EB]">
                    {layer.label}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-[23px] font-normal leading-[1.2] text-[#1F2937]">
                  {layer.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#334155]">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OnePagePrdMvp data={PRD_MVP_BY_ID.stayscope} surface="white" />

      {/* Outcome */}
      <section
        aria-labelledby="stayscope-outcome-heading"
        className="border-t border-[#E5E7EB] bg-[#0F172A] py-16 text-[#F8F9FA] sm:py-20 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-10">
          <div className="max-w-[64ch]">
            <p className="text-[13px] font-medium text-[#60A5FA]">
              Outcome · {study.statusLabel}
            </p>
            <h2
              id="stayscope-outcome-heading"
              className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.65rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#F8F9FA]"
            >
              {study.outcome}
            </h2>
            <p className="mt-3 text-[14px] text-[#CBD5E1]">
              Live web application available at stayscope11.vercel.app.
            </p>
          </div>

          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-md bg-[#F8F9FA] px-7 py-3 text-[14px] font-medium text-[#1F2937] whitespace-nowrap transition-colors hover:bg-[#DBEAFE]"
          >
            <span>Visit Live Website</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <CaseStudyFooterPager
        currentId={study.id}
        onSelectProject={onSelectProject}
        onBackToPortfolio={onBack}
      />
    </article>
  );
}
