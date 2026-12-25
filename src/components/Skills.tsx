import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

export type SkillGroup = {
  group: string;
  description?: string;
  items: string[];
};

interface SkillsProps {
  data: SkillGroup[];
}

// Capabilities as a plain six-row list: one row per domain, items as a
// single mono line. No chips, search or cross-filtering.
export default function Skills({ data }: SkillsProps) {
  const totalSkillsCount = useMemo(() => {
    return data.reduce((acc, g) => acc + g.items.length, 0);
  }, [data]);

  if (!data || data.length === 0) return null;

  return (
    <section className="portfolio-section px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          variant="minor"
          kicker="Technical Capabilities"
          meta={<>{data.length} Architectural Domains · {totalSkillsCount} Capabilities</>}
          title="Capabilities"
          description="The distributed engines, semantic ontologies, and GenAI frameworks I deploy to engineer resilient enterprise platforms."
        />

        <motion.ol
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="m-0 list-none border-b border-black/20 p-0 dark:border-white/20"
        >
          {data.map((g, index) => (
            <li
              key={g.group}
              className="grid gap-3 border-t border-black/20 py-5 dark:border-white/20 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
            >
              <div className="flex min-w-0 flex-col gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {String(index + 1).padStart(2, '0')} · {g.items.length} skills
                </span>
                <h3 className="text-lg font-medium leading-snug text-[var(--text-primary)] sm:text-xl">
                  {g.group}
                </h3>
                {g.description && (
                  <p className="hidden text-sm leading-relaxed text-[var(--text-secondary)] md:block">{g.description}</p>
                )}
              </div>
              <p className="m-0 self-start font-mono text-xs leading-loose text-[var(--text-secondary)] sm:text-[13px]">
                {g.items.join(' · ')}
              </p>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
