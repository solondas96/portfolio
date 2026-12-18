import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Calendar, Clock } from 'lucide-react';
import { trackEvent } from '../lib/analytics';

interface ClosingCTAProps {
  email: string;
  links: { name: string; url: string }[];
  availability?: { open: boolean; roles: string; location: string };
  calendly?: string;
}

// Bengaluru local time (IST), updated once a second.
function useIstClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function ClosingCTA({ email, links, availability, calendly }: ClosingCTAProps) {
  const linkedIn = links.find((l) => l.name.toLowerCase() === 'linkedin');
  const otherLinks = links.filter((l) => l !== linkedIn);
  const istTime = useIstClock();

  return (
    <section className="portfolio-section px-5 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-[1440px] flex-col gap-7 border-y border-black/20 py-10 dark:border-white/20 sm:py-14"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
          <span>Contact</span>
          {istTime && (
            <span className="inline-flex items-center gap-1.5 normal-case tracking-normal">
              <Clock className="h-3 w-3" aria-hidden="true" />
              Bengaluru · {istTime} IST
            </span>
          )}
        </div>

        <h2 className="max-w-5xl font-[family-name:var(--font-display)] text-[clamp(2.8rem,7vw,7rem)] font-medium leading-[0.93] text-[var(--text-primary)]">
          Let's build something exceptional together
        </h2>

        <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          Whether it's scaling a GenAI platform, architecting a data foundation, or just talking shop, I'd love to hear from you.
        </p>

        {availability?.open && (
          <p className="font-mono text-xs text-[var(--text-secondary)]">
            Open to {availability.roles}
            {availability.location ? ` · ${availability.location}` : ''}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-3">
          {/* Primary action */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
            onClick={() => trackEvent('email_click')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#151514] transition-colors hover:bg-[#151514] hover:text-white dark:hover:bg-[#f4f0e8] dark:hover:text-[#151514]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email Me
          </a>

          {/* Secondary action */}
          {linkedIn && (
            <a
              href={linkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-black/30 px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] dark:border-white/30"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Quiet links */}
        {(calendly || otherLinks.length > 0) && (
          <ul className="m-0 flex list-none flex-wrap items-center gap-x-6 gap-y-2 p-0 font-mono text-xs text-[var(--text-secondary)]">
            {calendly && (
              <li>
                <a
                  href={calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-[var(--accent)] hover:underline"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Book a call
                </a>
              </li>
            )}
            {otherLinks.map((link, i) => (
              <li key={i}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-[var(--accent)] hover:underline"
                >
                  {link.name}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </section>
  );
}
