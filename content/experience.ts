/**
 * Professional timeline.
 *
 * Several of these roles overlapped. They are presented as concurrent
 * engagements — freelance client work alongside training roles — and are
 * not presented as a sequence of full-time positions.
 */

export type RoleType = 'Freelance' | 'Contract' | 'Part-time';

export type Role = {
  period: string;
  title: string;
  organisation: string;
  type: RoleType;
  summary: string;
  points: string[];
};

export const experience: Role[] = [
  {
    period: '2013 — Present',
    title: 'Freelance Web Developer',
    organisation: 'Independent Client Work',
    type: 'Freelance',
    summary:
      'Building and maintaining websites for clients across freelance marketplaces and direct engagements.',
    points: [
      'Designed, built and launched websites for 150+ clients across a range of business types.',
      'Handled ongoing improvements, content updates and day-to-day technical support.',
      'Worked directly with clients to understand the requirement before writing any code.',
    ],
  },
  {
    period: 'January 2014 — January 2016',
    title: 'Web Development Trainer',
    organisation: 'Primitive Solutions',
    type: 'Part-time',
    summary:
      'Taught web development and supported learners through practical, project-based training.',
    points: [
      'Taught HTML, CSS and JavaScript fundamentals to students learning web development.',
      'Supported learners through their own build projects and worked through their errors with them.',
      'Covered development tooling and the practical workflow of shipping a site.',
    ],
  },
  {
    period: 'January 2016 — January 2022',
    title: 'Part-Time ICT Trainer',
    organisation: 'Hemu Tinpara High School',
    type: 'Part-time',
    summary:
      'Delivered ICT teaching and training responsibilities alongside continuing freelance work.',
    points: [
      'Taught ICT and computer fundamentals across the school curriculum.',
      'Guided students through practical assignments and assessed their progress.',
      'Maintained teaching materials and the equipment used during practical sessions.',
    ],
  },
  {
    period: 'March 2017 — Present',
    title: 'IT Specialist',
    organisation: 'ForceTrainBetter',
    type: 'Contract',
    summary:
      'Remote technical work covering website development and maintenance, hosting, email automation and migrations.',
    points: [
      'Built and maintained websites and handled recurring site fixes on an ongoing basis.',
      'Managed hosting, domains and DNS, and configured email delivery and automation.',
      'Ran website migrations and provided post-migration support and monitoring.',
    ],
  },
  {
    period: 'Ongoing',
    title: 'Continuing Study',
    organisation: 'Self-directed',
    type: 'Freelance',
    summary:
      'Continued development into modern application architecture, data work and applied machine learning.',
    points: [
      'Working through data analysis and exploratory data analysis workflows.',
      'Studying machine learning fundamentals and applying them to practical problems.',
      'Building familiarity with Docker, AWS and wider software architecture patterns.',
    ],
  },
];
