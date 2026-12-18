import React, { useRef, useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const NUMBER_PATTERN = /^([^0-9.]*)([0-9.]+)(.*)$/;

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(() => {
    if (reduceMotion) return value;
    const match = value.match(NUMBER_PATTERN);
    if (match) return `${match[1]}0${match[3]}`;
    return '0';
  });

  useEffect(() => {
    if (!isInView) return;

    const match = value.match(NUMBER_PATTERN);
    if (!match || reduceMotion) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1] || '';
    const target = parseFloat(match[2]);
    const suffix = match[3] || '';
    const hasDecimal = match[2].includes('.');

    const duration = 1000;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      setDisplayValue(
        `${prefix}${hasDecimal ? current.toFixed(1) : Math.round(current)}${suffix}`
      );

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(update);
  }, [isInView, value, reduceMotion]);

  return <span ref={ref}>{displayValue}</span>;
}

export type ImpactItem = { title: string; metric: string };

// Compact stat strip shown under the hero summary. Data comes from the
// `achievements` entries in resume.json that have `"featured": true`.
export default function ImpactStrip({ items }: { items: ImpactItem[] }) {
  if (!items.length) return null;

  return (
    <dl className="grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-5 border-t border-black/20 dark:border-white/20 pt-5 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.title} className="flex flex-col gap-1.5">
          <dt className="order-2 font-mono text-[11px] uppercase tracking-wider text-[#6c6b64] dark:text-[#a8a69e]">
            {item.title}
          </dt>
          <dd className="order-1 m-0 font-mono text-3xl font-medium tracking-tight text-[#151514] dark:text-[#f4f0e8] sm:text-4xl">
            <Counter value={item.metric} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
