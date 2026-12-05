'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Mail, ArrowUpRight } from 'lucide-react';
import { navItems, site, activeSocials } from '@/content/site';
import { GithubIcon } from '@/components/ui/GithubIcon';

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Full-screen navigation overlay for small screens.
 *
 * Handles focus trapping, Escape to close, scroll locking, and restoring
 * focus to the trigger button on close.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      );

    const timer = window.setTimeout(() => {
      focusables()[0]?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const items = focusables();
      if (items.length === 0) return;

      const first = items[0] as HTMLElement;
      const last = items[items.length - 1] as HTMLElement;
      const activeEl = document.activeElement;

      if (event.shiftKey && activeEl === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocused.current?.focus();
    };
  }, [open, onClose]);

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.25, ease: [0.65, 0, 0.35, 1] as const };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[60] bg-void/95 backdrop-blur-xl lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
          ref={panelRef}
        >
          <div className="shell flex h-full flex-col">
            <div className="flex h-[var(--nav-h)] items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                {site.name}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded border border-line text-primary transition-colors duration-200 hover:border-line-bright"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto py-6">
              <ul className="space-y-1">
                {navItems.map((item, index) => (
                  <li key={item.href}>
                    <motion.a
                      href={item.href}
                      onClick={onClose}
                      className="flex items-baseline gap-4 border-b border-line py-5 font-display text-3xl text-primary transition-colors duration-200 hover:text-accent-hover"
                      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.45,
                        delay: reduceMotion ? 0 : 0.05 + index * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <span className="font-mono text-xs text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>

              <motion.div
                className="mt-10 space-y-5"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <a
                  href="#contact"
                  onClick={onClose}
                  className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded bg-accent font-medium text-white transition-colors duration-200 hover:bg-accent-hover"
                >
                  Let&rsquo;s Talk
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-primary"
                  >
                    <Mail size={15} aria-hidden="true" />
                    Email
                  </a>
                  {activeSocials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-200 hover:text-primary"
                    >
                      <GithubIcon size={15} />
                      {social.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </nav>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
