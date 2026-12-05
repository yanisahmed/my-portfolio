'use client';

import { usePrefersReducedMotion } from '@/components/ui/use-reduced-motion';

type HeroGridProps = {
  /** Enables the slow ambient drift. Disabled on small screens for performance. */
  animate?: boolean;
};

/**
 * The hairline grid field behind the hero.
 *
 * A pure CSS background of 1px lines, radially masked so it dissolves
 * toward the edges rather than reading as a hard box. The drift animation
 * is a transform on the layer itself, so it never triggers layout.
 */
export function HeroGrid({ animate = true }: HeroGridProps) {
  const reduceMotion = usePrefersReducedMotion();
  const shouldAnimate = animate && !reduceMotion;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className={
          shouldAnimate ? 'grid-field animate-grid-drift' : 'grid-field'
        }
      />

      <div
        className="glow-wash"
        style={{
          width: 'min(760px, 90vw)',
          height: 'min(560px, 70vh)',
          top: '-14%',
          right: '-8%',
          background:
            'radial-gradient(circle, rgba(77,124,254,0.30) 0%, rgba(77,124,254,0.08) 42%, transparent 70%)',
        }}
      />
      <div
        className="glow-wash"
        style={{
          width: 'min(520px, 70vw)',
          height: 'min(420px, 60vh)',
          bottom: '-16%',
          left: '-12%',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 68%)',
        }}
      />
    </div>
  );
}
