import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './svgUtils';

gsap.registerPlugin(ScrollTrigger);

interface LineDrawProps {
  className?: string;
  accent?: 'hairline' | 'bronze' | 'dark';
  delay?: number;
}

export const LineDraw: React.FC<LineDrawProps> = ({
  className = '',
  accent = 'hairline',
  delay = 0,
}) => {
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, lineRef);

    return () => ctx.revert();
  }, [delay]);

  const colorClass =
    accent === 'bronze'
      ? 'bg-[#9E7E43]'
      : accent === 'dark'
        ? 'bg-white/15'
        : 'bg-[#E2E4E9]';

  return <div ref={lineRef} aria-hidden="true" className={`h-px w-full ${colorClass} ${className}`} />;
};
