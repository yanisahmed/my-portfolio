import Link from 'next/link';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '@/content/projects';
import { Tag } from '@/components/ui/Tag';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { ProjectMockup } from './ProjectMockup';

/**
 * Project card. The card title links to the case study; the live and
 * repository links are separate, labelled controls so keyboard users can
 * reach each destination directly.
 */
export function ProjectCard({ project }: { project: Project }) {
  const isFuture = project.status === 'future';

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface/40 transition-colors duration-300 hover:border-line-bright">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-void/40">
        {project.mockup !== 'none' ? (
          <ProjectMockup
            kind={project.mockup}
            className="h-full w-full rounded-none border-0"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {project.index}
            </span>
          </div>
        )}

        {isFuture && project.statusNote ? (
          <span className="absolute left-3 top-3 rounded-sm border border-accent/40 bg-void/80 px-2 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent-hover backdrop-blur-sm">
            {project.statusNote}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-accent">{project.index}</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <h3 className="mt-4 text-h3">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-200 hover:text-accent-hover"
          >
            {project.name}
            <span className="sr-only"> — read the case study</span>
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">
          {project.tagline}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.slice(0, 4).map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-hover transition-colors duration-200 hover:text-accent"
          >
            Case study
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-primary"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Live
              {project.liveUnreachable ? (
                <span className="text-[0.625rem] text-muted">(may be offline)</span>
              ) : null}
            </a>
          ) : null}

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-primary"
            >
              <GithubIcon size={14} />
              Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
