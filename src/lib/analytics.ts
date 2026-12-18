// Optional, privacy-friendly page analytics (Plausible or Umami).
// Off by default: nothing is injected and no events are sent unless VITE_ANALYTICS_DOMAIN
// and VITE_ANALYTICS_SRC are set at build time. No cookies, no consent banner.

type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
    umami?: { track: (event: string, data?: EventProps) => void };
  }
}

export function initAnalytics() {
  const domain = import.meta.env.VITE_ANALYTICS_DOMAIN;
  const src = import.meta.env.VITE_ANALYTICS_SRC;
  if (!domain || !src) return;

  const script = document.createElement('script');
  script.defer = true;
  script.src = src;
  // Plausible reads data-domain; Umami reads data-website-id. Set both; each ignores the other.
  script.setAttribute('data-domain', domain);
  script.setAttribute('data-website-id', domain);
  document.head.appendChild(script);
}

// Sends a custom event if a provider is loaded. Safe to call when analytics is off.
export function trackEvent(name: 'resume_open' | 'email_click' | 'project_play', props?: EventProps) {
  if (typeof window === 'undefined') return;
  try {
    if (window.plausible) window.plausible(name, props ? { props } : undefined);
    else if (window.umami) window.umami.track(name, props);
  } catch {
    // Analytics must never break the page.
  }
}
