import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import { experience } from '@/content/experience';

export function Experience() {
  return (
    <Section
      id="experience"
      index="05"
      label="Experience"
      heading="A decade of client work, teaching and support."
      lead="Freelance delivery running alongside training and contract roles — presented as concurrent engagements, in the order they began."
    >
      <ol className="space-y-12">
        {experience.map((role) => (
          <li key={`${role.organisation}-${role.title}`}>
            <Reveal>
              <article className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[220px_1fr] lg:gap-10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {role.period}
                  </p>
                  <div className="mt-3">
                    <Tag>{role.type}</Tag>
                  </div>
                </div>
                <div>
                  <h3 className="text-h3 text-primary">{role.title}</h3>
                  <p className="mt-1 text-sm text-accent-hover">
                    {role.organisation}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-secondary">
                    {role.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-line-bright"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
