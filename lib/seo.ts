import type { Metadata } from 'next';
import { site } from '@/content/site';
import type { Project } from '@/content/projects';

/** Canonical absolute URL for a given path. */
export function absoluteUrl(path = '/'): string {
  const base = site.url.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Person schema. Only facts confirmed by the owner are included —
 * no alumniOf, awards, certifications or invented social profiles.
 */
export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: 'Software Engineer and Full-Stack Web Developer',
    description: site.description,
    knowsAbout: [
      'Web application development',
      'Frontend engineering',
      'Business website development',
      'REST API development',
      'Website performance optimization',
      'Website maintenance and technical support',
      'WordPress development',
      'Website migration and deployment',
    ],
    sameAs: ['https://github.com/yanisahmed'],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: 'en',
  };
}

export function buildCreativeWorkSchema(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.description,
    url: absoluteUrl(`/projects/${project.slug}`),
    ...(project.repoUrl ? { codeRepository: project.repoUrl } : {}),
    ...(project.liveUrl ? { liveUrl: project.liveUrl } : {}),
    keywords: project.tech.join(', '),
    author: { '@type': 'Person', name: site.name, url: site.url },
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Per-page metadata for a case study. */
export function buildCaseStudyMetadata(project: Project): Metadata {
  const title = `${project.name} — Case Study`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'article',
      title,
      description: project.description,
      url: absoluteUrl(`/projects/${project.slug}`),
      siteName: site.name,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.description,
    },
  };
}
