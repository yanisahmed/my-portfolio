import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { testimonials } from '@/content/testimonials';

/**
 * Renders nothing until genuine, verifiable client feedback exists
 * (see content/testimonials.ts). No invented quotes or attributions.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <Section
      id="testimonials"
      index="—"
      label="Testimonials"
      heading="What clients say."
    >
      <ul className="grid gap-8 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <li key={testimonial.author}>
            <Reveal>
              <figure className="h-full rounded-lg border border-line bg-surface/40 p-8">
                <blockquote className="text-base leading-relaxed text-secondary">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-medium text-primary">
                    {testimonial.author}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{testimonial.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
