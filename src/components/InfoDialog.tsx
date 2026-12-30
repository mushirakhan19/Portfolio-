import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ContactLinkItem, ProjectItem } from '../data/portfolio';
import type { EditablePrototypeLink } from '../data/caseStudies';
import type { ConnectOption } from '../data/sections';
import { getProjectMetadata, hasLiveWebsite } from '../utils/portfolio';

export type DialogState =
  | { type: 'project'; project: ProjectItem }
  | { type: 'placeholder'; link: ContactLinkItem }
  | { type: 'prototype'; link: EditablePrototypeLink }
  | { type: 'connect'; option: ConnectOption }
  | null;

interface InfoDialogProps {
  state: DialogState;
  onClose: () => void;
}

export function InfoDialog({ state, onClose }: InfoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (state) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [state]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="info-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-[520px] rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-0 text-[#1F2937] shadow-2xl"
    >
      {state?.type === 'project' && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] text-[#64748B]">
                {getProjectMetadata(state.project)}
              </p>
              <h2
                id="info-dialog-title"
                className="mt-1.5 font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]"
              >
                {state.project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#334155] transition-colors hover:bg-[#EFF6FF] hover:text-[#1F2937]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
            {state.project.summary}
          </p>

          <div className="mt-6 rounded-lg border border-[#E5E7EB] bg-white p-4">
            <p className="text-[13px] font-medium text-[#1F2937]">
              Case study available
            </p>
            <p className="mt-1 text-[13px] leading-[1.6] text-[#334155]">
              This overview introduces {state.project.title}. Open the dedicated case study from Selected Work to explore the full product breakdown.
            </p>
          </div>

          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#CBD5E1] px-5 py-2.5 text-[14px] font-medium text-[#1F2937] transition-colors hover:border-[#1F2937]"
            >
              Close
            </button>
            {hasLiveWebsite(state.project) && (
              <a
                href={state.project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}

      {state?.type === 'placeholder' && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] text-[#2563EB]">Editable Placeholder</p>
              <h2
                id="info-dialog-title"
                className="mt-1.5 font-display text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]"
              >
                {state.link.label} link not added yet
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#334155] transition-colors hover:bg-[#EFF6FF] hover:text-[#1F2937]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
            This slot currently holds the placeholder value{' '}
            <span className="font-medium text-[#1F2937]">
              {state.link.displayValue}
            </span>
            . Replace it with your live {state.link.label.toLowerCase()} URL when you are ready to publish.
          </p>

          <div className="mt-6 rounded-lg border border-[#E5E7EB] bg-white p-4 text-[13px] leading-[1.6] text-[#334155]">
            Update <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">CONTACT_LINKS</code> inside{' '}
            <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">src/data/portfolio.ts</code>{' '}
            and set <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">isPlaceholder: false</code>.
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#2563EB] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {state?.type === 'prototype' && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] text-[#2563EB]">Editable Prototype URL</p>
              <h2
                id="info-dialog-title"
                className="mt-1.5 font-display text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]"
              >
                Figma Prototype Link
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#334155] transition-colors hover:bg-[#EFF6FF] hover:text-[#1F2937]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
            This button is ready for your live Figma prototype link. It currently holds the placeholder{' '}
            <span className="font-medium text-[#1F2937]">
              {state.link.displayValue}
            </span>
            .
          </p>

          <div className="mt-6 rounded-lg border border-[#E5E7EB] bg-white p-4 text-[13px] leading-[1.6] text-[#334155]">
            Paste your public Figma prototype URL into{' '}
            <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">CAMPUSNEST_PROTOTYPE_LINK.href</code>{' '}
            inside <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">src/data/caseStudies.ts</code>{' '}
            and set <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">isPlaceholder: false</code>.
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#2563EB] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {state?.type === 'connect' && (
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[12px] text-[#2563EB]">Editable Contact Link</p>
              <h2
                id="info-dialog-title"
                className="mt-1.5 font-display text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[#1F2937]"
              >
                {state.option.id === 'github'
                  ? 'GitHub'
                  : state.option.id === 'linkedin'
                    ? 'LinkedIn'
                    : state.option.id === 'email'
                      ? 'Email'
                      : state.option.id === 'phone'
                        ? 'Phone'
                        : 'Resume'}{' '}
                link not added yet
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#334155] transition-colors hover:bg-[#EFF6FF] hover:text-[#1F2937]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#334155]">
            This slot currently holds the editable placeholder{' '}
            <span className="font-medium text-[#1F2937]">
              {state.option.displayValue}
            </span>
            . Replace it with your live{' '}
            {state.option.id === 'github'
              ? 'GitHub'
              : state.option.id === 'linkedin'
                ? 'LinkedIn'
                : state.option.id === 'phone'
                  ? 'phone'
                  : state.option.id}{' '}
            URL when ready.
          </p>

          <div className="mt-6 rounded-lg border border-[#E5E7EB] bg-white p-4 text-[13px] leading-[1.6] text-[#334155]">
            Update <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">CONNECT_OPTIONS</code>{' '}
            inside <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">src/data/sections.ts</code>{' '}
            and set <code className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[12px] text-[#1F2937]">isPlaceholder: false</code>.
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#2563EB] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
