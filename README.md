# Tindal Holdings LLC

Marketing site for **Tindal Holdings LLC**, a lawn care company at 12021 178th Pl, Jamaica, NY 11434 (southeast Queens). Phone (347) 777-3497, email htindalllc@gmail.com.

Frontend only: React 18, Vite, React Router, Tailwind CSS, react-helmet-async and lucide-react. There is no backend, database or auth. GitHub Pages deploys it from `.github/workflows/frontend.yml` on every push to `main`.

Repository: https://github.com/Clintonkes/Tindal

## Design system

| | |
| --- | --- |
| Identity | Block-by-block lawn care for southeast Queens: an editorial field-notebook look where mowing stripes double as the city grid |
| Palette | Three core colours: Fog `#ECEEE5` (light background) · Loam `#1C1B17` (black) · **Fern `#23483A`** (the accent: buttons, links, motif, feature panels). Supporting tints: Paper `#F7F8F3` (cards on the light background) and Sprout `#9FD3A8` (Fern’s light tint, only for accent text and marks on black or green, where Fern itself is too dark to read). Every text pairing used passes WCAG AA |
| Type | Bricolage Grotesque (display) + Instrument Sans (body) |
| Layout | Editorial · floating chamfered nav bar · diagonal hero · sharp shapes with one 45° chamfer ("blade cut") on the top-right corner |
| Motif | The cut line: paired diagonal stripes like a freshly striped lawn. Used in eyebrows, list markers, the page-transition wipe, the ribbon, the progress bar, the loader, photo corners and the 404 |
| Logo | Chamfered Fern badge holding a light "T", over two cut lines (inverts on dark backgrounds): `src/components/Logo.jsx`, `public/favicon.svg` |

## Where things live

| What | File |
| --- | --- |
| Business details, colours, fonts, nav, hours, form settings, deploy paths | `src/config/site.js` (Tailwind and Vite read it too) |
| Services (overview sections and `/services/:slug` pages) | `src/data/services.js` |
| Photos, gallery, process, values, FAQ | `src/data/content.js` |
| Journal posts | `src/data/posts.js` (metadata) and `src/data/postBodies.jsx` (article text) |
| Form submission (the single placeholder submit function) | `src/lib/submitForm.js` |
| Design tokens and component classes (`.chamfer`, `.clip-cut`, `.btn-*`, `.eyebrow`, `.stripes`, `.tile`, `.input`) | `tailwind.config.js`, `src/index.css` |

## Routes

`/`, `/about`, `/services`, `/services/:slug` (6 services), `/pricing`, `/gallery`, `/faq`, `/blog`, `/blog/:slug` (2 posts), `/quote`, `/contact`, and a custom 404. The build generates `sitemap.xml` and `robots.txt` from `routes` in `src/config/site.js`.

## Forms

The quote wizard (5 steps, progress bar, live summary) and the contact form both validate in the browser, show a loading state and end on a success screen. Both call `submitForm()` in `src/lib/submitForm.js`, which is a **placeholder**: it waits about a second and resolves. Nothing is sent or stored. To make submissions real, replace its body with a `fetch()` to a form service or API and keep the return shape `{ reference }`.

## Details to confirm before launch

- **Hours** in `site.hours` are a sensible default (Mon–Fri 7 am–6 pm, Sat 8 am–2 pm, Sun closed). The brief left them blank.
- **Service policies** in the copy: free walk-through and quote, clippings mulched by default, rain-day rescheduling, and leaves bagged for collection (FAQ, pricing table, service pages).

The site deliberately has no trust bar, reviews or testimonials, team or credentials sections, founding-year or owner story, social links, service-areas page, or privacy and terms pages. Prices are not published: `/pricing` explains how quotes work.

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # outputs dist/
npm run preview
```

## Deploy

The site is served at **https://tindalholdings.org** (GitHub Pages, custom domain set in the repo's Pages settings). Canonical URLs, Open Graph tags, JSON-LD and `sitemap.xml` use that domain, from `site.deploy.domain` in `src/config/site.js` and the workflow's `DOMAIN`. The repo variable `CUSTOM_DOMAIN` overrides it.

DNS at the registrar (Namecheap) must point at GitHub Pages:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | clintonkes.github.io. |

The same build also works under a `/Tindal/` path: asset paths are relative, the router base is detected at runtime, and `public/404.html` redirects deep links back to `index.html`.

Photos are Pexels images, hot-linked from `images.pexels.com`.
