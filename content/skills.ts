/**
 * Technology stack, grouped by role.
 *
 * No proficiency percentages and no ratings — the grouping conveys where the
 * depth sits, and the "focus" field marks the areas I work in most often.
 * AI/ML entries are listed as areas of active study and exploration.
 */

export type StackItem = {
  name: string;
  focus: boolean;
};

export type StackGroup = {
  label: string;
  note: string;
  items: StackItem[];
};

export const skills: StackGroup[] = [
  {
    label: 'Frontend',
    note: 'Interfaces, layouts and the performance work around them.',
    items: [
      { name: 'React', focus: true },
      { name: 'Next.js', focus: true },
      { name: 'TypeScript', focus: true },
      { name: 'Tailwind CSS', focus: true },
      { name: 'JavaScript', focus: true },
      { name: 'HTML5', focus: true },
      { name: 'CSS3', focus: true },
      { name: 'Responsive Design', focus: true },
    ],
  },
  {
    label: 'Backend',
    note: 'Server-side logic, APIs and the data layer underneath.',
    items: [
      { name: 'Python', focus: true },
      { name: 'Django', focus: true },
      { name: 'Node.js', focus: true },
      { name: 'Express.js', focus: true },
      { name: 'REST APIs', focus: true },
    ],
  },
  {
    label: 'Databases',
    note: 'Relational and document stores, with a focus on PostgreSQL.',
    items: [
      { name: 'PostgreSQL', focus: true },
      { name: 'MongoDB', focus: false },
    ],
  },
  {
    label: 'Tools and Deployment',
    note: 'Version control, hosting and the workflows that keep it all live.',
    items: [
      { name: 'Git and GitHub', focus: true },
      { name: 'Vercel', focus: true },
      { name: 'Render', focus: true },
      { name: 'WordPress', focus: true },
      { name: 'Docker', focus: false },
      { name: 'AWS', focus: false },
      { name: 'Domain and Hosting', focus: true },
    ],
  },
  {
    label: 'AI and Machine Learning',
    note: 'Active study and exploration — building and evaluating models, and working with data.',
    items: [
      { name: 'Artificial Intelligence', focus: false },
      { name: 'Machine Learning', focus: false },
      { name: 'Data Analysis and EDA', focus: false },
    ],
  },
];
