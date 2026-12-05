import { Mail, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { site, activeSocials } from '@/content/site';

export function Contact() {
  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      heading="Have a project in mind? Let's talk."
      lead="Available for freelance projects, part-time contracts and ongoing technical maintenance. The fastest way to reach me is email."
    >
      <Reveal>
        <div className="rounded-lg border border-line bg-surface/40 p-8 sm:p-10">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 font-display text-2xl text-primary transition-colors duration-200 hover:text-accent-hover sm:text-3xl"
          >
            <Mail size={22} aria-hidden="true" className="text-accent" />
            <span className="break-all">{site.email}</span>
            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden="true" />
              Email me
            </ButtonLink>
            <CopyEmailButton email={site.email} />
          </div>

          {activeSocials.length > 0 ? (
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-8">
              <span className="meta-label">Elsewhere</span>
              {activeSocials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-accent-hover"
                >
                  <GithubIcon size={15} />
                  {social.label}
                  <span className="font-mono text-xs text-muted">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          ) : null}

          <p className="mt-8 font-mono text-xs text-muted">
            Based in {site.location}. Working remotely with clients worldwide.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
