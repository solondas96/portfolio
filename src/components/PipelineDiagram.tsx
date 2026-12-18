import { useReducedMotion } from 'motion/react';

// Static SVG of the data pipeline: sources -> ingest & enrich -> serving.
// The flow dots use SMIL <animateMotion>; they are not rendered when the
// user prefers reduced motion, so the diagram stays still.

const SOURCES = [
  { label: 'Core systems', y: 24 },
  { label: 'Docs & PDFs', y: 144 },
  { label: 'Outlook/uploads', y: 264 },
];

const OUTPUTS = [
  { label: 'Analytics', y: 24 },
  { label: 'LLM / Copilot', y: 144 },
  { label: 'Governed data', y: 264 },
];

const BOX_H = 56;
const SRC_X = 0;
const SRC_W = 150;
const HUB_X = 190;
const HUB_W = 100;
const HUB_Y = 96;
const HUB_H = 152;
const OUT_X = 330;
const OUT_W = 150;

const hubMidY = HUB_Y + HUB_H / 2;

// Left-to-hub and hub-to-right curves, one per node.
const inPaths = SOURCES.map((s) => {
  const x1 = SRC_X + SRC_W;
  const y1 = s.y + BOX_H / 2;
  const x2 = HUB_X;
  const y2 = hubMidY;
  const mid = (x1 + x2) / 2;
  return `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`;
});

const outPaths = OUTPUTS.map((o) => {
  const x1 = HUB_X + HUB_W;
  const y1 = hubMidY;
  const x2 = OUT_X;
  const y2 = o.y + BOX_H / 2;
  const mid = (x1 + x2) / 2;
  return `M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}`;
});

const FLOW_DUR = '2.8s';

export default function PipelineDiagram() {
  const reduceMotion = useReducedMotion();

  return (
    <figure className="m-0 w-full min-w-0 border border-black/20 dark:border-white/20 p-5 sm:p-6">
      <figcaption className="mb-4 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
        Pipeline · sources → ingest → serving
      </figcaption>
      <svg
        viewBox="0 0 480 340"
        role="img"
        aria-label="Diagram: three source systems feed one ingest and enrichment layer, which serves analytics, an LLM copilot and governed data."
        className="block h-auto w-full text-[var(--text-primary)]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        {/* Connectors */}
        <g fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25">
          {inPaths.map((d, i) => (
            <path key={`in-${i}`} d={d} />
          ))}
          {outPaths.map((d, i) => (
            <path key={`out-${i}`} d={d} />
          ))}
        </g>

        {/* Flow dots (skipped under reduced motion) */}
        {!reduceMotion && (
          <g fill="var(--accent)">
            {inPaths.map((d, i) => (
              <circle key={`dot-in-${i}`} r="3">
                <animateMotion dur={FLOW_DUR} repeatCount="indefinite" path={d} begin={`${i * 0.6}s`} />
              </circle>
            ))}
            {outPaths.map((d, i) => (
              <circle key={`dot-out-${i}`} r="3">
                <animateMotion dur={FLOW_DUR} repeatCount="indefinite" path={d} begin={`${1.4 + i * 0.6}s`} />
              </circle>
            ))}
          </g>
        )}

        {/* Sources */}
        {SOURCES.map((s) => (
          <g key={s.label}>
            <rect x={SRC_X} y={s.y} width={SRC_W} height={BOX_H} fill="none" stroke="currentColor" strokeOpacity="0.5" />
            <text x={SRC_X + 12} y={s.y + BOX_H / 2 + 4} fontSize="15" fill="currentColor">
              {s.label}
            </text>
          </g>
        ))}

        {/* Hub */}
        <rect x={HUB_X} y={HUB_Y} width={HUB_W} height={HUB_H} fill="currentColor" />
        <text x={HUB_X + HUB_W / 2} y={hubMidY - 4} fontSize="15" textAnchor="middle" fill="var(--bg-main)">
          Ingest
        </text>
        <text x={HUB_X + HUB_W / 2} y={hubMidY + 14} fontSize="15" textAnchor="middle" fill="var(--bg-main)">
          & enrich
        </text>

        {/* Outputs */}
        {OUTPUTS.map((o) => (
          <g key={o.label}>
            <rect x={OUT_X} y={o.y} width={OUT_W} height={BOX_H} fill="none" stroke="currentColor" strokeOpacity="0.5" />
            <text x={OUT_X + 12} y={o.y + BOX_H / 2 + 4} fontSize="15" fill="currentColor">
              {o.label}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
