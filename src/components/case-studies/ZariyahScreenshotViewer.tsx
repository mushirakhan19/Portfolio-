import { useEffect, useRef, useState } from 'react';
import { Expand, ImagePlus, Trash2, X } from 'lucide-react';
import {
  ZARIYAH_SCREENSHOT_VIEWS,
  type ZariyahScreenshotView,
} from '../../data/zariyahCaseStudy';
import { isValidImageFileType } from '../../utils/zariyah';

interface ZariyahScreenshotViewerProps {
  beforeImages: Record<string, string>;
  onUploadBeforeImage: (viewId: string, dataUrl: string) => void;
  onRemoveBeforeImage: (viewId: string) => void;
}

export function ZariyahScreenshotViewer({
  beforeImages,
  onUploadBeforeImage,
  onRemoveBeforeImage,
}: ZariyahScreenshotViewerProps) {
  const [activeId, setActiveId] = useState<ZariyahScreenshotView['id']>('wishlist');
  const [layoutMode, setLayoutMode] = useState<'compare' | 'gallery'>('compare');
  const [zoomed, setZoomed] = useState<{ src: string; title: string; caption: string } | null>(
    null,
  );
  const [uploadError, setUploadError] = useState<string>('');
  const [erroredLive, setErroredLive] = useState<Record<string, boolean>>({});
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeView =
    ZARIYAH_SCREENSHOT_VIEWS.find((view) => view.id === activeId) ??
    ZARIYAH_SCREENSHOT_VIEWS[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (zoomed && !dialog.open) {
      dialog.showModal();
    } else if (!zoomed && dialog.open) {
      dialog.close();
    }
  }, [zoomed]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!isValidImageFileType(file.type)) {
      setUploadError('Please select a PNG, JPG, WebP, or GIF screenshot.');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadError('Please use an image smaller than 4 MB.');
      return;
    }

    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadBeforeImage(activeView.id, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const activeBeforeImage = beforeImages[activeView.id];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#E2DFD9] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Live Zariyah product screens"
          className="flex flex-wrap gap-x-6 gap-y-2"
        >
          {ZARIYAH_SCREENSHOT_VIEWS.map((view) => {
            const isSelected = view.id === activeId && layoutMode === 'compare';
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(view.id);
                  setLayoutMode('compare');
                  setUploadError('');
                }}
                className={`relative min-h-[38px] pb-1.5 text-[14px] transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'font-medium text-[#141216] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#141216]'
                    : 'text-[#6A645E] hover:text-[#141216]'
                }`}
              >
                {view.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 text-[13px]">
          <button
            type="button"
            onClick={() => setLayoutMode('compare')}
            className={`min-h-[34px] transition-colors ${
              layoutMode === 'compare'
                ? 'font-medium text-[#141216] underline underline-offset-4'
                : 'text-[#6A645E] hover:text-[#141216]'
            }`}
          >
            Before / After
          </button>
          <span aria-hidden="true" className="text-[#CBC5BC]">
            |
          </span>
          <button
            type="button"
            onClick={() => setLayoutMode('gallery')}
            className={`min-h-[34px] transition-colors ${
              layoutMode === 'gallery'
                ? 'font-medium text-[#141216] underline underline-offset-4'
                : 'text-[#6A645E] hover:text-[#141216]'
            }`}
          >
            All 4 live screens
          </button>
        </div>
      </div>

      {layoutMode === 'compare' ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-[22px] font-normal text-[#141216] sm:text-[24px]">
              {activeView.title}
            </h3>
            <p className="text-[12px] text-[#6A645E]">{activeView.urlLabel}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Before placeholder / uploaded baseline */}
            <figure className="lg:col-span-6 flex flex-col">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
                  Before — Baseline Slot
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5C4673] transition-colors hover:text-[#141216]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeBeforeImage ? 'Replace' : 'Add screenshot'}</span>
                  </button>
                  {activeBeforeImage ? (
                    <button
                      type="button"
                      onClick={() => onRemoveBeforeImage(activeView.id)}
                      className="inline-flex items-center gap-1 text-[12px] text-[#6A645E] transition-colors hover:text-[#141216]"
                      aria-label={`Remove before screenshot for ${activeView.tabLabel}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  ) : null}
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Upload before-state screenshot"
              />

              <div className="overflow-hidden border border-[#DCD7CE] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] bg-[#F4F1EC] px-3.5 py-2 text-[11px] text-[#6A645E]">
                  <span className="truncate">Baseline reference · {activeView.tabLabel}</span>
                  <span className="shrink-0 pl-3 font-medium text-[#6A645E]">
                    {activeBeforeImage ? 'Uploaded' : 'Placeholder'}
                  </span>
                </div>

                {activeBeforeImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomed({
                        src: activeBeforeImage,
                        title: `Before — ${activeView.tabLabel}`,
                        caption: 'Uploaded baseline reference screenshot (stored locally in your browser).',
                      })
                    }
                    className="group relative block w-full text-left"
                  >
                    <img
                      src={activeBeforeImage}
                      alt={`Before state screenshot for ${activeView.tabLabel}`}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 border border-[#DCD7CE] bg-[#FAF9F7]/95 px-2 py-1 text-[11px] font-medium text-[#141216] opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-3 w-3" aria-hidden="true" />
                      <span>Inspect</span>
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-[#F4F1EC]/65 px-6 text-center">
                    <ImagePlus className="h-5 w-5 text-[#6A645E]" aria-hidden="true" />
                    <p className="mt-3 text-[14px] font-medium text-[#141216]">
                      Pre-update screenshot placeholder
                    </p>
                    <p className="mt-1.5 max-w-[36ch] text-[13px] leading-[1.55] text-[#6A645E]">
                      {activeView.beforePlaceholderPrompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-4 inline-flex min-h-[36px] items-center border border-[#141216] bg-[#FFFFFF] px-3.5 py-1.5 text-[12px] font-medium text-[#141216] transition-colors hover:bg-[#141216] hover:text-[#FAF9F7]"
                    >
                      Upload baseline image
                    </button>
                  </div>
                )}
              </div>

              {uploadError ? (
                <p role="alert" className="mt-2 text-[12px] text-[#8B2D2D]">
                  {uploadError}
                </p>
              ) : (
                <figcaption className="mt-2.5 text-[12px] leading-[1.5] text-[#6A645E]">
                  No fabricated before-state mockup is shown. Uploaded images remain local to this browser session.
                </figcaption>
              )}
            </figure>

            {/* After: Verified live product screenshot */}
            <figure className="lg:col-span-6 flex flex-col">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#141216]">
                  After — Live Product Capture
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setZoomed({
                      src: activeView.liveImage,
                      title: `Live Capture — ${activeView.tabLabel}`,
                      caption: activeView.caption,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5C4673] transition-colors hover:text-[#141216]"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open full view</span>
                </button>
              </div>

              <div className="overflow-hidden border border-[#DCD7CE] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] bg-[#F4F1EC] px-3.5 py-2 text-[11px] text-[#6A645E]">
                  <span className="truncate">{activeView.urlLabel}</span>
                  <span className="shrink-0 pl-3 font-medium text-[#141216]">Live capture</span>
                </div>
                {erroredLive[activeView.id] ? (
                  <div className="flex aspect-[16/10] items-center justify-center bg-[#F4F1EC] px-6 text-center text-[13px] text-[#6A645E]">
                    Live screenshot unavailable right now.
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomed({
                        src: activeView.liveImage,
                        title: `Live Capture — ${activeView.tabLabel}`,
                        caption: activeView.caption,
                      })
                    }
                    className="block w-full text-left"
                  >
                    <img
                      src={activeView.liveImage}
                      alt={activeView.liveAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setErroredLive((prev) => ({ ...prev, [activeView.id]: true }))
                      }
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </button>
                )}
              </div>

              <figcaption className="mt-2.5 text-[13px] leading-[1.55] text-[#56504A]">
                {activeView.caption}
              </figcaption>
            </figure>
          </div>

          <div className="border-t border-[#E2DFD9] pt-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#6A645E]">
              Verified on this screen
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {activeView.verifiedHighlights.map((item) => (
                <li
                  key={item}
                  className="text-[13px] leading-[1.6] text-[#3E3A36]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {ZARIYAH_SCREENSHOT_VIEWS.map((view) => (
            <figure key={view.id} className="flex flex-col">
              <div className="overflow-hidden border border-[#DCD7CE] bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#E7E3DC] bg-[#F4F1EC] px-3.5 py-2 text-[11px] text-[#6A645E]">
                  <span className="truncate">{view.urlLabel}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomed({
                        src: view.liveImage,
                        title: `Live Capture — ${view.tabLabel}`,
                        caption: view.caption,
                      })
                    }
                    className="inline-flex shrink-0 items-center gap-1 pl-3 font-medium text-[#141216] hover:text-[#5C4673]"
                  >
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>Expand</span>
                  </button>
                </div>
                {erroredLive[view.id] ? (
                  <div className="flex aspect-[16/10] items-center justify-center bg-[#F4F1EC] px-6 text-center text-[13px] text-[#6A645E]">
                    Live screenshot unavailable.
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setZoomed({
                        src: view.liveImage,
                        title: `Live Capture — ${view.tabLabel}`,
                        caption: view.caption,
                      })
                    }
                    className="block w-full text-left"
                  >
                    <img
                      src={view.liveImage}
                      alt={view.liveAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setErroredLive((prev) => ({ ...prev, [view.id]: true }))
                      }
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </button>
                )}
              </div>
              <figcaption className="mt-3">
                <p className="text-[14px] font-medium text-[#141216]">{view.title}</p>
                <p className="mt-1 text-[13px] leading-[1.55] text-[#56504A]">{view.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onCancel={(event) => {
          event.preventDefault();
          setZoomed(null);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) setZoomed(null);
        }}
        aria-label={zoomed?.title ?? 'Screenshot preview'}
        className="m-auto w-[min(94vw,1120px)] max-h-[90vh] overflow-auto border border-[#DCD7CE] bg-[#FAF9F7] p-0 text-[#141216]"
      >
        {zoomed ? (
          <div>
            <div className="flex items-center justify-between border-b border-[#E2DFD9] px-5 py-3.5">
              <div>
                <p className="text-[14px] font-medium text-[#141216]">{zoomed.title}</p>
                <p className="text-[12px] text-[#6A645E]">{zoomed.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close full screenshot view"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#DCD7CE] text-[#141216] transition-colors hover:bg-[#141216] hover:text-[#FAF9F7]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#EFECE6] p-4 sm:p-6">
              <img
                src={zoomed.src}
                alt={zoomed.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[72vh] w-auto border border-[#DCD7CE] object-contain"
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
