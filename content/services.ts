/**
 * Expertise — the problems I solve, phrased as client outcomes rather than
 * a list of technologies. Each entry names the business problem and the value.
 */

export type Service = {
  index: string;
  title: string;
  /** The business problem this solves. */
  problem: string;
  /** What the client gets. */
  value: string;
  detail: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    index: '01',
    title: 'Web Application Development',
    problem:
      'The business has outgrown the website — order forms, tracking, accounts or internal workflow now need a real application behind them.',
    value:
      'A working application that handles the real workflow, backed by a database that keeps the data.',
    detail:
      'I build applications end to end: the data model, the API, the interface, and the deployment. Django and Express for the backend, React and Next.js on the front.',
    deliverables: [
      'Data model and database schema',
      'REST API with validation',
      'Authenticated user flows',
      'Responsive application interface',
      'Deployment and handover documentation',
    ],
  },
  {
    index: '02',
    title: 'Frontend Engineering',
    problem:
      'The design exists, but turning it into something fast, responsive and maintainable is the part that gets skipped.',
    value:
      'An interface that matches the design, loads quickly, and stays easy to change as the product grows.',
    detail:
      'Component-driven React and Next.js work with TypeScript, built around semantic HTML, keyboard accessibility and a design token system rather than one-off styles.',
    deliverables: [
      'Typed, reusable component library',
      'Responsive layouts across breakpoints',
      'Accessible semantics and focus states',
      'Image and font optimisation',
      'Front-end performance tuning',
    ],
  },
  {
    index: '03',
    title: 'Business Website Development',
    problem:
      'The business needs a site that explains what it does and makes it easy to get in touch — without becoming a project to maintain.',
    value:
      'A professional, fast website that presents the business clearly and turns visitors into enquiries.',
    detail:
      'Marketing and company sites built with modern tooling or a maintained CMS, structured for search engines and written in plain language that answers what a customer is actually asking.',
    deliverables: [
      'Page structure and content direction',
      'Responsive build and design system',
      'On-page SEO and structured data',
      'Contact and enquiry flow',
      'Analytics and search console setup',
    ],
  },
  {
    index: '04',
    title: 'API Integration and Backend Development',
    problem:
      'Existing systems need to talk to each other, and the data between them is currently moved by hand.',
    value:
      'The systems exchange data automatically, with the validation and error handling that makes that trustworthy.',
    detail:
      'REST API design and integration between services, third-party payment and platform APIs, background jobs, and database work in PostgreSQL or MongoDB.',
    deliverables: [
      'API contract and endpoint design',
      'Authentication and authorisation',
      'Third-party service integration',
      'Error handling and validation',
      'Documentation for the consuming side',
    ],
  },
  {
    index: '05',
    title: 'Website Performance Optimization',
    problem:
      'The site is slow, and slow sites lose enquiries before the page has finished loading.',
    value:
      'Measurably faster pages, better Core Web Vitals, and less bandwidth used on every visit.',
    detail:
      'I profile the real bottlenecks first, then fix them: asset weight, render-blocking resources, caching headers, database query cost and layout stability.',
    deliverables: [
      'Before-and-after performance measurements',
      'Asset and image optimisation',
      'Caching and CDN configuration',
      'Query and render-path improvements',
      'A repeatable maintenance checklist',
    ],
  },
  {
    index: '06',
    title: 'Website Maintenance and Technical Troubleshooting',
    problem:
      'Something is broken, the site is down, or a form stopped working — and it needs to be fixed today.',
    value:
      'A working site, a clear explanation of what happened, and a plan so it does not happen again.',
    detail:
      'Ongoing maintenance and support: uptime monitoring, hosting and domain management, email delivery and automation, plugin and CMS updates, and emergency troubleshooting.',
    deliverables: [
      'Monitoring and uptime alerts',
      'Hosting, domain and DNS management',
      'Email configuration and automation',
      'Security updates and backups',
      'Documented incident handling',
    ],
  },
  {
    index: '07',
    title: 'WordPress Development',
    problem:
      'The team needs to publish and edit content themselves without waiting on a developer every time.',
    value:
      'A WordPress site the team can actually run, with the design and performance intact.',
    detail:
      'Custom themes and blocks, page builders, WooCommerce stores, plugin work and careful migration of existing content into WordPress.',
    deliverables: [
      'Custom theme or block development',
      'WooCommerce store setup',
      'Content migration and redirects',
      'Plugin integration and hardening',
      'Editor training and documentation',
    ],
  },
  {
    index: '08',
    title: 'Website Migration and Deployment',
    problem:
      'The current site is slow, insecure, or on a platform the business has outgrown — and moving it risks losing rankings.',
    value:
      'A controlled move to a better platform with search equity, links and analytics carried across.',
    detail:
      'Migration planning and execution: staging builds, content transfer, 301 redirect mapping, DNS cutover, and post-migration monitoring to catch anything that slips.',
    deliverables: [
      'Migration plan and staging build',
      'Content and URL transfer',
      '301 redirect mapping',
      'DNS cutover and SSL',
      'Post-migration verification and monitoring',
    ],
  },
];
