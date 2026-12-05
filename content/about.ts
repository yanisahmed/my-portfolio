/**
 * About section copy.
 *
 * The client and project counts are self-reported professional figures.
 * No client logos, revenue figures or third-party endorsements are claimed.
 */

export type Milestone = {
  year: string;
  label: string;
  detail: string;
};

export const about = {
  heading: 'Building for the web since 2013.',
  lead:
    'I started building websites because the work was concrete — a problem on screen, a fix, a client who could use it the same day. More than a decade later, that is still how I prefer to work.',
  paragraphs: [
    'My background is in Computer Science and Engineering, and most of my experience is hands-on: freelance client work since 2013, technical support and maintenance contracts, and training the next batch of developers in web development and ICT along the way.',
    'The work has moved from static business websites toward full-stack applications — Next.js and React on the front, Django and Express behind it, PostgreSQL and MongoDB underneath. What has not changed is the approach: understand the business problem first, then write the smallest amount of code that solves it properly.',
    'Alongside delivery I have kept teaching, and I keep studying — data analysis, machine learning, Docker and AWS, and how software architecture patterns fit together. The interest is practical rather than academic: I want to know what makes a system easier to run, cheaper to host and simpler for whoever maintains it next.',
  ],
  milestones: [
    { year: '2013', label: 'Started freelancing', detail: 'Building websites for clients directly.' },
    { year: '2014', label: 'Began teaching', detail: 'Web development training at Primitive Solutions.' },
    { year: '2017', label: 'Wider technical remit', detail: 'IT specialist work covering hosting, email and migrations.' },
    { year: 'Today', label: 'Full-stack and applied AI', detail: 'Applications, data work and machine learning in progress.' },
  ],
} as const;
