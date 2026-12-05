'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/**
 * The "light spine" — a hairline rule pinned to the left gutter of the
 * viewport whose electric-blue fill tracks scroll progress.
 *
 * It is the site's structural signature: it ties every section into one
 * continuous object and gives the asymmetric grid a visible anchor.
 */
export function Spine() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="spine" aria-hidden="true">
      <motion.div className="spine-fill" style={{ scaleY }} />
    </div>
  );
}
