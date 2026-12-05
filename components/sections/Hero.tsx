import { ArrowRight, Download, MessageSquare } from 'lucide-react';
import { site, cv } from '@/content/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { HeadlineReveal, FadeIn } from '@/components/ui/entrance';
import { HeroGrid } from '@/components/hero/HeroGrid';
import { HeroFragments } from '@/components/hero/HeroFragments';

const HEADLINE = 'I turn ideas into fast, beautiful, and functional websites.';

export function Hero() {
  const hasCv = cv.href.length > 0;
  const github = 'https://github.com/yanisahmed';

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-h)+3rem)] sm:pb-24"
    >
      <HeroGrid />

      <div className="shell relative w-full">
        <div className="shell-grid">
          <div className="col-content lg:col-span-7 lg:col-start-1">
            <FadeIn delay={0.05}>
              <p className="meta-label flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-accent">SOFTWARE ENGINEER</span>
                <span className="text-line-bright">/</span>
                <span>FULL-STACK WEB DEVELOPER</span>
              </p>
            </FadeIn>

            <h1 className="mt-7 text-display">
              <HeadlineReveal text={HEADLINE} delay={0.15} />
            </h1>

            <FadeIn delay={0.75}>
              <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-secondary sm:text-lg">
                I build modern web applications and business websites that
                combine thoughtful design, reliable engineering, and real-world
                functionality.
              </p>
            </FadeIn>

            <FadeIn delay={0.87}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href="#work">
                  Explore My Work
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-expo group-hover:translate-x-1"
                  />
                </ButtonLink>
                <ButtonLink href="#contact" variant="secondary">
                  <MessageSquare size={16} aria-hidden="true" />
                  Let&rsquo;s Talk
                </ButtonLink>
              </div>
            </FadeIn>

            <FadeIn delay={0.99}>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-primary"
                >
                  <GithubIcon size={15} />
                  View GitHub
                </a>

                {hasCv ? (
                  <a
                    href={cv.href}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-primary"
                    download
                  >
                    <Download size={15} aria-hidden="true" />
                    {cv.label}
                  </a>
                ) : (
                  <span
                    className="inline-flex cursor-not-allowed items-center gap-2 text-sm text-muted/60"
                    title="The CV PDF is being prepared and will be available here."
                  >
                    <Download size={15} aria-hidden="true" />
                    {cv.unavailableLabel}
                  </span>
                )}

                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow-sm"
                    aria-hidden="true"
                  />
                  10+ years building for the web
                </span>
              </div>
            </FadeIn>
          </div>

          <div className="col-content lg:relative lg:col-span-5 lg:col-start-8">
            <HeroFragments />
          </div>
        </div>

        <div className="mt-16 hidden items-center gap-3 lg:flex">
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted">
            Scroll
          </span>
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-4 animate-pulse bg-accent" />
          </span>
          <span className="font-mono text-[0.6875rem] text-muted">
            {site.location}
          </span>
        </div>
      </div>
    </section>
  );
}
