import React, { lazy, Suspense, useCallback, useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { PHOTOS, PHOTO_ACCOUNTS } from '../data/photos';

// Code-split: the lightbox is fetched on the first photo click.
const PhotoLightbox = lazy(() => import('./PhotoLightbox'));

// Photography section. With photos in data/photos.ts: a grid with a lightbox.
// Without them: a single compact strip with the two Instagram links.
export default function Photography() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setOpenIndex(null), []);

  const accounts = Object.values(PHOTO_ACCOUNTS);

  if (PHOTOS.length === 0) {
    return (
      <section id="photography" className="portfolio-section px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-y border-black/20 dark:border-white/20 py-5">
          <p className="section-kicker">Off the clock: photography</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs">
            {accounts.map((account) => (
              <a
                key={account.handle}
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#151514] dark:text-[#f4f0e8] hover:text-[#e34f3c] transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{account.label}</span>
                <span className="text-[#6c6b64] dark:text-[#a8a69e]">{account.handle}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="photography" className="portfolio-section px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="grid gap-6 border-t border-black/20 dark:border-white/20 pt-5 lg:grid-cols-[1fr_2fr]"
        >
          <p className="section-kicker">Off the clock: photography</p>
          <h2 className="section-title text-[#151514] dark:text-[#f4f0e8]">
            Light, shadow & stories in between.
          </h2>
        </motion.div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {PHOTOS.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e34f3c]"
              aria-label={`Enlarge: ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </button>
          ))}
        </div>

        <p className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
          {accounts.map((account) => (
            <a
              key={account.handle}
              href={account.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#151514] dark:text-[#f4f0e8] hover:text-[#e34f3c] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{account.handle}</span>
            </a>
          ))}
        </p>

        {openIndex !== null && (
          <Suspense fallback={null}>
            <PhotoLightbox
              photos={PHOTOS}
              index={openIndex}
              onClose={closeLightbox}
              onChange={setOpenIndex}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
}
