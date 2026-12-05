'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

type RevealTag = 'div' | 'section' | 'li' | 'span' | 'p' | 'h2' | 'h3';

type RevealProps = {
  children: React.ReactNode;
  /** Seconds to wait before revealing. */
  delay?: number;
  className?: string;
  /** Travel distance in pixels. */
  distance?: number;
  as?: RevealTag;
};

/**
 * Scroll-triggered reveal. Uses a translate + opacity entrance only — no
 * layout-shifting properties, so the reveal never causes a reflow.
 *
 * The rendered markup never depends on the motion preference: doing so
 * would change the server HTML and trigger a hydration mismatch (Motion's
 * first client render already knows the OS setting, the server cannot).
 * Reduced motion is instead honoured by the global CSS rule that forces
 * `.reveal` visible, which overrides Motion's inline styles via `!important`.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  distance = 24,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={cn('reveal', className)}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Tracks which section is currently in view, for the active nav state.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
