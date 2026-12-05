# Yanis Ahmed — Portfolio

Personal portfolio for Yanis Ahmed, a software engineer and full-stack web
developer. One landing page covering work, about, expertise, experience and
contact, plus a case-study page per project.

## Stack

- **Next.js 16** (App Router, Turbopack) with **React 19**
- **TypeScript** in strict mode (`strict` + `noUncheckedIndexedAccess`)
- **Tailwind CSS 4** — CSS-first configuration through `@theme` in `app/globals.css`
- **Motion for React** (`motion/react`) for UI animation and transitions
- **Lucide React** for icons
- **next/font** (Instrument Serif, Inter, JetBrains Mono) and **next/image**
- **ESLint** (`next/core-web-vitals` + `next/typescript`)
- **Playwright** for end-to-end tests

Server Components are the default. Client Components (`'use client'`) are used
only for interactive or animated UI: the nav, mobile menu, the scroll-progress
spine, back-to-top, the copy-email button and the animated metric counters.

### A note on GSAP

The brief allows GSAP + ScrollTrigger "only when genuinely necessary." A
pinned, scroll-scrubbed horizontal Work gallery was built with GSAP, tested,
and then **removed**: the pin hijacked vertical scrolling, fought the site's
own anchor navigation and back-to-top control, and left the project cards
clickable only at particular scroll positions — all of which violate the
accessibility and mobile-performance requirements. The Work section is now a
plain responsive grid, and every scroll-reveal, hover and entrance is handled
by Motion or CSS, so no second animation library is shipped.

## Project layout

```
app/                    routes only
  layout.tsx            fonts, metadata, JSON-LD, nav/footer/spine
  page.tsx              landing page (composes the sections)
  projects/[slug]/      case study (generateStaticParams + generateMetadata)
  sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx
components/
  layout/               Nav, MobileMenu, Spine, Footer, BackToTop
  sections/             Hero, Work, About, Expertise, Experience, Testimonials, Contact
  work/                 WorkGrid, ProjectCard, ProjectMockup
  ui/                   Section, Reveal, Tag, ButtonLink, Metric, CopyEmailButton, …
  hero/                 HeroGrid, HeroFragments
content/                typed data — the single source of truth
  site.ts  projects.ts  skills.ts  experience.ts  services.ts
  about.ts  metrics.ts  philosophy.ts  testimonials.ts
lib/                    seo.ts, utils.ts
tests/e2e/              Playwright specs
```

Content lives in `content/*.ts` as typed data modules. Adding a project is one
object in `content/projects.ts` — no component changes. Placeholders (for
example an unconfirmed LinkedIn URL or a résumé PDF) are hidden from the UI
rather than faked.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:e2e` | Playwright (builds and serves, then tests) |
| `npm run test:e2e:ui` | Playwright UI mode |

Install the Playwright browser once with `npx playwright install chromium`.

## Deployment — Vercel

Deployed to Vercel (`vercel.json` pins the framework and build command).

Set one environment variable for Production and Preview:

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The public origin, e.g. `https://<project>.vercel.app`. Used for canonical URLs, `sitemap.xml`, `robots.txt` and JSON-LD. Falls back to `http://localhost:3000` when unset. |

Because the URL depends on the generated domain, set it after the first
deploy and then redeploy.

## Accessibility & performance

- Semantic landmarks, a skip link, labelled controls, visible focus rings.
- The mobile menu traps focus, closes on `Escape`, and restores focus.
- `prefers-reduced-motion` is respected everywhere — via the global CSS block
  and a hydration-safe `useSyncExternalStore` hook — with no hydrated markup
  differences and no runtime errors (asserted in the E2E suite).
- Server Components keep client JavaScript small; only interactive islands
  hydrate.
- Metadata, Open Graph/Twitter cards, a generated OG image, `sitemap.xml`,
  `robots.txt`, and `Person` / `WebSite` / `CreativeWork` structured data.
