import React from 'react';
import { motion } from 'motion/react';

// Shared header for every section: kicker + meta on the left, title and
// lead text on the right. `major` is a full-size title; `minor` is for
// supporting sections (Education, Photography) and is set smaller.
export default function SectionHeader({
  kicker,
  meta,
  title,
  description,
  variant = 'major',
  actions,
  children,
}: {
  kicker: React.ReactNode;
  meta?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  variant?: 'major' | 'minor';
  actions?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="grid gap-6 border-t border-black/20 dark:border-white/20 pt-5 lg:grid-cols-[1fr_2fr]"
    >
      <div className="flex flex-col gap-2">
        <p className="section-kicker">{kicker}</p>
        {meta && <div className="font-mono text-xs text-[var(--text-secondary)]">{meta}</div>}
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2
            className={`${variant === 'minor' ? 'section-title section-title--minor' : 'section-title'} text-[var(--text-primary)]`}
          >
            {title}
          </h2>
          {actions}
        </div>
        {description && (
          <p className="max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </motion.header>
  );
}
