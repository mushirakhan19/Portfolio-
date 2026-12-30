import { useState } from 'react';
import { ArrowLeft, ArrowRight, ImagePlus } from 'lucide-react';
import { SELECTED_WORK, type ProjectItem } from '../data/portfolio';
import type { EditableVisualSlot } from '../data/caseStudies';
import { getAdjacentProjects } from '../utils/portfolio';

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  darkFallback = false,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  darkFallback?: boolean;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex h-full w-full flex-col justify-end p-8 ${
          darkFallback
            ? 'bg-gradient-to-br from-[#1E293B] to-[#263348] text-[#F8F9FA]'
            : 'bg-gradient-to-br from-[#F1F5F9] to-[#E5E7EB] text-[#1F2937]'
        }`}
      >
        <p className="font-display text-2xl">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

export function EditableScreenshotFrame({
  slot,
  tone = 'light',
}: {
  slot: EditableVisualSlot;
  tone?: 'light' | 'blueprint';
}) {
  const [errored, setErrored] = useState(false);

  if (slot.imageUrl && !errored) {
    return (
      <figure className="flex flex-col">
        <div
          className={`relative ${slot.aspectClass} w-full overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#EFF6FF]`}
        >
          <img
            src={slot.imageUrl}
            alt={slot.imageAlt || slot.label}
            referrerPolicy="no-referrer"
            onError={() => setErrored(true)}
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="mt-3 text-[13px] text-[#64748B]">
          <span className="font-medium text-[#1F2937]">{slot.label}</span>
          <span aria-hidden="true" className="mx-2 text-[#2563EB]">
            ·
          </span>
          <span>{slot.caption}</span>
        </figcaption>
      </figure>
    );
  }

  const surfaceClass =
    tone === 'blueprint'
      ? 'border-[#CBD5E1] bg-[#F1F5F9]'
      : 'border-[#E5E7EB] bg-[#F8FAFC]';

  return (
    <figure className="flex flex-col">
      <div
        className={`relative flex ${slot.aspectClass} w-full flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center sm:p-8 ${surfaceClass}`}
      >
        <ImagePlus className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
        <p className="mt-3 font-display text-[19px] font-normal text-[#1F2937]">
          {slot.label}
        </p>
        <p className="mt-1.5 max-w-[38ch] text-[13px] leading-[1.55] text-[#64748B]">
          {slot.placeholderNote}
        </p>
      </div>
      <figcaption className="mt-3 text-[13px] text-[#64748B]">
        {slot.caption}
      </figcaption>
    </figure>
  );
}

export function CaseStudyBackLink({
  onBack,
  dark = false,
}: {
  onBack: () => void;
  dark?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onBack}
      className={`inline-flex min-h-[40px] items-center gap-2 text-[14px] font-medium transition-colors ${
        dark
          ? 'text-[#CBD5E1] hover:text-[#F8F9FA]'
          : 'text-[#334155] hover:text-[#1F2937]'
      }`}
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      <span>Back to Selected Work</span>
    </button>
  );
}

export function CaseStudyFooterPager({
  currentId,
  onSelectProject,
  onBackToPortfolio,
}: {
  currentId: ProjectItem['id'];
  onSelectProject: (id: ProjectItem['id']) => void;
  onBackToPortfolio: () => void;
}) {
  const adjacent = getAdjacentProjects(currentId, SELECTED_WORK);
  if (!adjacent) return null;

  return (
    <nav
      aria-label="Case study pagination"
      className="border-t border-[#E5E7EB] bg-[#F8F9FA]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:items-center">
          <button
            type="button"
            onClick={() => onSelectProject(adjacent.prev.id)}
            className="group flex flex-col items-start text-left transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#64748B]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>Previous Case Study</span>
            </span>
            <span className="mt-1.5 font-display text-[22px] text-[#1F2937] group-hover:text-[#2563EB]">
              {adjacent.prev.title}
            </span>
            <span className="text-[13px] text-[#64748B]">{adjacent.prev.category}</span>
          </button>

          <div className="flex sm:justify-center">
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#CBD5E1] px-5 py-2.5 text-[13px] font-medium text-[#1F2937] whitespace-nowrap transition-colors hover:border-[#1F2937] hover:bg-[#EFF6FF]/60"
            >
              All Selected Work
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(adjacent.next.id)}
            className="group flex flex-col items-start text-left sm:items-end sm:text-right transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#64748B]">
              <span>Next Case Study</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-1.5 font-display text-[22px] text-[#1F2937] group-hover:text-[#2563EB]">
              {adjacent.next.title}
            </span>
            <span className="text-[13px] text-[#64748B]">{adjacent.next.category}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
