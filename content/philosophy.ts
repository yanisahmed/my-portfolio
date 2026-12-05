/**
 * Development philosophy.
 *
 * These are working principles, written in the first person. No invented
 * quotations or attributed statements.
 */

export type Principle = {
  index: string;
  title: string;
  body: string;
};

export const philosophy: Principle[] = [
  {
    index: '01',
    title: 'Build for real users',
    body:
      'Someone is going to use this on a phone, on a slow connection, in a hurry. That person is the reason the code exists — not the mockup, and not the framework.',
  },
  {
    index: '02',
    title: 'Performance is a feature',
    body:
      'Speed is not a finishing pass. It shapes the architecture, the assets and the data access from the first commit.',
  },
  {
    index: '03',
    title: 'Usability over decoration',
    body:
      'An interface should explain itself. When a design decision makes the product harder to use, the design decision is what changes.',
  },
  {
    index: '04',
    title: 'Solve the actual problem',
    body:
      'The brief is a starting point, not the answer. Often the real requirement sits one layer below what was asked for — finding that layer is the job.',
  },
  {
    index: '05',
    title: 'Keep it maintainable',
    body:
      'The code is read more often than it is written. Clear structure, honest naming and fewer moving parts pay back every single time.',
  },
  {
    index: '06',
    title: 'Say what is really happening',
    body:
      'Straight answers about scope, timing and trade-offs. Clients are better served by a clear expectation than a pleasant surprise.',
  },
];
