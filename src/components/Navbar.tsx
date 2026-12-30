import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_LINKS, NAV_LINKS, SITE_PROFILE } from '../data/portfolio';
import { isPlaceholderContact } from '../utils/portfolio';

interface NavbarProps {
  onResumeClick: () => void;
  isCaseStudyView?: boolean;
  onNavigateSection?: (href: string) => void;
}

export function Navbar({
  onResumeClick,
  isCaseStudyView = false,
  onNavigateSection,
}: NavbarProps) {
  const resumeLink = CONTACT_LINKS.find((link) => link.id === 'resume');
  const isResumePlaceholder = !resumeLink || isPlaceholderContact(resumeLink);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (isCaseStudyView) {
        setActiveHash('#work');
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (isAtBottom) {
        setActiveHash('#contact');
        return;
      }

      const sections = ['home', 'about', 'work', 'ai-workflows', 'approach', 'contact'];
      const scrollMarker = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveHash(`#${sections[i]}`);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isCaseStudyView]);

  const handleNavLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setMobileOpen(false);
    if (isCaseStudyView && onNavigateSection) {
      event.preventDefault();
      onNavigateSection(href);
      return;
    }
    setActiveHash(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F8F9FA]/95 backdrop-blur-md border-b border-[#E5E7EB]'
          : 'bg-[#F8F9FA] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavLinkClick(e, '#home')}
          className="font-display text-[17px] font-medium tracking-[-0.02em] text-[#1F2937] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75"
        >
          {SITE_PROFILE.name}
        </a>

        {/* Zone 2: Concise Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className={`relative py-1 text-[14px] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'font-medium text-[#1F2937]'
                    : 'text-[#334155] hover:text-[#1F2937]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#2563EB] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action (Resume) + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {isResumePlaceholder ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onResumeClick();
              }}
              className="hidden md:inline-flex items-center justify-center rounded-md border border-[#1F2937] px-4 py-2 text-[13px] font-medium text-[#1F2937] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white"
            >
              Resume
            </button>
          ) : (
            <a
              href={resumeLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center rounded-md border border-[#1F2937] px-4 py-2 text-[13px] font-medium text-[#1F2937] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white"
            >
              Resume
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#1F2937] transition-colors hover:bg-[#EFF6FF] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#E5E7EB] bg-[#F8F9FA] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavLinkClick(e, link.href)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#E5E7EB]/70 px-1 text-[15px] transition-colors ${
                    activeHash === link.href
                      ? 'font-medium text-[#2563EB]'
                      : 'text-[#1F2937] hover:text-[#2563EB]'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
            <li className="pt-3">
              {isResumePlaceholder ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onResumeClick();
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#2563EB] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Resume
                </button>
              ) : (
                <a
                  href={resumeLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#2563EB] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  Resume
                </a>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
