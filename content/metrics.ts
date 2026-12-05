/**
 * Professional achievements.
 *
 * These are self-reported figures and are labelled as such in the interface.
 * TODO(verify): reconcile the website and page-optimisation counts against
 * the current CV before launch.
 */

export type Metric = {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  note: string;
};

export const metrics: Metric[] = [
  {
    value: 10,
    suffix: '+',
    prefix: '',
    label: 'Years building for the web',
    note: 'Freelance since 2013.',
  },
  {
    value: 150,
    suffix: '+',
    prefix: '',
    label: 'Clients served',
    note: 'Across marketplaces and direct engagements.',
  },
  {
    value: 100,
    suffix: '+',
    prefix: '',
    label: 'Websites developed',
    note: 'Self-reported figure.',
  },
  {
    value: 100,
    suffix: '+',
    prefix: '',
    label: 'Pages optimised',
    note: 'Self-reported figure.',
  },
];
