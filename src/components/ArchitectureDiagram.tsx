import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { CaseStudyDiagram } from '../data/caseStudies';

// Data-driven flow diagram: each lane is a row of stages joined by arrows.
// Runs left to right from `md` up, and top to bottom on small screens.
export default function ArchitectureDiagram({ diagram }: { diagram: CaseStudyDiagram }) {
  return (
    <figure className="m-0 flex flex-col gap-5">
      {diagram.lanes.map((lane, laneIndex) => (
        <div key={lane.label ?? laneIndex} className="flex flex-col gap-2">
          {lane.label && (
            <p className="m-0 font-mono text-xs font-medium text-[var(--text-primary)]">{lane.label}</p>
          )}
          <ol className="m-0 flex list-none flex-col p-0 md:flex-row md:items-stretch">
            {lane.stages.map((stage, i) => (
              <React.Fragment key={stage.label}>
                {i > 0 && (
                  <li
                    aria-hidden="true"
                    className="flex shrink-0 items-center justify-center py-1 text-[var(--text-muted)] md:px-1 md:py-0"
                  >
                    <ArrowDown className="h-4 w-4 md:hidden" />
                    <ArrowRight className="hidden h-4 w-4 md:block" />
                  </li>
                )}
                <li className="flex min-w-0 flex-1 flex-col gap-2 border border-[var(--border-strong)] p-3">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{stage.label}</span>
                  <ul className="m-0 flex list-none flex-col gap-1 p-0">
                    {stage.nodes.map((node) => (
                      <li key={node} className="text-[13px] font-medium leading-snug text-[var(--text-primary)]">
                        {node}
                      </li>
                    ))}
                  </ul>
                </li>
              </React.Fragment>
            ))}
          </ol>
        </div>
      ))}
      <figcaption className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
