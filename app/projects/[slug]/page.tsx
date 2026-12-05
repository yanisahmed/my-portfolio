import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { projects, getProject, getNextProject } from '@/content/projects';
import { Tag } from '@/components/ui/Tag';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ProjectMockup } from '@/components/work/ProjectMockup';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildCaseStudyMetadata,
  buildCreativeWorkSchema,
} from '@/lib/seo';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found' };
  return buildCaseStudyMetadata(project);
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  const creativeWorkSchema = buildCreativeWorkSchema(project);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: absoluteUrl('/') },
    { name: 'Work', url: absoluteUrl('/#work') },
    { name: project.name, url: absoluteUrl(`/projects/${project.slug}`) },
  ]);

  return (
    <article className="pb-24 pt-[calc(var(--nav-h)+3rem)] sm:pt-[calc(var(--nav-h)+5rem)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="shell">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/#work" className="transition-colors hover:text-primary">
                Work
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-accent-hover">
              {project.name}
            </li>
          </ol>
        </nav>

        <div className="shell-grid">
          <div className="col-content">
            <div className="flex items-center gap-4">
              <span className="meta-label text-accent">§ {project.index}</span>
              <span className="meta-label">Case study</span>
              {project.status === 'future' && project.statusNote ? (
                <Tag active>{project.statusNote}</Tag>
              ) : null}
            </div>

            <h1 className="mt-7 text-h2">{project.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary">
              {project.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded bg-accent px-6 font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  View live
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded border border-line-bright bg-surface/40 px-6 font-medium text-primary transition-colors duration-200 hover:border-accent hover:text-accent-hover"
                >
                  <GithubIcon size={16} />
                  Repository
                </a>
              ) : null}
            </div>

            {project.liveUnreachable ? (
              <p className="mt-4 font-mono text-xs text-muted">
                Note: the live deployment may be offline — it runs on a free tier
                that sleeps.
              </p>
            ) : null}

            <div className="mt-14">
              <ProjectMockup
                kind={project.mockup}
                className="aspect-[16/9] w-full"
              />
            </div>

            <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <section aria-labelledby="problem-heading">
                <h2 id="problem-heading" className="meta-label mb-4">
                  The problem
                </h2>
                <p className="text-base leading-relaxed text-secondary">
                  {project.problem}
                </p>
              </section>

              <section aria-labelledby="contribution-heading">
                <h2 id="contribution-heading" className="meta-label mb-4">
                  My contribution
                </h2>
                <p className="text-base leading-relaxed text-secondary">
                  {project.contribution}
                </p>
              </section>
            </div>

            <section aria-labelledby="features-heading" className="mt-16">
              <h2 id="features-heading" className="meta-label mb-6">
                Verified features
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 rounded border border-line bg-surface/30 p-4 text-sm leading-relaxed text-secondary"
                  >
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-success"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="tech-heading" className="mt-16">
              <h2 id="tech-heading" className="meta-label mb-5">
                Built with
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li key={tech}>
                    <Tag active>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-20 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-primary"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                All work
              </Link>

              <Link
                href={`/projects/${next.slug}`}
                className="group inline-flex items-center gap-2 text-sm text-accent-hover transition-colors duration-200 hover:text-accent"
              >
                <span className="text-muted">Next</span>
                {next.name}
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
