import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  Check,
  Calendar,
  MapPin,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import CompanyLogo from './CompanyLogo';
import SectionHeader from './SectionHeader';

interface ExperienceProps {
  data: any[];
}

interface CompanyMetadata {
  tags: string[];
  keyStats: string[];
  badge?: string;
}

const COMPANY_META: Record<string, CompanyMetadata> = {
  'Swiss Re': {
    tags: ['Palantir Foundry', 'PySpark', 'Multimodal VLMs', 'Ontology Modeling', 'ACDC Optimization'],
    keyStats: ['51.2% Spark Cost Reduction', '~90M Documents Unified', 'AM-UDM Platform Architecture'],
    badge: 'Current Leadership Role',
  },
  'AB InBev': {
    tags: ['Azure Databricks', 'Insights Copilot', 'NL2SQL', 'Data Quality Framework', 'FMCG Lakehouse'],
    keyStats: ['+$1.7M Sales Uplift', '5+ Global Business Verticals', 'Enterprise-Scale GenAI'],
  },
  'EY': {
    tags: ['Apache Spark', 'Apache Kafka', 'Azure Event Hub', 'Cosmos DB', 'Data Observability'],
    keyStats: ['Real-Time Event Streaming', 'Fault-Tolerant Replay Pipelines'],
  },
  'Accenture': {
    tags: ['PySpark', 'Python', 'ETL Pipelines', 'Pharmaceutical Data', 'Process Automation'],
    keyStats: ['98% Scheduling Reduction', 'Automated Release Tooling'],
  },
};

// Highlights key metrics, quantities, and keywords with high-contrast formatting in both modes
function formatBulletWithHighlights(text: string) {
  // Exactly one capture group: split() then returns plain text at even indexes and
  // matches at odd ones. Extra groups would repeat digits in the output.
  const highlightRegex =
    /(\b\d+(?:\.\d+)?%|\$\d+(?:\.\d+)?[KM]?|~\d+M documents|~59TB|AM-UDM|Insights Copilot|NL2SQL|ACDC Spark|5\+ global business verticals)/gi;

  return text.split(highlightRegex).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="font-semibold text-[#151514] dark:text-[#f4f0e8]">
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

const INITIAL_BULLETS = 4;

export default function Experience({ data }: ExperienceProps) {
  // Track open state for each role by index (default: first role open)
  const [expandedIndices, setExpandedIndices] = useState<number[]>([0]);

  // Roles whose full bullet list is showing (otherwise the first INITIAL_BULLETS).
  const [fullLists, setFullLists] = useState<number[]>([]);

  const toggleIndex = (index: number) => {
    setExpandedIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const isAllExpanded = expandedIndices.length === data.length;

  const handleToggleAll = () => {
    if (isAllExpanded) {
      setExpandedIndices([]);
    } else {
      setExpandedIndices(data.map((_, i) => i));
    }
  };

  return (
    <section className="portfolio-section px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        {/* Section Header */}
        <SectionHeader
          kicker="Career Timeline"
          meta="Leadership, Architecture & Delivery"
          title="Work that made complex systems move faster."
          actions={
            <button
                onClick={handleToggleAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/20 dark:border-white/20 px-3.5 py-1.5 font-mono text-xs font-medium text-[#4d4c47] dark:text-[#d4d1c8] hover:border-[var(--accent)] hover:text-[var(--accent)] dark:hover:border-[#ff705e] dark:hover:text-[#ff705e] transition-colors"
                title={isAllExpanded ? 'Collapse All Chapters' : 'Expand All Chapters'}
              >
                {isAllExpanded ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Collapse All</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Expand All</span>
                  </>
                )}
              </button>
          }
        >
          <p className="max-w-2xl text-base leading-relaxed text-[#4d4c47] dark:text-[#d4d1c8] sm:text-lg">
              A chronological track of enterprise impact: from Palantir Foundry multi-tenant architectures and
              production LLM copilot deployments to multi-cloud Spark cost optimizations.
            </p>
        </SectionHeader>

        {/* Timeline Stream */}
        <div className="relative flex flex-col gap-6">
          {/* Vertical Track Spine (Desktop & Tablet) */}
          <div className="hidden sm:block absolute left-[23px] top-8 bottom-8 w-px bg-gradient-to-b from-[var(--text-muted)] via-black/20 dark:via-white/20 to-transparent" />

          {data.map((job, index) => {
            const isExpanded = expandedIndices.includes(index);
            const meta = COMPANY_META[job.company] || {
              tags: ['Data Engineering', 'Distributed Systems'],
              keyStats: [],
            };
            const isCurrent = job.dates.toLowerCase().includes('present');

            return (
              <motion.div
                key={job.company + index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative flex flex-col sm:flex-row items-start gap-4 sm:gap-7 transition-all duration-300"
              >
                {/* Timeline Milestone Axis (Desktop) */}
                <div className="hidden sm:flex flex-col items-center pt-7 shrink-0 z-10">
                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                      isCurrent
                        ? 'border-[var(--text-muted)] bg-white dark:bg-[#1a1a18] shadow-md  text-[var(--text-muted)]'
                        : isExpanded
                        ? 'border-black/40 dark:border-white/40 bg-white dark:bg-[#1e1e1c] text-[#151514] dark:text-[#f4f0e8]'
                        : 'border-black/15 dark:border-white/15 bg-[#f4f0e8] dark:bg-[#141413] text-[#6c6b64] dark:text-[#a8a69e]'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold">0{index + 1}</span>
                    {isCurrent && (
                      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--text-muted)] opacity-75" />
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[var(--text-muted)]" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Main Experience Card */}
                <div
                  className={`group relative flex-1 rounded-2xl border transition-all duration-300 overflow-hidden w-full ${
                    isExpanded
                      ? 'border-black/30 dark:border-white/25 bg-white dark:bg-[#161615]'
                      : 'border-black/15 dark:border-white/12 bg-white/70 dark:bg-[#141413] hover:border-black/30 dark:hover:border-white/25 hover:bg-white dark:hover:bg-[#181816]'
                  }`}
                >
                  {/* Card Header (Clickable Accordion Trigger) */}
                  <div
                    onClick={() => toggleIndex(index)}
                    className="cursor-pointer p-5 sm:p-6 flex flex-col gap-4 select-none"
                  >
                    {/* Top Row: Official Logo, Badge & Dates */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        {/* Prominent Official Logo */}
                        <div className="flex h-8 items-center" role="img" aria-label={job.company} title={job.company}>
                          <CompanyLogo company={job.company} className="h-7 max-w-[140px]" />
                        </div>

                        {meta.badge && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.04] border border-[var(--text-muted)]/25 dark:border-[#ff705e]/30 px-3 py-1 font-mono text-xs font-semibold text-[var(--text-muted)]">
                            <span className="h-2 w-2 rounded-full bg-[var(--text-muted)] animate-pulse" />
                            {meta.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 font-mono text-xs text-[#6c6b64] dark:text-[#d4d1c8]">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                          <span className="font-semibold text-[#151514] dark:text-white">{job.dates}</span>
                        </span>
                        <span className="hidden md:inline">·</span>
                        <span className="hidden md:flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{job.location}</span>
                        </span>
                      </div>
                    </div>

                    {/* Mid Row: Role Title & Toggle Action */}
                    <div className="flex items-start justify-between gap-4 pt-1">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-xl sm:text-2xl lg:text-2xl font-bold text-[#151514] dark:text-white leading-tight tracking-tight group-hover:text-[var(--accent)] dark:group-hover:text-[#ff705e] transition-colors">
                          {job.role}
                        </h3>
                      </div>

                      {/* No onClick: the click bubbles to the header, which toggles the card */}
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`${job.role} at ${job.company}: details`}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                          isExpanded
                            ? 'border-[#151514] bg-[#151514] text-white dark:border-white dark:bg-white dark:text-[#151514] rotate-180 shadow-md'
                            : 'border-black/20 dark:border-white/20 text-[#6c6b64] dark:text-[#d4d1c8] hover:border-[var(--accent)] hover:text-[var(--accent)] dark:hover:border-[#ff705e] dark:hover:text-[#ff705e]'
                        }`}
                        title={isExpanded ? 'Collapse' : 'Expand'}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Tech stack as one mono line */}
                    {(meta.tags?.length ?? 0) > 0 && (
                      <p className="m-0 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                        {(meta.tags ?? []).join(' · ')}
                      </p>
                    )}
                  </div>

                  {/* Expanded Body: Detailed Engineering Deliverables */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-black/10 dark:border-white/10"
                      >
                        <div className="p-5 sm:p-7 flex flex-col gap-4">
                          <div className="flex items-center justify-between pb-1">
                            <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-bold">
                              Key Deliverables & Architectural Scope ({job.bullets.length})
                            </span>
                          </div>

                          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0">
                            {(fullLists.includes(index) ? job.bullets : job.bullets.slice(0, INITIAL_BULLETS)).map((bullet: string, i: number) => {
                              return (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-sm leading-relaxed text-[#2c2b28] dark:text-[#f4f0e8] sm:text-[15px]"
                                >
                                  <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                                  <div className="min-w-0 flex-1">
                                    {formatBulletWithHighlights(bullet)}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                          {job.bullets.length > INITIAL_BULLETS && (
                            <button
                              type="button"
                              aria-expanded={fullLists.includes(index)}
                              onClick={() =>
                                setFullLists((prev) =>
                                  prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
                                )
                              }
                              className="min-h-6 w-fit font-mono text-xs font-semibold text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--accent)]"
                            >
                              {fullLists.includes(index)
                                ? 'Show fewer'
                                : `Show ${job.bullets.length - INITIAL_BULLETS} more`}
                            </button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
