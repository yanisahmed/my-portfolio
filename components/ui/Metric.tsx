'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { usePrefersReducedMotion } from './use-reduced-motion';
import type { Metric as MetricData } from '@/content/metrics';

/**
 * A single achievement figure that counts up once, when it scrolls into view.
 * Under reduced motion the final value is shown immediately — no counting.
 */
export function Metric({ metric }: { metric: MetricData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px -15% 0px' });
  const reduceMotion = usePrefersReducedMotion();
  const [counted, setCounted] = useState(0);

  // The first render always shows 0 (matching the server), then the real
  // value is applied. Under reduced motion the final figure is shown
  // straight away, otherwise the counted value animates up to it.
  const display = reduceMotion ? metric.value : counted;

  useEffect(() => {
    if (reduceMotion || !inView) return;

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCounted(Math.round(eased * metric.value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, metric.value, reduceMotion]);

  return (
    <div ref={ref}>
      <p className="font-display text-5xl leading-none text-primary sm:text-6xl">
        <span className="tnum">
          {metric.prefix}
          {display}
          {metric.suffix}
        </span>
      </p>
      <p className="mt-3 text-sm leading-snug text-secondary">{metric.label}</p>
      <p className="mt-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-muted">
        {metric.note}
      </p>
    </div>
  );
}
