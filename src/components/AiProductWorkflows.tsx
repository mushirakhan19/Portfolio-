import { useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { PRD_MVP_BY_ID } from '../data/prdMvp';
import {
  AI_PRODUCT_WORKFLOWS,
  type AiWorkflowProject,
} from '../data/sections';
import { AiInterviewerDemo, AiStudioDemo } from './LiveAiDemos';
import { OnePagePrdMvp } from './OnePagePrdMvp';

type CardTab = 'live' | 'prd';

function WorkflowCard({ project }: { project: AiWorkflowProject }) {
  const [selectedStep, setSelectedStep] = useState(0);
  const [activeTab, setActiveTab] = useState<CardTab>('live');
  const prdData = PRD_MVP_BY_ID[project.id];

  return (
    <article className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Product narrative & considerations */}
        <div className="flex flex-col p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#64748B]">
            <span>{project.category}</span>
            <span className="tabular-nums font-medium text-[#2563EB]">
              AI Project {project.index}
            </span>
          </div>

          <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]">
            {project.title}
          </h3>

          <div className="mt-6 border-t border-[#E5E7EB] pt-5">
            <p className="text-[12px] font-medium text-[#2563EB]">Problem</p>
            <p className="mt-1.5 text-[15px] leading-[1.68] text-[#334155]">
              {project.problem}
            </p>
          </div>

          <div className="mt-6 border-t border-[#E5E7EB] pt-5">
            <p className="text-[12px] font-medium text-[#2563EB]">
              My Product Contribution
            </p>
            <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[#1F2937]">
              {project.contributions.map((item, idx) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="tabular-nums text-[11px] text-[#2563EB]">
                    0{idx + 1}
                  </span>
                  <span className="text-[#334155]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#E5E7EB] pt-5">
            <p className="text-[12px] font-medium text-[#2563EB]">
              Key Product Considerations
            </p>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[13.5px] text-[#334155]">
              {project.considerations.map((point, idx) => (
                <span key={point} className="inline-flex items-center gap-3">
                  <span>{point.replace(/\.$/, '')}</span>
                  {idx < project.considerations.length - 1 && (
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Bottom Panel Switcher */}
          <div className="mt-8 flex flex-wrap gap-2 border-t border-[#E5E7EB] pt-5" role="tablist" aria-label={`${project.title} views`}>
            {[
              { id: 'live' as const, label: 'Live API Demo', icon: true },
              { id: 'prd' as const, label: 'One-Page PRD & MVP', icon: false },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md border px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                    selected
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB]'
                  }`}
                >
                  {tab.icon && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Always-visible Illustrative Product Workflow Flowchart */}
        <div className="flex flex-col border-t border-[#E5E7EB] bg-[#F1F5F9]/70 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-9">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[12px] font-medium text-[#2563EB]">
              Illustrative Product Workflow
            </p>
            <span className="tabular-nums text-[12px] text-[#64748B]">
              {project.workflowSteps.length} stages
            </span>
          </div>

          <ol
            aria-label={`${project.title} product workflow diagram`}
            className="mt-5 flex flex-1 flex-col justify-center"
          >
            {project.workflowSteps.map((step, idx) => {
              const isSelected = idx === selectedStep;
              return (
                <li key={step} className="flex flex-col items-stretch">
                  <button
                    type="button"
                    onClick={() => setSelectedStep(idx)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[46px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[#2563EB] bg-white shadow-[0_4px_16px_-10px_rgba(37,99,235,0.24)]'
                        : 'border-[#E5E7EB] bg-[#F8F9FA]/90 hover:border-[#CBD5E1] hover:bg-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="tabular-nums text-[11px] font-medium text-[#2563EB]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-[13.5px] ${
                          isSelected
                            ? 'font-medium text-[#1F2937]'
                            : 'text-[#334155]'
                        }`}
                      >
                        {step}
                      </span>
                    </span>
                    {isSelected && (
                      <span className="text-[11px] font-medium text-[#2563EB] shrink-0">
                        Active
                      </span>
                    )}
                  </button>

                  {idx < project.workflowSteps.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex h-6 items-center justify-center"
                    >
                      <ArrowDown className="h-3.5 w-3.5 text-[#2563EB]" />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <p className="mt-5 border-t border-[#E5E7EB] pt-4 text-[12px] leading-[1.55] text-[#64748B]">
            {project.workflowNote}
          </p>
        </div>
      </div>

      {/* Expanded Bottom Panel: Live API Demo or One-Page PRD & MVP */}
      <div className="border-t border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
        {activeTab === 'live' ? (
          project.id === 'ai-interviewer' ? <AiInterviewerDemo /> : <AiStudioDemo />
        ) : (
          <OnePagePrdMvp data={prdData} variant="embedded" />
        )}
      </div>
    </article>
  );
}

export function AiProductWorkflows() {
  const { heading, subtitle, projects, toolsHeading, tools, toolsNote } =
    AI_PRODUCT_WORKFLOWS;

  return (
    <section
      id="ai-workflows"
      aria-labelledby="ai-workflows-heading"
      className="reveal border-t border-[#E5E7EB] bg-[#F1F5F9]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-[68ch]">
          <p className="text-[13px] font-medium text-[#2563EB]">
            AI Product Workflows
          </p>
          <h2
            id="ai-workflows-heading"
            className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#1F2937]"
          >
            {heading}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
            {subtitle}
          </p>
        </div>

        {/* Two AI Project Workflow Cards */}
        <div className="mt-12 space-y-8 lg:space-y-10">
          {projects.map((project) => (
            <WorkflowCard key={project.id} project={project} />
          ))}
        </div>

        {/* AI Tools I Work With */}
        <div className="mt-16 border-t border-[#E5E7EB] pt-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-baseline">
            <div className="lg:col-span-4">
              <h3 className="font-display text-[22px] font-normal text-[#1F2937]">
                {toolsHeading}
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] font-medium text-[#1F2937]">
                {tools.map((tool, idx) => (
                  <span key={tool} className="inline-flex items-center gap-4">
                    <span>{tool}</span>
                    {idx < tools.length - 1 && (
                      <span aria-hidden="true" className="text-[#CBD5E1]">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </p>
              <p className="mt-3 max-w-[60ch] text-[14px] leading-[1.65] text-[#334155]">
                {toolsNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
