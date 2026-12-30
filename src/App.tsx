import { useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { AiProductWorkflows } from './components/AiProductWorkflows';
import { CampusNestCaseStudy } from './components/case-studies/CampusNestCaseStudy';
import { JewelleryCaseStudy } from './components/case-studies/JewelleryCaseStudy';
import { JobAppCaseStudy } from './components/case-studies/JobAppCaseStudy';
import { ScentaroCaseStudy } from './components/case-studies/ScentaroCaseStudy';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { InfoDialog, type DialogState } from './components/InfoDialog';
import { Navbar } from './components/Navbar';
import { ProductApproach } from './components/ProductApproach';
import { ProductBuildingProcess } from './components/ProductBuildingProcess';
import { SelectedWork } from './components/SelectedWork';
import { CONTACT_LINKS, type ProjectItem } from './data/portfolio';
import {
  buildCaseStudyHash,
  isPlaceholderContact,
  parseCaseStudyRoute,
} from './utils/portfolio';

export default function App() {
  const [dialogState, setDialogState] = useState<DialogState>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem['id'] | null>(
    () => (typeof window !== 'undefined' ? parseCaseStudyRoute(window.location.hash) : null),
  );
  const pendingScrollTargetRef = useRef<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseCaseStudyRoute(window.location.hash);
      setActiveCaseStudy(parsed);
      if (parsed) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  useEffect(() => {
    if (activeCaseStudy !== null) return;

    if (pendingScrollTargetRef.current) {
      const targetId = pendingScrollTargetRef.current.replace(/^#/, '');
      pendingScrollTargetRef.current = null;
      const el = document.getElementById(targetId);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        });
      }
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeCaseStudy]);

  const openCaseStudy = (projectId: ProjectItem['id']) => {
    window.location.hash = buildCaseStudyHash(projectId);
    setActiveCaseStudy(projectId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateHomeSection = (href: string) => {
    pendingScrollTargetRef.current = href;
    setActiveCaseStudy(null);
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
  };

  const handleResumeClick = () => {
    const resumeLink = CONTACT_LINKS.find((link) => link.id === 'resume');
    if (resumeLink && isPlaceholderContact(resumeLink)) {
      setDialogState({ type: 'placeholder', link: resumeLink });
    }
  };

  const renderCaseStudy = () => {
    if (activeCaseStudy === 'jewellery') {
      return (
        <JewelleryCaseStudy
          onBack={() => navigateHomeSection('#work')}
          onSelectProject={openCaseStudy}
        />
      );
    }
    if (activeCaseStudy === 'stayscope') {
      return (
        <CampusNestCaseStudy
          onBack={() => navigateHomeSection('#work')}
          onSelectProject={openCaseStudy}
          onPrototypePlaceholderClick={(link) =>
            setDialogState({ type: 'prototype', link })
          }
        />
      );
    }
    if (activeCaseStudy === 'scentaro') {
      return (
        <ScentaroCaseStudy
          onBack={() => navigateHomeSection('#work')}
          onSelectProject={openCaseStudy}
        />
      );
    }
    if (activeCaseStudy === 'job-app') {
      return (
        <JobAppCaseStudy
          onBack={() => navigateHomeSection('#work')}
          onSelectProject={openCaseStudy}
        />
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1F2937]">
      <Navbar
        onResumeClick={handleResumeClick}
        isCaseStudyView={activeCaseStudy !== null}
        onNavigateSection={navigateHomeSection}
      />

      <main>
        {activeCaseStudy ? (
          renderCaseStudy()
        ) : (
          <>
            <Hero />
            <About />
            <SelectedWork
              onViewCaseStudy={(project) => openCaseStudy(project.id)}
            />
            <AiProductWorkflows />
            <ProductApproach />
            <ProductBuildingProcess />
          </>
        )}
      </main>

      <Contact
        onConnectPlaceholderClick={(option) =>
          setDialogState({ type: 'connect', option })
        }
        onExploreProjects={() => navigateHomeSection('#work')}
        onNavigateSection={
          activeCaseStudy !== null ? navigateHomeSection : undefined
        }
      />

      <InfoDialog state={dialogState} onClose={() => setDialogState(null)} />
    </div>
  );
}
