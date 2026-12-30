import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SELECTED_WORK, type ProjectItem } from '../data/portfolio';
import { getProjectMetadata, hasLiveWebsite } from '../utils/portfolio';

interface SelectedWorkProps {
  onViewCaseStudy: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  onViewCaseStudy,
}: {
  project: ProjectItem;
  onViewCaseStudy: (project: ProjectItem) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const isLive = hasLiveWebsite(project);

  return (
    <article className="group flex h-full flex-col">
      {/* 4:3 Cover Visual */}
      <button
        type="button"
        onClick={() => onViewCaseStudy(project)}
        aria-label={`Read ${project.title} case study`}
        className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#EFF6FF] text-left focus-visible:outline-[#2563EB]"
      >
        {!imageError ? (
          <img
            src={project.coverImage}
            alt={project.coverAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#F1F5F9] to-[#E5E7EB] p-6">
            <span className="font-display text-2xl text-[#1F2937]">{project.title}</span>
            <span className="mt-1 text-xs text-[#334155]">{project.category}</span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-3 text-[12px] text-[#64748B]">
          <span className="truncate">{getProjectMetadata(project)}</span>
          <span className="tabular-nums shrink-0 text-[#2563EB]">{project.index}</span>
        </div>

        <h3 className="mt-2 font-display text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-[#1F2937]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-[14px] leading-[1.65] text-[#334155]">
          {project.summary}
        </p>

        {/* Actions */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#E5E7EB] pt-4">
          <button
            type="button"
            onClick={() => onViewCaseStudy(project)}
            aria-label={`View Case Study for ${project.title}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-medium text-[#2563EB] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1F2937]"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>

          {isLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live website for ${project.title} (opens in new tab)`}
              className="inline-flex min-h-[40px] items-center gap-1 text-[13px] text-[#334155] underline decoration-[#CBD5E1] underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1F2937] hover:decoration-[#1F2937]"
            >
              <span>Live Website</span>
            </a>
          ) : (
            <span className="inline-flex min-h-[40px] items-center text-[12px] text-[#64748B] whitespace-nowrap shrink-0">
              Portfolio Project
            </span>
          )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork({ onViewCaseStudy }: SelectedWorkProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="reveal border-t border-[#E5E7EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div>
          <p className="text-[13px] font-medium text-[#2563EB]">Selected Work</p>
          <h2
            id="work-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
          >
            Featured Products &amp; Concepts
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
          {SELECTED_WORK.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewCaseStudy={onViewCaseStudy}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
