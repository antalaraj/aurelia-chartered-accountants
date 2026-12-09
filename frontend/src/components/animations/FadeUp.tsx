import React from 'react';
import { motion } from 'motion/react';
import { prefersReducedMotion } from './svgUtils';

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

/**
 * Editorial fade-up scroll reveal for headings, labels, paragraphs, and related blocks.
 * Runs once on viewport entry using GPU transform/opacity with lighter vertical travel
 * on mobile viewports and static fallback when prefers-reduced-motion is active.
 */
export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  delay = 0,
  duration = 0.68,
  y = 18,
  className = '',
}) => {
  if (prefersReducedMotion()) {
    return <div className={className}>{children}</div>;
  }

  const isCompact = typeof window !== 'undefined' && window.innerWidth < 768;
  const offset = isCompact ? Math.min(y, 12) : y;

  return (
    <motion.div
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: isCompact ? Math.min(duration, 0.58) : duration,
        delay: isCompact ? Math.min(delay, 0.14) : delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
