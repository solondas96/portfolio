import React from 'react';
import SectionHeader from './SectionHeader';

// Education as a plain list of rows, certifications as one inline list.
export default function Education({
  data,
  certifications = [],
}: {
  data: { degree: string; institution: string; dates: string }[];
  certifications?: string[];
}) {
  if ((!data || data.length === 0) && certifications.length === 0) return null;

  return (
    <section className="portfolio-section portfolio-section--minor px-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
        <SectionHeader
          variant="minor"
          kicker="Education"
          title="Education & Certifications"
          description="Formal study in data science, shaped by years of hands-on platform engineering."
        />

        {data.length > 0 && (
          <ol className="m-0 list-none border-t border-black/20 p-0 dark:border-white/20">
            {data.map((edu, index) => (
              <li
                key={index}
                className="grid gap-1.5 border-b border-black/20 py-5 dark:border-white/20 sm:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1fr)] sm:items-baseline sm:gap-6"
              >
                <p className="section-kicker">{edu.dates}</p>
                <h3 className="text-lg font-medium text-[var(--text-primary)]">{edu.degree}</h3>
                <p className="text-base text-[var(--text-muted)]">{edu.institution}</p>
              </li>
            ))}
          </ol>
        )}

        {certifications.length > 0 && (
          <div className="flex flex-col gap-3">
            <p className="section-kicker">Certifications</p>
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-base text-[var(--text-primary)]">
              {certifications.map((cert) => (
                <li key={cert} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[var(--text-muted)]" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
