import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { Tag } from '@/components/ui/Tag';
import { services } from '@/content/services';
import { skills } from '@/content/skills';

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="04"
      label="Expertise"
      heading="The problems I solve, and the tools I use."
      lead="Each service is framed around a business problem rather than a technology. Below that, the stack I work in day to day."
    >
      <ul className="space-y-px">
        {services.map((service) => (
          <li key={service.index}>
            <Reveal>
              <details className="group border-t border-line py-8 [&[open]]:pb-10">
                <summary className="flex cursor-pointer list-none items-start gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="mt-1 font-mono text-xs text-accent">
                    {service.index}
                  </span>
                  <span className="flex-1">
                    <span className="block text-h3 text-primary">
                      {service.title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">
                      {service.problem}
                    </span>
                  </span>
                  <span
                    className="mt-2 shrink-0 font-mono text-lg text-muted transition-transform duration-300 ease-expo group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>

                <div className="mt-6 grid gap-8 pl-[calc(1.5rem+0.75rem)] md:grid-cols-2 md:gap-12">
                  <div>
                    <p className="text-sm leading-relaxed text-secondary">
                      {service.detail}
                    </p>
                    <p className="mt-4 border-l-2 border-accent/40 pl-4 text-sm leading-relaxed text-primary">
                      {service.value}
                    </p>
                  </div>
                  <div>
                    <p className="meta-label mb-4">Typical deliverables</p>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-secondary"
                        >
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <div className="mt-16 border-t border-line pt-14">
          <h3 className="meta-label mb-8">Tools and technologies</h3>
          <div className="grid gap-10 md:grid-cols-2">
            {skills.map((group) => (
              <div key={group.label}>
                <p className="font-medium text-primary">{group.label}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {group.note}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <Tag active={item.focus}>{item.name}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
