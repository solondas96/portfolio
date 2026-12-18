import React, { useState, useEffect, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import TopNav from './components/TopNav';
import TrustStrip from './components/TrustStrip';
import Hero from './components/Hero';
import Experience from './components/Experience';
import CaseStudies from './components/CaseStudies';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Writing from './components/Writing';
import Photography from './components/Photography';
import Leadership from './components/Leadership';
import Education from './components/Education';
import Testimonials from './components/Testimonials';
import ClosingCTA from './components/ClosingCTA';
// Modals are code-split and only fetched once they are first opened.
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
import resumeData from './data/resume.json';
import { PROJECTS_DATA } from './data/projects';
import { ThemeProvider } from './context/ThemeContext';
import { trackEvent } from './lib/analytics';

function PortfolioContent() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [resumeMounted, setResumeMounted] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);

  useEffect(() => {
    if (isResumeOpen) setResumeMounted(true);
  }, [isResumeOpen]);

  useEffect(() => {
    if (isCommandPaletteOpen) setPaletteMounted(true);
  }, [isCommandPaletteOpen]);

  // Every "open resume" entry point goes through here so the event is tracked once.
  const openResume = () => {
    trackEvent('resume_open');
    setIsResumeOpen(true);
  };

  // Keyboard shortcut for Command Palette: ⌘K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Determine which sections to show based on data.
  // Photography has no nav entry (it sits near the bottom, see Phase 6).
  const availableSections = [
    { id: 'hero', label: 'Hero', show: true },
    { id: 'experience', label: 'Experience', show: !!resumeData.experience?.length },
    { id: 'case-studies', label: 'Case Studies', show: true },
    { id: 'projects', label: 'Projects', show: PROJECTS_DATA.length > 0 },
    { id: 'skills', label: 'Capabilities', show: !!resumeData.skills?.length },
    { id: 'writing', label: 'Writing', show: true },
    { id: 'testimonials', label: 'Testimonials', show: !!(resumeData as any).testimonials?.length },
    { id: 'education', label: 'Education', show: !!(resumeData.education?.length || resumeData.certifications?.length) },
    { id: 'contact', label: 'Contact', show: true },
  ].filter((s) => s.show);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of availableSections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const elementTop = top + window.scrollY;
          const elementBottom = bottom + window.scrollY;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [availableSections]);

  return (
    <div className="portfolio-shell min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-[#151514] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <TopNav
        sections={availableSections}
        activeSection={activeSection}
        name={resumeData.basics.name}
        email={resumeData.basics.email}
        onOpenResume={openResume}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      <main id="main">
        <div id="hero">
          <Hero
            data={resumeData.basics}
            achievements={(resumeData.achievements as any[]).filter((a) => a.featured)}
            availability={(resumeData as any).availability}
            onOpenResume={openResume}
          />
        </div>

        <TrustStrip companies={resumeData.experience?.map((job: any) => job.company) || []} />

        {!!resumeData.experience?.length && (
          <div id="experience">
            <Experience
              data={resumeData.experience}
              selectedSkill={selectedSkill}
            />
            {!!(resumeData as any).leadership?.length && (
              <Leadership data={(resumeData as any).leadership} />
            )}
          </div>
        )}

        {/* Phase 2: Architecture Deep-Dives */}
        <div id="case-studies">
          <CaseStudies />
        </div>

        {PROJECTS_DATA.length > 0 && (
          <div id="projects">
            <Projects />
          </div>
        )}

        {!!resumeData.skills?.length && (
          <div id="skills">
            <Skills
              data={resumeData.skills}
              selectedSkill={selectedSkill}
              onSelectSkill={(skill) => setSelectedSkill(skill)}
            />
          </div>
        )}

        {/* Phase 2: The Datum Theory / Publications */}
        <div id="writing">
          <Writing />
        </div>

        {!!(resumeData as any).testimonials?.length && (
          <div id="testimonials">
            <Testimonials data={(resumeData as any).testimonials} />
          </div>
        )}

        {!!(resumeData.education?.length || resumeData.certifications?.length) && (
          <div id="education">
            <Education data={resumeData.education} certifications={resumeData.certifications} />
          </div>
        )}

        {/* Photography: no nav entry, sits just before Contact */}
        <div id="photography">
          <Photography />
        </div>

        <div id="contact">
          <ClosingCTA
            email={resumeData.basics.email}
            links={resumeData.basics.links}
            availability={(resumeData as any).availability}
            calendly={(resumeData.basics as any).calendly}
          />
        </div>
      </main>

      <footer className="portfolio-footer py-8">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-5 sm:flex-row sm:px-8 lg:px-12">
          <p className="text-sm">
            © {new Date().getFullYear()} {resumeData.basics.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            {resumeData.basics.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Resume Modal: loaded on first open, then kept mounted for its exit animation */}
      {resumeMounted && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        </Suspense>
      )}

      {/* Command Palette: loaded on first open (⌘K), then kept mounted */}
      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            onOpenResume={openResume}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioContent />
      </ThemeProvider>
    </MotionConfig>
  );
}
