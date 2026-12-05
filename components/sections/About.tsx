import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Metric } from '@/components/ui/Metric';
import { about } from '@/content/about';
import { metrics } from '@/content/metrics';
import { philosophy } from '@/content/philosophy';

export function About() {
  return (
    <Section
      id="about"
      index="03"
      label="About"
      heading={about.heading}
      lead={about.lead}
    >
      <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-secondary">
          {about.paragraphs.map((paragraph) => (
            <Reveal as="p" key={paragraph.slice(0, 24)}>
              {paragraph}
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <ol className="space-y-6 border-l border-line pl-6">
            {about.milestones.map((milestone) => (
              <li key={milestone.year} className="relative">
                <span
                  className="absolute -left-[calc(1.5rem+1px)] top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-glow-sm"
                  aria-hidden="true"
                />
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {milestone.year}
                </p>
                <p className="mt-1 text-sm font-medium text-primary">
                  {milestone.label}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {milestone.detail}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <Reveal>
        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-line pt-14 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <Metric metric={metric} />
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal>
        <div className="mt-16 border-t border-line pt-14">
          <h3 className="meta-label mb-8">How I work</h3>
          <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {philosophy.map((principle) => (
              <li key={principle.index}>
                <p className="font-mono text-xs text-accent">{principle.index}</p>
                <p className="mt-2 font-medium text-primary">
                  {principle.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {principle.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
