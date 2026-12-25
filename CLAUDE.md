# CLAUDE.md

Instructions for Claude Code when working in this repo.

## What this is

Solon Das's personal portfolio: a single-page, static React site (no backend). It is deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

Stack: React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4 (configured in CSS, no `tailwind.config`), `motion` (`motion/react`) for animation, `lucide-react` for icons, `clsx` + `tailwind-merge`.

## Commands

```bash
npm install          # Node 18+ (CI uses Node 20)
npm run dev          # http://localhost:3000
npm run lint         # tsc --noEmit (this is the only check; there are no tests)
npm run build        # vite build + copies dist/index.html -> dist/404.html
npm run preview
```

Before saying a change is done, run `npm run lint` and `npm run build`. Both must pass.

## Layout

```
index.html               # SITE_URL comment, meta/OG/JSON-LD, <noscript> fallback, inline theme script (prevents wrong-theme flash)
src/main.tsx             # React root; calls initAnalytics()
src/App.tsx              # page order, section visibility, scroll-spy, ⌘K handler, lazy modals
src/index.css            # Tailwind import, dark variant, CSS-variable theme, global overrides, reduced-motion rule
src/context/ThemeContext.tsx
src/components/          # one component per section + modals/overlays
src/hooks/useFocusTrap.ts  # focus trap + focus restore for every dialog
src/hooks/useCaseStudyRoute.ts  # keeps the open case study in the URL (#case-studies/<id>)
src/lib/analytics.ts     # optional Plausible/Umami loader and trackEvent()
src/data/                # all content (see below)
public/                  # logos/*.svg, favicon.svg, apple-touch-icon.png, og-image.png, robots.txt, sitemap.xml, photos/
```

Section order (set in `App.tsx`): TopNav (with skip link) → Hero (single column: badge, name, summary with mobile "More", `ImpactStrip`, Resume and Email buttons, icon-only links) → TrustStrip → Experience (+ Leadership "How I lead") → CaseStudies → Projects → Skills ("Capabilities", a six-row list) → Writing → Testimonials → Education (+ certifications) → Photography → Contact (`ClosingCTA`, `#contact`) → footer.

Shared pieces: `SectionHeader.tsx` (kicker, title and lead text for every section; `variant="major"` or `"minor"`).

Nav items (`availableSections`): Hero, Experience, Case Studies, Projects, Capabilities, Writing, Testimonials, Education, Contact. Photography has no nav entry on purpose.

To add a section: create the component, render it in `App.tsx` inside `<div id="...">`, and add the same id to `availableSections` so it shows in the nav and scroll-spy.

## Where content lives

| Content | File |
|---|---|
| Basics, links, `availability`, experience, achievements (`featured` ones feed the Hero stat strip), leadership, skills, education, certifications, testimonials (with `excerpt`) | `src/data/resume.json` |
| Project cards, the sandbox modal and the terminal (`ls`, `play`, `cat`…) | `src/data/projects.ts` (`PROJECTS_DATA`, `ProjectItem` type) |
| Architecture case studies | `src/data/caseStudies.ts` (`CASE_STUDIES`) |
| Medium articles ("The Datum Theory") | `src/data/articles.ts` (`ARTICLES`) |
| Photography grid (`PHOTOS`) and Instagram account links (`PHOTO_ACCOUNTS`) | `src/data/photos.ts` (image files go in `public/photos/`) |
| Resume PDF in the modal | `src/data/resume.pdf` (imported by `ResumeModal.tsx`) |

Gotchas:
- Projects come only from `projects.ts`. The Projects section shows when `PROJECTS_DATA.length > 0`. `resume.json` has no projects key.
- A project with `liveUrl` (or `drivePreviewUrl`) opens in an iframe in `ProjectSandboxModal`, so the URL must allow framing. Set `isPlayable: true` to enable `play <id>` in the terminal.
- Projects render in array order, strongest first. `featured: true` gives a full card (three per row on desktop); the rest are compact rows. `caseStudyId` links a card to its case study.
- Case studies are shareable at `#case-studies/<id>`, so don't rename an `id` once it has been shared. Each one needs a `diagram` (lanes of stages), drawn by `ArchitectureDiagram.tsx`. Only put facts from the case study in it.
- Email links are `mailto:`. Contact also has a copy-address button for visitors with no mail app.
- When adding a project, keep `id` short and lowercase. The terminal matches and Tab-completes on it.
- `resume.json` is typed loosely (`as any` in places). Keep its existing key names.
- `availability.open: false` hides the Hero badge and the CTA roles line.
- Testimonial `excerpt` must be verbatim from that testimonial's `text`. "Read full" shows `text`.
- Phone number: removed on purpose. Don't reintroduce it in the Hero, palette, terminal or JSON-LD.
- Photography is empty by default (`PHOTOS = []`), which shows the compact Instagram strip. Adding entries switches to the grid and lightbox.

## SEO and site URL

`SITE_URL` is `https://solondas96.github.io/portfolio/` (a placeholder, see the comment at the top of `index.html`). It is written in `index.html` (canonical, OG, Twitter, JSON-LD), `public/robots.txt` and `public/sitemap.xml`. Change all three together when the final domain is known.

`og-image.png` and `apple-touch-icon.png` are static files. They were rendered once from SVG sources that are not in the repo. To change them, replace the PNG.

## Analytics

Off unless `VITE_ANALYTICS_DOMAIN` and `VITE_ANALYTICS_SRC` are set at build time (see README). Events: `resume_open`, `email_click`, `project_play`. Call `trackEvent()` from `src/lib/analytics.ts`. Never let it throw into the UI.

## Styling rules

- Theme colours are CSS variables in `src/index.css` (`--bg-main`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border*`, `--btn-primary-*`, `--badge-*`), with a light set on `:root` and a dark set on `html.dark` / `[data-theme="dark"]`. Use these variables (e.g. `text-[var(--text-primary)]`) rather than hardcoding colours.
- `--text-muted` must stay at or above 4.5:1 on `--bg-main` in both themes (light is 4.71, dark is 4.62).
- Dark mode is class-based: `@custom-variant dark (&:where(.dark, .dark *))`. `ThemeContext` toggles `.dark` and `data-theme` on `<html>` and stores the choice in `localStorage` under `theme`. If you change how the theme is stored, update the inline script in `index.html` too.
- **`index.css` has global overrides inside `.portfolio-shell`** that remap any class containing `bg-slate-9xx`, `border-white`, `border-slate`, `text-slate-`, `text-gray-`, `text-cyan-`, `text-orange-`, `rounded-2xl`/`rounded-3xl`. Those utilities will not render as their Tailwind defaults. If a style "doesn't work", check these overrides first.
- Current visual direction: warm off-white / near-black, monochrome, DM Sans + DM Mono, a single red accent (`--badge-*`). Recent commits deliberately removed multi-colour palettes. Don't reintroduce them unless asked.
- Every UI change must look right in both light and dark mode and on mobile (sections use `px-5 sm:px-8 lg:px-12`, `max-w-[1440px]`).
- For design work, follow `.github/skills/frontend-design/SKILL.md`.

## Accessibility rules

- Every dialog uses `role="dialog"`, `aria-modal="true"`, a label, and `useFocusTrap(ref, isOpen)`. The hook traps Tab and restores focus on close. Each dialog still handles Escape itself.
- Icon-only buttons need an `aria-label`. A `title` alone is not enough.
- Motion respects `prefers-reduced-motion`: `MotionConfig reducedMotion="user"` in `App.tsx`, the CSS rule in `index.css`, and the canvas loops in `DataFlowCanvas` and `AnimatedBackground` draw one static frame.

## Constraints

- It must stay a static site. Vite `base: './'` and the `404.html` copy are needed for GitHub Pages. Don't remove them or add server code.
- Don't add secrets. Nothing is injected into the client bundle from env vars except the optional `VITE_ANALYTICS_*` pair, which are public by design.
- Keep personal details (email, links) exactly as written in `resume.json` unless asked to change them.
- Don't change Swiss Re wording, metrics or project names unless asked.
- Conventional commit messages, matching history: `feat(scope): …`, `fix(scope): …`, `refactor(scope): …`, `perf: …`, `chore: …`, `docs: …`.

- **Accent (`--accent`) is for key moments only.** Use it on the hero title and status dot, the primary Email and Resume buttons, and hover/focus states. Never on static text, borders, metrics or decoration. In a 1440px screenshot, each section below the hero should show red in at most one or two places.
- **One border per card.** A card gets one outer border. Don't put bordered boxes inside bordered cards; use a hairline divider or plain text.
- **Pills are for project tech and article tags only.** Everything else (Experience stats and stack, case-study stack, capabilities) is a single DM Mono line.
- **Section spacing comes from `.portfolio-section` and `.portfolio-section--minor` in `index.css`.** Don't add `py-*` classes to sections, and render every section header through `SectionHeader`.
- **Type:** DM Sans for prose and headings, DM Mono (`font-mono`) for labels, metadata and data.

## Known follow-ups (not done yet)

1. Main JS chunk is ~448 KB (down from ~513 KB). The target was under 350 KB. The remaining weight is React, `motion` and the core page code. Next steps would be `LazyMotion` with `m.*` components, or splitting Experience and CaseStudies data.
2. `ResumeModal` is code-split, but its PDF asset is still emitted to `dist/assets` (about 86 KB).
