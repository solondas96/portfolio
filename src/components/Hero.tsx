import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Mail, FileText, Clock } from 'lucide-react';
import PipelineDiagram from './PipelineDiagram';
import ImpactStrip, { ImpactItem } from './ImpactStrip';
import { trackEvent } from '../lib/analytics';

export interface Availability {
  open: boolean;
  roles: string;
  location: string;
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
  const [localTime, setLocalTime] = useState('');
  const reduceMotion = useReducedMotion();

  // One short fade-up on load (under 400ms). Skipped when reduced motion is on.
  const entrance = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
      };

  // Live Bengaluru Time (IST - UTC+5:30)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setLocalTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);


  return (
    <section className="portfolio-hero relative flex min-h-screen flex-col justify-end px-5 pb-8 pt-24 sm:px-8 lg:px-12 overflow-hidden">
      <div className="relative z-10 flex w-full min-w-0 max-w-[1440px] flex-col gap-10">
      <div className="grid min-w-0 gap-10 lg:grid-cols-12 lg:items-center">
      <div className="flex min-w-0 flex-col gap-8 lg:col-span-7">
        <motion.div
          {...entrance}
          className="flex max-w-6xl flex-col gap-5"
        >
          {/* Status and Location Badges */}
          <div className="flex flex-wrap items-center gap-3">
            {availability?.open && (
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex w-fit items-center gap-2 border border-black/20 dark:border-white/20 px-3 py-1.5 text-xs font-mono font-medium text-[var(--text-primary)]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"></span>
                </span>
                <span>Available for {availability.roles}</span>
              </motion.div>
            )}

            {localTime && (
              <div className="hidden sm:inline-flex items-center gap-2 border border-black/15 dark:border-white/15 px-3 py-1.5 text-xs font-mono text-[#6c6b64] dark:text-[#78766e]">
                <Clock className="h-3 w-3 text-[var(--text-muted)]" />
                <span>Bengaluru · {localTime} IST [UTC+5:30]</span>
              </div>
            )}
          </div>

          <h1 className="portfolio-hero-title font-[family-name:var(--font-display)] text-[#151514] dark:text-[#f4f0e8]">
            <span className="block">{data.name}</span>
            <span className="block text-[var(--accent)]">
              {data.title.includes(' | ') ? data.title.split(' | ')[0] : data.title}
            </span>
            <span className="mt-4 block max-w-3xl text-lg font-medium leading-snug tracking-normal text-[#4d4c47] dark:text-[#b5b2a8] sm:text-xl lg:text-2xl">
              {data.title.includes(' | ') ? data.title.split(' | ')[1] : ''}
            </span>
          </h1>
        </motion.div>

        <motion.p
          {...entrance}
          className="max-w-2xl border-t border-black/20 dark:border-white/20 pt-5 text-base leading-relaxed text-[#4d4c47] dark:text-[#b5b2a8] sm:text-lg"
        >
          {data.summary}
        </motion.p>

        <motion.div
          {...entrance}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          {/* Primary View Experience */}
          <motion.a
            href="#experience"
            className="group inline-flex items-center justify-center gap-2 bg-[#151514] dark:bg-[#f4f0e8] px-5 py-3 text-sm font-semibold text-white dark:text-[#141413] transition-colors hover:bg-[var(--accent)] dark:hover:bg-[var(--accent)] dark:hover:text-white"
          >
            <span>View Experience</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
          </motion.a>

          {/* Quick Resume View */}
          {onOpenResume && (
            <motion.button
              onClick={onOpenResume}
              className="group inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#151514] transition-colors hover:bg-[#151514] hover:text-white dark:hover:bg-white dark:hover:text-[#141413]"
            >
              <FileText className="h-4 w-4" />
              <span>Resume / CV</span>
            </motion.button>
          )}

          {/* Email */}
          <motion.a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=solondas96@gmail.com"
            onClick={() => trackEvent('email_click')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 border border-black/30 dark:border-white/30 px-5 py-3 text-sm font-semibold text-[#151514] dark:text-[#f4f0e8] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>Email</span>
            <Mail className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </motion.a>

          {/* External Links */}
          {data.links?.map((link: any, index: number) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 border border-black/30 dark:border-white/30 px-5 py-3 text-sm font-semibold text-[#151514] dark:text-[#f4f0e8] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{link.name}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </motion.a>
          ))}
        </motion.div>
      </div>

      <motion.div {...entrance} className="min-w-0 lg:col-span-5">
        <PipelineDiagram />
      </motion.div>
      </div>

      <ImpactStrip items={achievements} />
      </div>
    </section>
  );
}
