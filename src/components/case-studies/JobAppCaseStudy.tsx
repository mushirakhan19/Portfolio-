import { JOB_APP_CASE_STUDY } from '../../data/caseStudies';
import { PRD_MVP_BY_ID } from '../../data/prdMvp';
import type { ProjectItem } from '../../data/portfolio';
import {
  CaseStudyBackLink,
  CaseStudyFooterPager,
  EditorialImage,
} from '../CaseStudyShared';
import { AiInterviewerDemo } from '../LiveAiDemos';
import { OnePagePrdMvp } from '../OnePagePrdMvp';

interface JobAppCaseStudyProps {
  onBack: () => void;
  onSelectProject: (id: ProjectItem['id']) => void;
}

export function JobAppCaseStudy({
  onBack,
  onSelectProject,
}: JobAppCaseStudyProps) {
  const study = JOB_APP_CASE_STUDY;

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
                {study.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('job-app-overview')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#2563EB] px-7 py-3 text-[14px] font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8]"
                >
                  Explore Overview
                </button>
                <span className="text-[13px] text-[#64748B]">
                  Native Mobile · Subscription AI Module
                </span>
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

      {/* Problem & Role */}
      <section
        id="job-app-overview"
        aria-labelledby="job-app-problem-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#2563EB]">Problem</p>
            <h2
              id="job-app-problem-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#1F2937]"
            >
              One native hiring experience across all states.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
              {study.problem}
            </p>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#2563EB]">My Role</p>
            <h3 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-normal leading-[1.2] tracking-[-0.02em] text-[#1F2937]">
              {study.role.title}
            </h3>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#334155]">
              {study.role.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Key Modules & AI Interviewer Subscription Layer */}
      <section
        aria-labelledby="job-app-highlights-heading"
        className="border-y border-[#E5E7EB] bg-[#F1F5F9]/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">
              Product Scope &amp; AI Module
            </p>
            <h2
              id="job-app-highlights-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#1F2937]"
            >
              Native mobile foundations with a subscription-based AI Interviewer.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {study.highlights.map((item) => (
              <div
                key={item.index}
                className="flex flex-col rounded-lg border border-[#E5E7EB] bg-white p-6"
              >
                <span className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-[21px] font-normal text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#334155]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section
        aria-labelledby="job-app-approach-heading"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[60ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">Approach</p>
            <h2
              id="job-app-approach-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#1F2937]"
            >
              From core discovery flows to subscription AI interviews.
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {study.approach.map((step) => (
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

      {/* Competitive Research */}
      <section
        aria-labelledby="job-app-competitors-heading"
        className="border-t border-[#E5E7EB] bg-[#F1F5F9]/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#2563EB]">
              Competitive Research
            </p>
            <h2
              id="job-app-competitors-heading"
              className="mt-2 font-display text-[clamp(1.7rem,2.8vw,2.25rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#1F2937]"
            >
              Benchmarking major job platforms.
            </h2>
            <p className="mt-3 text-[14px] leading-[1.68] text-[#334155]">
              Reviewed established job apps across listing discovery, quick-apply journeys, and mobile hiring usability.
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

      {/* Live Subscription AI Interviewer Sandbox */}
      <section
        aria-labelledby="job-app-live-ai-heading"
        className="border-t border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#2563EB]">
              Live API · Subscription AI Module
            </p>
            <h2
              id="job-app-live-ai-heading"
              className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#1F2937]"
            >
              Try the live AI Interviewer.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.68] text-[#334155]">
              Experience the question-generation and structured evaluation workflow powered by a live server-side AI API.
            </p>
          </div>

          <div className="mt-8">
            <AiInterviewerDemo compact />
          </div>
        </div>
      </section>

      <OnePagePrdMvp data={PRD_MVP_BY_ID['job-app']} surface="subtle" />

      {/* Outcome */}
      <section
        aria-labelledby="job-app-outcome-heading"
        className="border-t border-[#E5E7EB] bg-[#0F172A] py-16 text-[#F8F9FA] sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[66ch]">
            <p className="text-[13px] font-medium text-[#60A5FA]">
              Outcome · {study.statusLabel}
            </p>
            <h2
              id="job-app-outcome-heading"
              className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.55rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#F8F9FA]"
            >
              {study.outcome}
            </h2>
            <p className="mt-3 text-[14px] text-[#CBD5E1]">
              Visual previews remain confidential to respect brand privacy agreements.
            </p>
          </div>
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
