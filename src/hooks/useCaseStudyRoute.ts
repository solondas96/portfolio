import { useCallback, useEffect, useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/caseStudies';

const PREFIX = '#case-studies/';

export const caseStudyHash = (id: string) => `${PREFIX}${id}`;

function studyFromHash(): CaseStudy | null {
  const { hash } = window.location;
  if (!hash.startsWith(PREFIX)) return null;
  return CASE_STUDIES.find((s) => s.id === hash.slice(PREFIX.length)) ?? null;
}

// Keeps the open case study in the URL (#case-studies/<id>), so each one can be
// linked to directly and the browser's Back button closes it.
export function useCaseStudyRoute() {
  const [study, setStudy] = useState<CaseStudy | null>(studyFromHash);
  // True while the open study has its own history entry that closing should undo.
  const pushed = useRef(false);

  useEffect(() => {
    // Opened from a shared link: put the section behind the dialog.
    if (studyFromHash()) {
      document.getElementById('case-studies')?.scrollIntoView({ behavior: 'instant' });
    }
    // Fires for Back/Forward and for clicks on in-page #links.
    const sync = () => {
      pushed.current = false;
      setStudy(studyFromHash());
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const open = useCallback((next: CaseStudy) => {
    window.history.pushState(null, '', caseStudyHash(next.id));
    pushed.current = true;
    setStudy(next);
  }, []);

  const close = useCallback(() => {
    setStudy(null);
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    } else if (studyFromHash()) {
      window.history.replaceState(null, '', '#case-studies');
    }
  }, []);

  return { study, open, close };
}
