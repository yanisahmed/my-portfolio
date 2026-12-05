/**
 * Project catalogue — the single source of truth for the work section.
 *
 * Every feature listed here was verified against source code, a live
 * deployment, or the project README during the build. Nothing is inferred
 * from screenshots or marketing copy.
 *
 * Adding a project = adding one object to this array. No component changes.
 */

export type ProjectStatus = 'verified' | 'unverified' | 'future';

export type MockupKind = 'browser' | 'phone' | 'dashboard' | 'none';

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  /** The problem the project solves. */
  problem: string;
  /** What I personally contributed. */
  contribution: string;
  /** Verified capabilities only. */
  features: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** True when the live deployment could not be reached at verification time. */
  liveUnreachable?: boolean;
  mockup: MockupKind;
  status: ProjectStatus;
  /** Short note shown on the card, e.g. "In development". */
  statusNote?: string;
};

export const projects: Project[] = [
  {
    slug: 'cv-builder',
    index: '01',
    name: 'CV Builder',
    tagline: 'A résumé builder that exports one clean, continuous PDF.',
    description:
      'A browser-based CV builder with a live preview, two selectable layouts, and client-side export to a single continuous PDF page.',
    problem:
      'Most CV tools split a long résumé across several PDF pages, and most builders send personal data to a server. This one lets someone assemble a CV entirely in the browser and export it as one unbroken page.',
    contribution:
      'Built the full application — the editing form, the live preview, both template layouts, browser persistence, and the PDF export pipeline.',
    features: [
      'Live split view: edit the form on the left, see the formatted CV update on the right.',
      'Two selectable layouts — a Classic light-blue-header template and a Europass-style dark-sidebar template.',
      'PDF export that rasterises the preview and writes it to a single custom-sized page, so a long CV stays one continuous sheet instead of being split across A4 pages.',
      'Automatic persistence to browser localStorage, so a refresh or closed tab never loses edits.',
      'One-click reset that restores the starting template content.',
      'Sections for contact details, experience, education, languages and skills, certifications and links.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'html2canvas', 'jsPDF'],
    liveUrl: 'https://buildmycv-pro.vercel.app/',
    repoUrl: 'https://github.com/yanisahmed/buildmycv',
    mockup: 'browser',
    status: 'verified',
  },
  {
    slug: 'law-firm-website',
    index: '02',
    name: 'Law Firm Website',
    tagline: 'A six-page marketing site for a legal practice.',
    description:
      'A complete, responsive marketing website concept for a law firm, built with plain HTML, CSS and JavaScript.',
    problem:
      'A legal practice needs a site that communicates seriousness and trust on a phone, gives prospective clients the right next step, and still loads fast on slow connections.',
    contribution:
      'Designed and built the site end to end — page structure, responsive layout system, navigation behaviour, and search-engine markup.',
    features: [
      'Six pages: home, about, practice areas, attorneys, contact, and a consistent shared header and footer.',
      'Six practice areas presented as scannable cards — business and commercial, family law, real estate, personal injury, estate planning and criminal defence.',
      'Responsive navigation that collapses to a toggleable menu on small screens.',
      'Embedded schema.org LegalService structured data with name, address, phone and email.',
      'Per-page Open Graph tags, canonical URLs, and a meta description written for search results.',
      'A working contact page with an inquiry form alongside direct visit and call details.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    liveUrl: 'https://yanisahmed.github.io/law-firm-website/',
    repoUrl: 'https://github.com/yanisahmed/law-firm-website',
    mockup: 'browser',
    status: 'verified',
  },
  {
    slug: 'event-management',
    index: '03',
    name: 'Event Management',
    tagline: 'A Django application for running events, categories and participants.',
    description:
      'A full-stack event management application on Django 5.2 with PostgreSQL, a public event listing and a complete admin dashboard.',
    problem:
      'Organising an event means keeping the event itself, its category and the people attending in one place — and being able to update all three without touching the database by hand.',
    contribution:
      'Built the Django application — data models, forms, views, URL routing, the public frontend templates and the admin dashboard.',
    features: [
      'Event model with name, date, location, description, category and a status of Scheduled, Ongoing, Completed or Cancelled.',
      'Participant records with name and email, linked to events through a many-to-many relationship.',
      'Category model with a default category that new events fall back to automatically.',
      'A full CRUD dashboard covering events, participants and categories — create, edit and delete for each.',
      'A public frontend with a home page and per-event detail pages.',
      'PostgreSQL configured for deployment through dj-database-url and psycopg2, with Gunicorn and WhiteNoise for the server.',
    ],
    tech: ['Python', 'Django', 'PostgreSQL', 'Tailwind CSS', 'Gunicorn'],
    liveUrl: 'https://python-event-management.onrender.com/',
    liveUnreachable: true,
    mockup: 'dashboard',
    status: 'verified',
  },
  {
    slug: 'daily-hisab',
    index: '04',
    name: 'Daily Hisab',
    tagline: 'A mobile expense-tracking concept built with Expo and React Native.',
    description:
      'An early-stage React Native concept for recording and reviewing daily spending, using Expo Router and TypeScript.',
    problem:
      'Daily spending is only useful if recording it takes seconds. The goal of this concept is a one-thumb flow — log an expense, see where the money went.',
    contribution:
      'Set up the mobile project — Expo Router file-based structure, TypeScript configuration, the themed component set and the first pass of the expense data layer.',
    features: [
      'Expo Router file-based routing with an index screen and a dynamic detail route.',
      'A TypeScript data layer for expenses, currently seeded with sample entries.',
      'A reusable themed component set covering text, views, collapsible panels and parallax scrolling.',
      'Dark and light colour schemes wired through React Navigation theming.',
    ],
    tech: ['React Native', 'Expo', 'TypeScript', 'React Navigation'],
    repoUrl: 'https://github.com/yanisahmed/rn-daily-hisab',
    mockup: 'phone',
    status: 'future',
    statusNote: 'In development — prototype stage',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  return projects[(safeIndex + 1) % projects.length] as Project;
}
