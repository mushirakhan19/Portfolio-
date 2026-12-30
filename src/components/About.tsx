import { SITE_PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="reveal border-t border-[#E5E7EB] bg-[#F1F5F9]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="text-[13px] font-medium text-[#2563EB]">About Me</p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
          >
            Clarity before complexity.
          </h2>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-5 text-[16px] leading-[1.75] text-[#334155] max-w-[64ch] sm:text-[17px]">
            {SITE_PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {SITE_PROFILE.focusAreas.map((area, index) => (
              <div
                key={area.title}
                className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <span className="tabular-nums text-[12px] text-[#2563EB] sm:col-span-1">
                  0{index + 1}
                </span>
                <h3 className="font-display text-[20px] font-normal text-[#1F2937] sm:col-span-4">
                  {area.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#334155] sm:col-span-7">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
