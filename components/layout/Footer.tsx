import Link from 'next/link';
import { Mail, ArrowUpRight } from 'lucide-react';
import { site, navItems, activeSocials } from '@/content/site';
import { GithubIcon } from '@/components/ui/GithubIcon';
import { BackToTop } from './BackToTop';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-void">
      <div className="shell py-16 sm:py-20">
        <div className="shell-grid">
          <div className="col-content">
            <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-3 transition-opacity hover:opacity-80"
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded border border-accent/40 bg-accent-dim font-mono text-xs text-accent-hover"
                    aria-hidden="true"
                  >
                    {site.monogram}
                  </span>
                  <span className="font-display text-2xl text-primary">
                    {site.name}
                  </span>
                </Link>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                  {site.tagline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-accent-hover"
                  >
                    <Mail size={15} aria-hidden="true" />
                    {site.email}
                  </a>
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
                    </a>
                  ))}
                </div>
              </div>

              <nav aria-label="Footer">
                <h2 className="meta-label mb-5">Navigate</h2>
                <ul className="space-y-3">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-sm text-secondary transition-colors duration-200 hover:text-primary"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <h2 className="meta-label mb-5">Start a project</h2>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm text-accent-hover transition-colors duration-200 hover:text-accent"
                >
                  Tell me what you need
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Available for freelance projects, part-time contracts and
                  technical maintenance work.
                </p>
              </div>
            </div>

            <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs text-muted">
                © {year} {site.name}. All rights reserved.
              </p>
              <p className="font-mono text-xs text-muted">
                Designed and built in-house.
              </p>
            </div>
          </div>
        </div>
      </div>

      <BackToTop />
    </footer>
  );
}
