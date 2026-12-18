import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Mail, FileText, Linkedin, Github, BookOpen, Camera, Aperture, type LucideIcon } from 'lucide-react';
import ImpactStrip, { ImpactItem } from './ImpactStrip';
import { trackEvent } from '../lib/analytics';

export interface Availability {
  open: boolean;
  roles: string;
  location: string;
}

// Icon for each external link, matched on its name. Unknown links get a generic arrow.
function linkIcon(name: string): LucideIcon {
  const n = name.toLowerCase();
  if (n.includes('linkedin')) return Linkedin;
  if (n.includes('github')) return Github;
  if (n.includes('datum')) return BookOpen;
  if (n.includes('afterlight')) return Aperture;
  if (n.includes('frame')) return Camera;
  return ArrowUpRight;
}

export default function Hero({
  data,
  achievements = [],
  availability,
  onOpenResume,
}: {
  data: any;
  achievements?: ImpactItem[];
  availability?: Availability;
  onOpenResume?: () => void;
}) {
  const [summaryOpen, setSummaryOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  // One short fade-up on load (under 400ms). Skipped when reduced motion is on.
  const entrance = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
      };

  return (
    <section className="portfolio-hero relative flex flex-col justify-end px-5 pb-8 pt-24 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative z-10 flex w-full min-w-0 max-w-4xl flex-col gap-8">
        <motion.div {...entrance} className="flex flex-col gap-5">
          {availability?.open && (
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex w-fit max-w-full items-center gap-2 border border-black/20 dark:border-white/20 px-3 py-1.5 text-xs font-mono font-medium text-[var(--text-primary)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"></span>
              </span>
              <span>Available for {availability.roles}</span>
            </motion.div>
          )}

          <h1 className="portfolio-hero-title font-[family-name:var(--font-display)] text-[#151514] dark:text-[#f4f0e8]">
            <span className="block">{data.name}</span>
            <span className="block text-[var(--accent)]">
              {data.title.includes(' | ') ? data.title.split(' | ')[0] : data.title}
            </span>
            <span className="mt-4 block max-w-3xl text-base font-medium leading-snug tracking-normal text-[#4d4c47] dark:text-[#b5b2a8] sm:text-lg lg:text-xl">
              {data.title.includes(' | ') ? data.title.split(' | ')[1] : ''}
            </span>
          </h1>
        </motion.div>

        <motion.div {...entrance} className="flex flex-col gap-6">
          <div className="flex w-full max-w-2xl flex-col gap-3 border-t border-black/20 dark:border-white/20 pt-5">
            <p
              className={`max-w-2xl text-base leading-relaxed text-[#4d4c47] dark:text-[#b5b2a8] sm:text-lg ${
                summaryOpen ? '' : 'line-clamp-3 sm:line-clamp-none'
              }`}
            >
              {data.summary}
            </p>
            <button
              type="button"
              onClick={() => setSummaryOpen((v) => !v)}
              aria-expanded={summaryOpen}
              className="w-fit font-mono text-xs font-semibold text-[var(--text-primary)] underline underline-offset-4 sm:hidden"
            >
              {summaryOpen ? 'Less' : 'More'}
            </button>
          </div>

          <ImpactStrip items={achievements} />

          <div className="flex flex-wrap items-center gap-3">
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="group inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#151514] transition-colors hover:bg-[#151514] hover:text-white dark:hover:bg-white dark:hover:text-[#141413]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume / CV</span>
              </button>
            )}

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=solondas96@gmail.com"
              onClick={() => trackEvent('email_click')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 border border-black/30 dark:border-white/30 px-5 py-3 text-sm font-semibold text-[#151514] dark:text-[#f4f0e8] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email me</span>
            </a>
          </div>

          {data.links?.length > 0 && (
            <ul className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
              {data.links.map((link: { name: string; url: string }) => {
                const Icon = linkIcon(link.name);
                return (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      title={link.name}
                      className="inline-flex h-10 w-10 items-center justify-center border border-black/20 text-[#151514] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-white/20 dark:text-[#f4f0e8]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </motion.div>
      </div>
    </section>
  );
}
