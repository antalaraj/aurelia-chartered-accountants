import React from 'react';
import { motion } from 'motion/react';
import { prefersReducedMotion } from './svgUtils';

interface RevealTextProps {
  children?: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: 'clip' | 'word';
  text?: string;
  as?: 'h1' | 'h2' | 'h3' | 'div';
}

export const RevealText: React.FC<RevealTextProps> = ({
  children,
  delay = 0,
  className = '',
  variant = 'clip',
  text,
  as,
}) => {
  const reduced = prefersReducedMotion();

  if (variant === 'word' && text) {
    const Tag = as ?? 'h2';
    if (reduced) {
      return <Tag className={className}>{text}</Tag>;
    }

    const words = text.split(' ');
    return (
      <Tag className={className} aria-label={text}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]">
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '108%', opacity: 0.01 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.72,
                  delay: delay + index * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(0 0 100% 0)', y: 18, opacity: 0.01 }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
