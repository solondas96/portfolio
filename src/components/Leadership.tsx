import React from 'react';
import { motion } from 'motion/react';

// Compact "How I lead" block, rendered at the end of the Experience section.
export default function Leadership({ data }: { data: { area: string; details: string }[] }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="grid gap-6 border-t border-black/20 dark:border-white/20 pt-5 lg:grid-cols-[1fr_2fr]"
      >
        <p className="section-kicker">How I lead</p>
        <ul className="flex flex-col divide-y divide-black/10 dark:divide-white/10">
          {data.map((item) => (
            <li key={item.area} className="grid gap-2 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
              <h3 className="text-base font-medium text-[#151514] dark:text-[#f4f0e8]">{item.area}</h3>
              <p className="text-sm leading-relaxed text-[#4d4c47] dark:text-[#b5b2a8]">{item.details}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
