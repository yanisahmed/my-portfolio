'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { navItems, site } from '@/content/site';
import { cn } from '@/lib/utils';
import { useActiveSection } from '@/components/ui/Reveal';
import { MobileMenu } from './MobileMenu';

const SECTION_IDS = navItems.map((item) => item.href.replace('#', ''));

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-soft',
          scrolled
            ? 'border-b border-line bg-raised/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
        style={{ height: 'var(--nav-h)' }}
      >
        <nav
          aria-label="Primary"
          className="shell flex h-full items-center justify-between"
        >
          <Link
            href="/"
            className="group flex items-center gap-3 transition-opacity hover:opacity-80"
            aria-label={`${site.name}, home`}
          >
            <span
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded border font-mono text-xs tracking-tight transition-colors duration-300',
                scrolled
                  ? 'border-accent/40 bg-accent-dim text-accent-hover'
                  : 'border-line-bright bg-surface/60 text-primary',
              )}
              aria-hidden="true"
            >
              {site.monogram}
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-primary sm:block">
              {site.name}
            </span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = active === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'rounded px-3 py-2 text-sm transition-colors duration-200',
                    isActive
                      ? 'text-accent-hover'
                      : 'text-secondary hover:text-primary',
                  )}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              className="ml-3 inline-flex min-h-[40px] items-center rounded border border-accent/50 px-4 text-sm font-medium text-accent-hover transition-all duration-300 ease-expo hover:bg-accent hover:text-white hover:shadow-glow-sm"
            >
              Let&rsquo;s Talk
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded border border-line text-primary transition-colors duration-200 hover:border-line-bright lg:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
