import { useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { RESUME_PDF_URL, SITE_PROFILE } from '../data/portfolio';

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="mx-auto max-w-[1200px] px-5 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:px-10 lg:pt-16 lg:pb-28"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Typographic hierarchy and CTAs */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="mb-6 flex flex-col gap-0.5 text-[14px] text-[#334155] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5">
            <span className="font-medium text-[#1F2937]">{SITE_PROFILE.role}</span>
            <span aria-hidden="true" className="hidden text-[#2563EB] sm:inline">
              ·
            </span>
            <span>{SITE_PROFILE.specialisation}</span>
          </div>

          <h1 className="font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.08] tracking-[-0.03em] text-[#1F2937] max-w-[18ch]">
            {SITE_PROFILE.headline}
          </h1>

          <p className="mt-7 max-w-[54ch] text-[16px] leading-[1.7] text-[#334155] sm:text-[17px]">
            {SITE_PROFILE.description}
          </p>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-7 py-3 text-[14px] font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1D4ED8]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#CBD5E1] bg-transparent px-7 py-3 text-[14px] font-medium text-[#1F2937] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#1F2937] hover:bg-[#EFF6FF]/60"
            >
              Contact Me
            </a>
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 px-2 text-[14px] font-medium text-[#2563EB] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1D4ED8]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>View CV</span>
            </a>
          </div>

          <div className="mt-12 border-t border-[#E5E7EB] pt-6 sm:mt-14">
            <p className="text-[13px] text-[#64748B]">
              <span>{SITE_PROFILE.name}</span>
              <span aria-hidden="true" className="mx-2.5 text-[#2563EB]">
                —
              </span>
              <span>Product discovery, prototyping &amp; MVP launches</span>
            </p>
          </div>
        </div>

        {/* Right column: Compact executive product studio visual */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] w-full max-w-[460px] overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#EFF6FF] lg:ml-auto lg:max-h-[285px]">
            {!imageError ? (
              <img
                src={SITE_PROFILE.heroImage}
                alt={SITE_PROFILE.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#F1F5F9] via-[#DBEAFE] to-[#BFDBFE] p-6">
                <p className="font-display text-xl text-[#1F2937]">
                  {SITE_PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-[#334155]">{SITE_PROFILE.role}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
