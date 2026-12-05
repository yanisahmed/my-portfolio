'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, TrendingUp, FileText } from 'lucide-react';
import { usePrefersReducedMotion } from '@/components/ui/use-reduced-motion';

/**
 * Layered interface fragments that float beside the hero headline.
 *
 * These are code-drawn panels, not screenshots — they represent the kind of
 * work being produced rather than claiming to be a real product screen.
 */
export function HeroFragments() {
  const reduceMotion = usePrefersReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Floating is an ambient effect that costs frames on mobile — only run it
  // where there is room for it.
  const floatEnabled = isDesktop && !reduceMotion;

  return (
    <div
      className="pointer-events-none relative hidden h-[560px] lg:block"
      aria-hidden="true"
    >
      <div
        className={`absolute right-0 top-4 w-[330px] rounded border border-line bg-surface/85 shadow-panel backdrop-blur-md ${
          floatEnabled ? 'animate-float-a' : ''
        }`}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <Terminal size={13} className="text-accent" />
          <span className="font-mono text-[0.6875rem] tracking-wide text-muted">
            deployment.log
          </span>
          <span className="ml-auto flex gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-line-bright" />
            <span className="h-1.5 w-1.5 rounded-full bg-line-bright" />
            <span className="h-1.5 w-1.5 rounded-full bg-line-bright" />
          </span>
        </div>
        <div className="space-y-1.5 px-4 py-4 font-mono text-[0.6875rem] leading-relaxed">
          <p className="text-muted">
            <span className="text-accent">$</span> npm run build
          </p>
          <p className="text-muted">
            <span className="text-accent">$</span> next build --turbopack
          </p>
          <p className="text-secondary">
            <span className="text-success">✓</span> Compiled successfully
          </p>
          <p className="text-secondary">
            <span className="text-success">✓</span> Route (app) size 42.1 kB
          </p>
          <p className="text-secondary">
            <span className="text-success">✓</span> First Load JS 118 kB
          </p>
          <p className="inline-flex items-center text-secondary">
            <span className="text-success">✓</span> Ready in 1.2s
            <span className="ml-0.5 inline-block h-3.5 w-[7px] animate-caret-blink bg-accent" />
          </p>
        </div>
      </div>

      <div
        className={`absolute left-0 top-[228px] w-[212px] rounded border border-line bg-raised/90 p-4 shadow-panel backdrop-blur-md ${
          floatEnabled ? 'animate-float-c' : ''
        }`}
      >
        <div className="flex items-center gap-2">
          <TrendingUp size={13} className="text-success" aria-hidden="true" />
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
            Lighthouse
          </span>
        </div>
        <p className="mt-3 font-display text-4xl leading-none text-primary">
          100<span className="text-lg text-muted">/100</span>
        </p>
        <p className="mt-2 text-xs text-muted">Performance score</p>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.4, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      <div
        className={`absolute right-[186px] top-[352px] w-[178px] rounded border border-line bg-surface/90 p-4 shadow-panel backdrop-blur-md ${
          floatEnabled ? 'animate-float-b' : ''
        }`}
      >
        <div className="flex items-center gap-2">
          <FileText size={13} className="text-accent" aria-hidden="true" />
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted">
            One page
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          <span className="block h-1.5 w-full rounded-full bg-line-bright" />
          <span className="block h-1.5 w-4/5 rounded-full bg-line" />
          <span className="block h-1.5 w-3/5 rounded-full bg-line" />
          <span className="block h-1.5 w-full rounded-full bg-line" />
          <span className="block h-1.5 w-2/3 rounded-full bg-line" />
        </div>
      </div>
    </div>
  );
}
