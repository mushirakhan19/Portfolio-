import { Fragment, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { SITE_PROFILE } from '../data/portfolio';
import { CONNECT_OPTIONS, type ConnectOption } from '../data/sections';
import { isConnectPlaceholder } from '../utils/sections';

interface ContactProps {
  onConnectPlaceholderClick: (option: ConnectOption) => void;
  onExploreProjects: () => void;
  onNavigateSection?: (href: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'AI Product', href: '#ai-workflows' },
  { label: 'My Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
] as const;

function getOptionIcon(id: ConnectOption['id']) {
  switch (id) {
    case 'email':
      return Mail;
    case 'phone':
      return Phone;
    case 'linkedin':
      return Linkedin;
    case 'resume':
      return FileDown;
    case 'github':
      return Github;
  }
}

function getChannelLabel(id: ConnectOption['id']): string {
  switch (id) {
    case 'email':
      return 'Email';
    case 'phone':
      return 'Phone';
    case 'linkedin':
      return 'LinkedIn';
    case 'resume':
      return 'Resume';
    case 'github':
      return 'GitHub';
  }
}

export function Contact({
  onConnectPlaceholderClick,
  onExploreProjects,
  onNavigateSection,
}: ContactProps) {
  const [copiedId, setCopiedId] = useState<'email' | 'phone' | null>(null);

  const primaryOptions = CONNECT_OPTIONS.filter(
    (option) => option.id === 'email' || option.id === 'phone' || option.id === 'linkedin',
  );
  const secondaryOptions = CONNECT_OPTIONS.filter(
    (option) => option.id === 'resume' || option.id === 'github',
  );
  const socialOptions = (['email', 'phone', 'linkedin', 'github', 'resume'] as const)
    .map((id) => CONNECT_OPTIONS.find((option) => option.id === id))
    .filter((option): option is ConnectOption => Boolean(option));

  const handleCopyValue = async (id: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleFooterNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigateSection) {
      event.preventDefault();
      onNavigateSection(href);
    }
  };

  const renderCard = (option: ConnectOption) => {
    const CardIcon = getOptionIcon(option.id);
    const placeholder = isConnectPlaceholder(option);
    const isDirectHref = option.id === 'email' || option.id === 'phone';
    const isCopyable = option.id === 'email' || option.id === 'phone';
    const ActionIcon = option.id === 'resume' ? FileDown : option.id === 'phone' ? Phone : ArrowUpRight;

    const primaryBtnClasses =
      'inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#334155] bg-[#0F172A]/80 px-4 py-2 text-[13px] font-medium text-[#F8F9FA] transition-colors hover:border-[#60A5FA] hover:bg-[#263348]';

    return (
      <article
        key={option.id}
        className="flex h-full flex-col rounded-xl border border-[#334155] bg-[#1E293B] p-6 transition-colors hover:border-[#475569]"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-medium tracking-[0.1em] text-[#60A5FA]">
            {option.eyebrow}
          </span>
          <CardIcon className="h-4 w-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
        </div>

        <h3 className="mt-4 font-display text-[21px] font-normal leading-[1.2] tracking-[-0.015em] text-[#F8F9FA]">
          {option.label}
        </h3>

        <p className="mt-2 flex-1 text-[14px] leading-[1.55] text-[#E2E8F0] break-words">
          {option.displayValue}
        </p>

        <div className="mt-6 flex items-center gap-2.5">
          {placeholder ? (
            <button
              type="button"
              onClick={() => onConnectPlaceholderClick(option)}
              aria-label={`${option.ctaLabel} (${option.label} placeholder)`}
              className={primaryBtnClasses}
            >
              <span>{option.ctaLabel}</span>
              <ActionIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          ) : option.id === 'resume' ? (
            <>
              <a
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryBtnClasses}
              >
                <span>View CV</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={option.href}
                download="Mushira_Khan_PM_CV.pdf"
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Download CV</span>
                <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </>
          ) : (
            <a
              href={option.href}
              target={isDirectHref ? undefined : '_blank'}
              rel={isDirectHref ? undefined : 'noopener noreferrer'}
              className={primaryBtnClasses}
            >
              <span>{option.ctaLabel}</span>
              <ActionIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}

          {isCopyable && !placeholder && (
            <button
              type="button"
              onClick={() =>
                handleCopyValue(
                  option.id === 'email' ? 'email' : 'phone',
                  option.id === 'email' ? option.displayValue : '7723833942',
                )
              }
              aria-label={`Copy ${getChannelLabel(option.id)}`}
              title={`Copy ${getChannelLabel(option.id)}`}
              className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-md border border-[#334155] bg-[#0F172A]/80 text-[#DBEAFE] transition-colors hover:border-[#60A5FA] hover:bg-[#263348] hover:text-white"
            >
              {copiedId === option.id ? (
                <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#0F172A] text-[#F8F9FA]"
    >
      <div className="mx-auto max-w-[1200px] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
        {/* Intro Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <p className="text-[13px] font-medium text-[#60A5FA]">
              Contact &amp; Connect
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-[clamp(2.15rem,4vw,3.2rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#F8F9FA]"
            >
              Let&rsquo;s Connect &amp; Build Something Meaningful.
            </h2>
            <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.72] text-[#CBD5E1] sm:text-[16px]">
              I&rsquo;m open to Associate Product Manager and Product Manager opportunities, meaningful product discussions and collaborations across D2C, B2C, B2B and AI-powered products.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreProjects}
            className="inline-flex min-h-[46px] self-start items-center justify-center gap-2 rounded-md border border-[#475569] bg-transparent px-5 py-2.5 text-[14px] font-medium text-[#F8F9FA] whitespace-nowrap transition-colors hover:border-[#F8F9FA] hover:bg-[#263348] lg:self-end"
          >
            <span>Explore My Projects</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Contact Cards: Row 1 (Email, Phone, LinkedIn) + Row 2 (Resume, GitHub) */}
        <div className="mt-12 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {primaryOptions.map(renderCard)}
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {secondaryOptions.map(renderCard)}
          </div>
        </div>

        {/* Direct channels icon row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#334155] pt-6">
          <p className="text-[13px] text-[#94A3B8]">Direct channels</p>
          <div className="flex items-center gap-3" aria-label="Social links">
            {socialOptions.map((option) => {
              const Icon = getOptionIcon(option.id);
              const placeholder = isConnectPlaceholder(option);
              const iconLabel = getChannelLabel(option.id);
              const isDirectHref = option.id === 'email' || option.id === 'phone';
              const btnClass =
                'inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#334155] bg-[#1E293B] text-[#DBEAFE] transition-colors hover:border-[#60A5FA] hover:bg-[#263348] hover:text-white';

              if (placeholder) {
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onConnectPlaceholderClick(option)}
                    aria-label={`${iconLabel} (editable placeholder)`}
                    title={iconLabel}
                    className={btnClass}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </button>
                );
              }

              return (
                <a
                  key={option.id}
                  href={option.href}
                  target={isDirectHref ? undefined : '_blank'}
                  rel={isDirectHref ? undefined : 'noopener noreferrer'}
                  aria-label={iconLabel}
                  title={iconLabel}
                  className={btnClass}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-14 border-t border-[#334155] pt-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-[19px] font-normal text-[#F8F9FA]">
                {SITE_PROFILE.name}
              </p>
              <p className="mt-1 text-[13px] text-[#94A3B8]">
                Associate Product Manager | D2C | B2C | B2B | AI Products
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#CBD5E1]"
            >
              {FOOTER_LINKS.map((link, index) => (
                <Fragment key={link.label}>
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#475569]">
                      |
                    </span>
                  )}
                  <a
                    href={link.href}
                    onClick={(e) => handleFooterNav(e, link.href)}
                    className="transition-colors hover:text-[#F8F9FA]"
                  >
                    {link.label}
                  </a>
                </Fragment>
              ))}
            </nav>
          </div>

          <p className="mt-8 text-[12px] text-[#94A3B8]">
            Copyright &copy; 2026 {SITE_PROFILE.name}.
          </p>

          <p className="mt-4 border-t border-[#1E293B] pt-4 text-[12px] leading-[1.65] text-[#94A3B8]">
            <span className="font-medium text-[#CBD5E1]">Note:</span> All prototypes shown here are created to showcase what I built and how I approached each problem.{' '}
            <br className="hidden sm:block" />
            Real client products are not publicly shared due to confidentiality and privacy agreements with the brands involved.
          </p>
        </div>
      </div>
    </footer>
  );
}
