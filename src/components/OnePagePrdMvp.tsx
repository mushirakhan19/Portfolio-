import type { PrdMvpData } from '../data/prdMvp';

interface OnePagePrdMvpProps {
  data: PrdMvpData;
  variant?: 'section' | 'embedded';
  surface?: 'white' | 'subtle';
}

function PrdMvpBody({ data }: { data: PrdMvpData }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: One-Page PRD */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E7EB] pb-4">
          <p className="text-[12px] font-medium text-[#2563EB]">One-Page PRD</p>
          <span className="text-[12px] text-[#64748B]">{data.productTitle}</span>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <h3 className="text-[12px] font-medium tracking-[0.04em] text-[#64748B] uppercase">
              Objective
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#1F2937]">
              {data.objective}
            </p>
          </div>

          <div className="border-t border-[#E5E7EB] pt-5">
            <h3 className="text-[12px] font-medium tracking-[0.04em] text-[#64748B] uppercase">
              Target Users
            </h3>
            <p className="mt-1.5 text-[14px] leading-[1.65] text-[#334155]">
              {data.targetUsers}
            </p>
          </div>

          <div className="border-t border-[#E5E7EB] pt-5">
            <h3 className="text-[12px] font-medium tracking-[0.04em] text-[#64748B] uppercase">
              Core User Stories
            </h3>
            <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[#334155]">
              {data.userStories.map((story, idx) => (
                <li key={story} className="flex items-baseline gap-3">
                  <span className="tabular-nums text-[11px] font-medium text-[#2563EB] shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{story}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2">
            <div>
              <h3 className="text-[12px] font-medium tracking-[0.04em] text-[#64748B] uppercase">
                Metrics to Track
              </h3>
              <ul className="mt-2 space-y-1.5 text-[13.5px] leading-[1.55] text-[#334155]">
                {data.successMetrics.map((metric) => (
                  <li key={metric} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium tracking-[0.04em] text-[#64748B] uppercase">
                Out of Scope (v1)
              </h3>
              <ul className="mt-2 space-y-1.5 text-[13.5px] leading-[1.55] text-[#64748B]">
                {data.outOfScope.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CBD5E1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Right: MVP Scope */}
      <div className="flex flex-col gap-5 lg:col-span-5">
        <div className="rounded-xl border border-[#2563EB]/30 bg-white p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-medium text-[#2563EB]">In MVP (P0)</p>
            <span className="tabular-nums text-[11px] font-medium text-[#64748B]">
              {data.mvpMustHave.length} items
            </span>
          </div>
          <h3 className="mt-2 font-display text-[22px] font-normal leading-[1.2] text-[#1F2937]">
            Essential v1 Scope
          </h3>
          <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#334155]">
            {data.mvpMustHave.map((item, idx) => (
              <li key={item} className="flex items-baseline gap-3">
                <span className="tabular-nums text-[11px] font-medium text-[#2563EB] shrink-0">
                  P0·{idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-medium text-[#64748B]">Post-MVP (v1.1+)</p>
            <span className="tabular-nums text-[11px] font-medium text-[#64748B]">
              {data.postMvpNext.length} items
            </span>
          </div>
          <h3 className="mt-2 font-display text-[20px] font-normal leading-[1.2] text-[#1F2937]">
            Next Iterations
          </h3>
          <ul className="mt-4 space-y-2 text-[13.5px] leading-[1.6] text-[#334155]">
            {data.postMvpNext.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#94A3B8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function OnePagePrdMvp({
  data,
  variant = 'section',
  surface = 'white',
}: OnePagePrdMvpProps) {
  if (variant === 'embedded') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-[12px] font-medium text-[#2563EB]">{data.docLabel}</p>
          <span className="text-[12px] text-[#64748B]">
            Qualitative KPIs only · No fabricated launch numbers
          </span>
        </div>
        <PrdMvpBody data={data} />
      </div>
    );
  }

  const bgClass = surface === 'subtle' ? 'bg-[#F1F5F9]/70' : 'bg-[#F8F9FA]';

  return (
    <section
      aria-labelledby={`${data.id}-prd-heading`}
      className={`border-t border-[#E5E7EB] ${bgClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[66ch]">
          <p className="text-[13px] font-medium text-[#2563EB]">
            One-Page PRD &amp; MVP
          </p>
          <h2
            id={`${data.id}-prd-heading`}
            className="mt-2 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.025em] text-[#1F2937]"
          >
            Focused requirements and prioritised v1 scope.
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.68] text-[#334155]">
            Concise problem framing, target users, core stories, metrics to track, and MVP boundaries guiding execution.
          </p>
        </div>

        <div className="mt-10">
          <PrdMvpBody data={data} />
        </div>
      </div>
    </section>
  );
}
