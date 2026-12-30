import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCT_APPROACH } from '../data/portfolio';
import { clampStageIndex } from '../utils/portfolio';

export function ProductApproach() {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = clampStageIndex(activeIndex, PRODUCT_APPROACH.length);
  const activeStage = PRODUCT_APPROACH[safeIndex];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="reveal border-t border-[#E5E7EB] bg-[#F8F9FA] py-16 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-[68ch]">
          <p className="text-[13px] font-medium text-[#2563EB]">My Product Approach</p>
          <h2
            id="approach-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
          >
            Structured from Problem to Launch
          </h2>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] leading-[1.6] text-[#334155] sm:text-[15px]">
            {PRODUCT_APPROACH.map((stage, index) => (
              <span key={stage.id} className="inline-flex items-center gap-2">
                <span className={index === safeIndex ? 'font-medium text-[#2563EB]' : ''}>
                  {stage.title}
                </span>
                {index < PRODUCT_APPROACH.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                )}
              </span>
            ))}
          </p>
        </div>

        {/* Six-stage interactive grid */}
        <ol
          aria-label="Product approach stages"
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCT_APPROACH.map((stage, index) => {
            const isSelected = index === safeIndex;
            return (
              <li key={stage.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isSelected}
                  className={`flex h-full w-full flex-col rounded-lg border p-6 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-[#2563EB] bg-white shadow-[0_6px_24px_-12px_rgba(37,99,235,0.22)]'
                      : 'border-[#E5E7EB] bg-[#F1F5F9]/45 hover:border-[#CBD5E1] hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="tabular-nums text-[12px] font-medium text-[#2563EB]">
                      Stage {stage.step}
                    </span>
                    {isSelected && (
                      <span className="text-[12px] font-medium text-[#2563EB]">
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-[22px] font-normal tracking-[-0.015em] text-[#1F2937]">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#334155]">
                    {stage.focus}
                  </p>

                  <p className="mt-auto pt-5 text-[12px] text-[#64748B]">
                    Focus: <span className="text-[#1F2937]">{stage.deliverable}</span>
                  </p>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Active Stage Summary Strip */}
        <div
          aria-live="polite"
          className="mt-8 flex flex-col justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-[12px] text-[#64748B]">
              Currently viewing stage {activeStage.step} of {PRODUCT_APPROACH.length}
            </p>
            <p className="mt-1 text-[15px] text-[#1F2937]">
              <span className="font-medium">{activeStage.title}:</span>{' '}
              <span className="text-[#334155]">{activeStage.deliverable}</span>
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setActiveIndex(clampStageIndex(safeIndex - 1, PRODUCT_APPROACH.length))}
              disabled={safeIndex === 0}
              className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#CBD5E1] px-4 py-2 text-[13px] font-medium text-[#1F2937] transition-colors hover:border-[#1F2937] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous Stage
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(clampStageIndex(safeIndex + 1, PRODUCT_APPROACH.length))}
              disabled={safeIndex === PRODUCT_APPROACH.length - 1}
              className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#2563EB] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next Stage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
