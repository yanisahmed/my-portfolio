import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { WorkGrid } from '@/components/work/WorkGrid';

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      label="Selected Work"
      heading="Projects I have built and shipped."
      lead="Four pieces of work spanning a browser-based PDF tool, a marketing site, a Django application and a mobile concept. Each case study states the problem, what I contributed, and the verified features."
    >
      <Reveal>
        <WorkGrid />
      </Reveal>
    </Section>
  );
}
