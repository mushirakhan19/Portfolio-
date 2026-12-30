import {
  FileText,
  Layers,
  Search,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  PRODUCT_BUILDING_PROCESS,
  type ProcessStage,
} from '../data/sections';

function StageIcon({ icon }: { icon: ProcessStage['icon'] }) {
  const props = { className: 'h-4 w-4 text-[#2563EB]', 'aria-hidden': true as const };
  switch (icon) {
    case 'search':
      return <Search {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'file-text':
      return <FileText {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'trending-up':
      return <TrendingUp {...props} />;
  }
}

export function ProductBuildingProcess() {
  const { heading, subtitle, highlightStatement, stages } = PRODUCT_BUILDING_PROCESS;

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="reveal border-t border-[#E5E7EB] bg-[#F1F5F9]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="max-w-[66ch]">
          <p className="text-[13px] font-medium text-[#2563EB]">
            My Product Building Process
          </p>
          <h2
            id="process-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
          >
            {heading}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
            {subtitle}
          </p>
        </div>

        {/* Connected Horizontal Process Timeline (Desktop 3x2 / 6-col rail, Mobile vertical) */}
        <div className="relative mt-14">
          {/* Desktop connecting horizontal rail along top row icons */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-x-0 lg:top-[22px] lg:h-[1px] lg:bg-[#E5E7EB]"
          />

          <ol
            aria-label="Six-stage product building timeline"
            className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6 lg:gap-5"
          >
            {stages.map((stage, index) => (
              <li
                key={stage.id}
                className="group relative flex flex-col"
              >
                {/* Vertical connector line on mobile */}
                {index < stages.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[44px] left-[22px] h-[calc(100%-12px)] w-[1px] bg-[#E5E7EB] md:hidden"
                  />
                )}

                <div className="flex items-start gap-4 lg:flex-col lg:gap-4">
                  {/* Step Node */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#CBD5E1] bg-white transition-colors duration-200 group-hover:border-[#2563EB] group-hover:bg-[#EFF6FF]">
                    <StageIcon icon={stage.icon} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                      {stage.number}
                    </p>
                    <h3 className="mt-1 font-display text-[19px] font-normal leading-[1.25] tracking-[-0.015em] text-[#1F2937] lg:text-[18px]">
                      {stage.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.62] text-[#334155] lg:text-[13px]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Highlighted Key Statement */}
        <div className="mt-16 rounded-xl border border-[#E5E7EB] bg-[#F1F5F9]/75 px-6 py-9 text-center sm:px-10 sm:py-11">
          <p className="text-[12px] font-medium text-[#2563EB]">Core Principle</p>
          <p className="mx-auto mt-2.5 max-w-[28ch] font-display text-[clamp(1.6rem,3vw,2.35rem)] font-normal leading-[1.18] tracking-[-0.025em] text-[#1F2937]">
            &ldquo;{highlightStatement}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
