import React from 'react';
import { motion } from 'motion/react';
import { prefersReducedMotion } from './svgUtils';

interface LineRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Staggered paragraph/block entrance with restrained vertical travel and
 * static zero-overhead rendering when prefers-reduced-motion is active.
 */
export const LineReveal: React.FC<LineRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  if (prefersReducedMotion()) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
