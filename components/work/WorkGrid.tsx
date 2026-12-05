import { projects } from '@/content/projects';
import { ProjectCard } from './ProjectCard';

/**
 * The work grid. A responsive, server-rendered grid of project cards.
 *
 * A pinned, scroll-scrubbed horizontal gallery was prototyped here with GSAP
 * + ScrollTrigger and then removed: it hijacked vertical scrolling, fought
 * the site's anchor navigation and back-to-top control, and left the cards
 * clickable only at particular scroll positions. The brief asks for GSAP only
 * "when genuinely necessary" and prioritises accessibility and mobile
 * performance, so the simpler grid wins. See README for the note on this.
 */
export function WorkGrid() {
  return (
    <ul className="grid gap-8 sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
