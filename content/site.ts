/**
 * Site-wide identity and contact details.
 * Every value here is either confirmed by the owner or explicitly marked
 * as a placeholder. Placeholders are hidden from the UI rather than faked.
 */

export const site = {
  name: 'Yanis Ahmed',
  monogram: 'YA',
  role: 'Software Engineer · Full-Stack Web Developer',
  tagline: 'Building fast, accessible web products since 2013.',
  description:
    'Software engineer and full-stack web developer with 10+ years of practical experience building business websites, web applications and doing performance work.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  email: 'yanisahmed12@gmail.com',
  location: 'Bangladesh',
} as const;

export type Social = {
  label: string;
  href: string;
  handle: string;
};

export const socials: Social[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/yanisahmed',
    handle: '@yanisahmed',
  },
  // TODO(verify): add the LinkedIn profile URL once supplied by the owner.
  // The link is omitted from the UI entirely until then — never fabricated.
  {
    label: 'LinkedIn',
    href: '',
    handle: '',
  },
  // TODO(verify): add the Upwork profile URL once supplied by the owner.
  {
    label: 'Upwork',
    href: '',
    handle: '',
  },
];

/** Social profiles that have a confirmed, reachable URL. */
export const activeSocials = socials.filter((s) => s.href.length > 0);

/** TODO(verify): drop the résumé PDF into /public and set this path. */
export const cv = {
  href: '',
  label: 'Download CV',
  unavailableLabel: 'CV coming soon',
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
