import { ArrowUpRight } from 'lucide-react';
import { JEWELLERY_CASE_STUDY } from '../../data/caseStudies';
import { PRD_MVP_BY_ID } from '../../data/prdMvp';
import type { ProjectItem } from '../../data/portfolio';
import {
  CaseStudyBackLink,
  CaseStudyFooterPager,
  EditorialImage,
} from '../CaseStudyShared';
import { OnePagePrdMvp } from '../OnePagePrdMvp';

interface JewelleryCaseStudyProps {
  onBack: () => void;
  onSelectProject: (id: ProjectItem['id']) => void;
}

export function JewelleryCaseStudy({
  onBack,
  onSelectProject,
}: JewelleryCaseStudyProps) {
  const study = JEWELLERY_CASE_STUDY;

  return (
    <article className="bg-[#F8F9FA] text-[#1F2937]">
      {/* Compact Split Hero matching Stayscope format */}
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
                {study.problem}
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
                      .getElementById('jewellery-problem')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#CBD5E1] bg-[#F8F9FA]/60 px-7 py-3 text-[14px] font-medium text-[#1F2937] whitespace-nowrap transition-colors hover:border-[#1F2937] hover:bg-white"
                >
                  Explore Case Study
                </button>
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

      {/* Problem & My Role */}
      <section
        id="jewellery-problem"
        aria-label="Problem and role"
        className="border-b border-[#E5E7EB] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-medium text-[#2563EB]">Problem</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]">
              Balancing customer ease with business needs.
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.72] text-[#334155]">
              {study.problem}
            </p>
          </div>

          <div className="border-t border-[#E5E7EB] pt-10 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
            <p className="text-[13px] font-medium text-[#2563EB]">My Role</p>
            <h2 className="mt-2 font-display text-[clamp(1.55rem,2.5vw,2.1rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#1F2937]">
              {study.role.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#334155]">
              {study.role.summary}
            </p>
          </div>
        </div>
      </section>

      {/* My Contribution */}
      <section
        aria-labelledby="jewellery-contribution-heading"
        className="bg-[#F1F5F9]/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[60ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">My Contribution</p>
            <h2
              id="jewellery-contribution-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.14] tracking-[-0.025em] text-[#1F2937]"
            >
              From discovery to structured execution.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {study.contributions.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-lg border border-[#E5E7EB] bg-white p-6"
              >
                <span className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                  Step {item.step}
                </span>
                <h3 className="mt-3 font-display text-[19px] font-normal leading-[1.25] text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#334155]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Summary */}
      <section
        aria-labelledby="jewellery-solution-heading"
        className="border-t border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[64ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">Solution</p>
            <h2
              id="jewellery-solution-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]"
            >
              Clarity across requirements, design, and build.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
              {study.solutionSummary}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {study.solutionHighlights.map((item, idx) => (
              <div
                key={item.heading}
                className="rounded-lg border border-[#E5E7EB] bg-white p-6"
              >
                <p className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 font-display text-[20px] font-normal text-[#1F2937]">
                  {item.heading}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.62] text-[#334155]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Research */}
      <section
        aria-labelledby="jewellery-competitors-heading"
        className="border-t border-[#E5E7EB] bg-[#F1F5F9]/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#2563EB]">
              Competitive Research
            </p>
            <h2
              id="jewellery-competitors-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#1F2937]"
            >
              Benchmarking leading D2C jewellery brands.
            </h2>
            <p className="mt-3 text-[14px] leading-[1.68] text-[#334155]">
              Reviewed established online jewellery platforms to inform product discovery, clarity, and purchase journeys.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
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

      <OnePagePrdMvp data={PRD_MVP_BY_ID.jewellery} surface="white" />

      {/* Outcome */}
      <section
        aria-labelledby="jewellery-outcome-heading"
        className="border-t border-[#E5E7EB] bg-[#0F172A] py-16 text-[#F8F9FA] sm:py-20 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:px-10">
          <div className="max-w-[64ch]">
            <p className="text-[13px] font-medium text-[#60A5FA]">
              Outcome · {study.statusLabel}
            </p>
            <h2
              id="jewellery-outcome-heading"
              className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.65rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#F8F9FA]"
            >
              {study.outcome}
            </h2>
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
