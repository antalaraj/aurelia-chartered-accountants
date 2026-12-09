import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './svgUtils';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  format?: (value: number) => string;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  durationMs = 520,
  format,
  className = '',
}) => {
  const [value, setValue] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    if (prefersReducedMotion()) {
      currentRef.current = target;
      setValue(target);
      return;
    }

    const from = currentRef.current;
    if (from === target) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Exponential deceleration matching cubic-bezier(0.16, 1, 0.3, 1)
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const next = Math.round(from + (target - from) * eased);
      currentRef.current = next;
      setValue(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  const rendered = format ? format(value) : `${value}${suffix}`;

  return <span className={`tabular-nums ${className}`}>{rendered}</span>;
};
