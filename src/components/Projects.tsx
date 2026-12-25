import React, { useState, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Code2, Copy, ExternalLink, LayoutGrid, Play, Terminal as TerminalIcon } from 'lucide-react';
import { PROJECTS_DATA, ProjectItem } from '../data/projects';
import { caseStudyHash } from '../hooks/useCaseStudyRoute';
import SectionHeader from './SectionHeader';

// Code-split: the terminal and sandbox are fetched only when the user opens them.
const ProjectTerminal = lazy(() => import('./ProjectTerminal'));
const ProjectSandboxModal = lazy(() => import('./ProjectSandboxModal'));

const FEATURED = PROJECTS_DATA.filter((p) => p.featured);
const OTHERS = PROJECTS_DATA.filter((p) => !p.featured);

const PRIMARY_ACTION =
  'inline-flex items-center gap-2 border border-black/30 dark:border-white/30 px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors';
const QUIET_ACTION =
  'inline-flex min-h-6 items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors';

function ProjectActions({ project, onLaunch }: { project: ProjectItem; onLaunch: (p: ProjectItem) => void }) {
  const [copied, setCopied] = useState(false);

  const copyClone = () => {
    navigator.clipboard.writeText(`git clone ${project.repoUrl}.git`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      {project.isPlayable && (
        <button
          type="button"
          onClick={() => onLaunch(project)}
          aria-label={`Launch ${project.title}`}
          className={PRIMARY_ACTION}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Launch
        </button>
      )}
      {project.caseStudyId && (
        <a href={caseStudyHash(project.caseStudyId)} className={PRIMARY_ACTION}>
          Read case study
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
      {!project.isPlayable && project.drivePreviewUrl && (
        <a
          href={project.liveUrl || project.drivePreviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={project.caseStudyId ? QUIET_ACTION : PRIMARY_ACTION}
        >
          View document
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
      {project.repoUrl && (
        <>
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={QUIET_ACTION}>
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Code
          </a>
          <button
            type="button"
            onClick={copyClone}
            title={`Copy 'git clone ${project.repoUrl}.git'`}
            aria-label={`Copy git clone command for ${project.title}`}
            className={QUIET_ACTION}
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Clone'}</span>
          </button>
        </>
      )}
      {project.isPlayable && project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={QUIET_ACTION}>
          Live
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const [viewMode, setViewMode] = useState<'grid' | 'terminal'>('grid');
  const [sandboxProject, setSandboxProject] = useState<ProjectItem | null>(null);

  return (
    <section className="portfolio-section px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          variant="minor"
          kicker="Selected Work"
          title="Projects"
          description="Production GenAI, a resume tool you can use in the browser, and my master's research, followed by smaller builds."
          actions={
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'grid' ? 'terminal' : 'grid')}
              className={PRIMARY_ACTION}
            >
              {viewMode === 'grid' ? (
                <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {viewMode === 'grid' ? 'Open terminal' : 'Back to projects'}
            </button>
          }
        />

        {viewMode === 'terminal' ? (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <Suspense fallback={null}>
              <ProjectTerminal onPlayProject={setSandboxProject} onExit={() => setViewMode('grid')} />
            </Suspense>
          </motion.div>
        ) : (
          <div>
            {/* Featured projects: full cards */}
            <div className="grid grid-cols-1 border-t border-black/20 dark:border-white/20 lg:grid-cols-3">
              {FEATURED.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex flex-col justify-between gap-6 border-b border-black/20 dark:border-white/20 py-6 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
                >
                  <div className="flex flex-col gap-4">
                    <div>
                      <h3 className="text-xl font-medium leading-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">{project.tagline}</p>
                    </div>
                    <ul className="m-0 flex list-none flex-col gap-2 p-0">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--text-muted)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-black/15 dark:border-white/15 px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ProjectActions project={project} onLaunch={setSandboxProject} />
                </motion.article>
              ))}
            </div>

            {/* Everything else: one compact row each */}
            <ul className="m-0 list-none p-0">
              {OTHERS.map((project) => (
                <li
                  key={project.id}
                  className="flex flex-col gap-3 border-b border-black/20 dark:border-white/20 py-4 md:flex-row md:items-center md:justify-between md:gap-8"
                >
                  <div className="min-w-0">
                    <h3 className="text-base font-medium text-[var(--text-primary)]">{project.title}</h3>
                    <p className="mt-0.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">{project.tagline}</p>
                  </div>
                  <ProjectActions project={project} onLaunch={setSandboxProject} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Live sandbox */}
        {sandboxProject && (
          <Suspense fallback={null}>
            <ProjectSandboxModal project={sandboxProject} onClose={() => setSandboxProject(null)} />
          </Suspense>
        )}
      </div>
    </section>
  );
}
