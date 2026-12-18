# Solon Das Portfolio

Personal portfolio for Solon Das, focused on data engineering leadership, GenAI systems, and applied AI product work.

## Highlights

- Animated, responsive single-page portfolio built with React and Vite
- Data-driven content model powered by [src/data/resume.json](src/data/resume.json)
- Projects section with live in-app sandboxes, repository links, and a CLI-style mode
- Built-in Dark Mode and Light Mode with system preference detection

## Tech Stack

- React 19
- Vite 6
- Tailwind CSS 4
- Motion
- Lucide React

## Local Development

Prerequisites:
- Node.js 18+

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

The app runs on http://localhost:3000.

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Scripts

- `npm run dev`: Start Vite dev server at port 3000
- `npm run build`: Create production build in [dist](dist)
- `npm run preview`: Preview production build locally
- `npm run lint`: TypeScript type-check (`tsc --noEmit`)
- `npm run clean`: Remove build output

## Project Structure

```text
.
├── public
│   ├── photos            # drop Photography images here (see its README)
│   ├── favicon.svg, apple-touch-icon.png, og-image.png
│   ├── robots.txt, sitemap.xml
│   └── logos
├── src
│   ├── components        # one component per section, plus modals
│   ├── context           # theme
│   ├── data              # all content (see Content Updates)
│   ├── hooks             # useFocusTrap
│   ├── lib               # optional analytics
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html            # SEO tags, JSON-LD, noscript fallback
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Content Updates

Content is spread across a few files. Edit the file that matches what you want to change:

| Content | File |
|---|---|
| Name, headline, summary, links, `availability` (Hero badge and CTA line) | [src/data/resume.json](src/data/resume.json) `basics` / `availability` |
| Experience, achievements (`featured` ones show in the Hero), leadership, skills | [src/data/resume.json](src/data/resume.json) |
| Education, certifications, testimonials (with `excerpt`) | [src/data/resume.json](src/data/resume.json) |
| Project cards, sandbox and terminal commands | [src/data/projects.ts](src/data/projects.ts) |
| Architecture case studies | [src/data/caseStudies.ts](src/data/caseStudies.ts) |
| Medium articles | [src/data/articles.ts](src/data/articles.ts) |
| Photography grid (`PHOTOS`) and Instagram accounts | [src/data/photos.ts](src/data/photos.ts), with images in [public/photos](public/photos) |
| Resume PDF | [src/data/resume.pdf](src/data/resume.pdf) |

## SEO and Site URL

The canonical site URL is a placeholder, `https://solondas96.github.io/portfolio/`. Once the final domain is set, change it in three places: the top of [index.html](index.html) (canonical, Open Graph, Twitter and JSON-LD tags), [public/robots.txt](public/robots.txt) and [public/sitemap.xml](public/sitemap.xml).

The Open Graph image is [public/og-image.png](public/og-image.png) (1200×630). Replace the file to change it.

## Analytics (optional)

Page analytics are off by default. They turn on only when both build-time variables are set. Plausible and Umami both work; no cookies and no consent banner are needed.

| Variable | Example (Plausible) | Example (Umami) |
|---|---|---|
| `VITE_ANALYTICS_DOMAIN` | `yourdomain.com` | your website ID |
| `VITE_ANALYTICS_SRC` | `https://plausible.io/js/script.js` | `https://your-umami-host/script.js` |

For GitHub Pages, add both as repository variables (**Settings** > **Secrets and variables** > **Actions** > **Variables**). The workflow in [deploy.yml](.github/workflows/deploy.yml) passes them into the build. For local builds, set them in the shell before `npm run build`.

Three custom events are tracked when the provider supports them: `resume_open`, `email_click` and `project_play`. The code is in [src/lib/analytics.ts](src/lib/analytics.ts).

## Deployment

### GitHub Pages (Automated via GitHub Actions)

This project includes a ready-to-use GitHub Actions workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml) that builds and deploys the site automatically upon pushing to `main`.

To enable GitHub Pages in your repository:
1. Go to repository **Settings** on GitHub.
2. Select **Pages** in the left sidebar.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab).

### Manual / Other Static Hosts

Build command:

```bash
npm run build
```

Publish the generated [dist](dist) directory.

