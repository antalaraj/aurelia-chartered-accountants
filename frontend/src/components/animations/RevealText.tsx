import React from 'react';
import { motion } from 'motion/react';

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const RevealText: React.FC<RevealTextProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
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
