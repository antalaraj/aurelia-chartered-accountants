import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion, prepareSvgStrokes } from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom architectural SVG composition depicting institutional governance planes,
 * interlocking assurance/tax/advisory axes, and technical review coordinates.
 */
export const AboutPracticeGraphic: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || prefersReducedMotion()) return;

    const strokes = wrap.querySelectorAll<SVGGeometryElement>('.about-draw');
    const nodes = wrap.querySelectorAll<SVGGElement>('.about-node');
    const layers = wrap.querySelectorAll<SVGGElement>('.about-layer');

    const ctx = gsap.context(() => {
      prepareSvgStrokes(strokes);
      gsap.set(nodes, { opacity: 0, scale: 0.7, transformOrigin: 'center center' });
      gsap.set(layers, { opacity: 0, y: 12 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: wrap,
          start: 'top 78%',
          once: true,
        },
      });

      tl.to(layers, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 })
        .to(strokes, { strokeDashoffset: 0, duration: 0.9, stagger: 0.04 }, '-=0.45')
        .to(nodes, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.08 }, '-=0.35');
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="w-full max-w-[540px] mx-auto select-none">
      <svg
        viewBox="0 0 540 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Geometric governance blueprint representing assurance, taxation, advisory and partner oversight"
        className="w-full h-auto"
      >
        {/* Outer architectural frame */}
        <rect
          x="16"
          y="16"
          width="508"
          height="388"
          fill="#F7F7F5"
          stroke="#E2E4E9"
          strokeWidth="1"
        />

        {/* Orthogonal ledger axis hairlines */}
        <g stroke="#090D16" strokeOpacity="0.1" strokeWidth="1">
          <line className="about-draw" x1="270" y1="32" x2="270" y2="388" />
          <line className="about-draw" x1="36" y1="210" x2="504" y2="210" />
          <line className="about-draw" x1="115" y1="54" x2="425" y2="366" strokeDasharray="3 5" />
          <line className="about-draw" x1="425" y1="54" x2="115" y2="366" strokeDasharray="3 5" />
        </g>

        {/* Layered elevation planes */}
        <g className="about-layer">
          <rect
            x="92"
            y="84"
            width="230"
            height="148"
            fill="#FFFFFF"
            stroke="#E2E4E9"
            strokeWidth="1"
          />
          <line x1="114" y1="112" x2="196" y2="112" stroke="#9E7E43" strokeWidth="1.5" />
          <line x1="114" y1="132" x2="288" y2="132" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="114" y1="150" x2="262" y2="150" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="114" y1="168" x2="278" y2="168" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
          <text
            x="114"
            y="206"
            fill="#525866"
            fontSize="9"
            letterSpacing="1.6"
            fontFamily="Geist Mono, monospace"
          >
            REPORTING &amp; CONTROLS
          </text>
        </g>

        <g className="about-layer">
          <rect
            x="220"
            y="186"
            width="236"
            height="152"
            fill="#FFFFFF"
            stroke="#090D16"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect x="220" y="186" width="236" height="3" fill="#090D16" />
          <line x1="244" y1="220" x2="348" y2="220" stroke="#090D16" strokeWidth="1.5" />
          <line x1="244" y1="244" x2="424" y2="244" stroke="#E2E4E9" strokeWidth="1" />
          <line x1="244" y1="264" x2="402" y2="264" stroke="#E2E4E9" strokeWidth="1" />
          <line x1="244" y1="284" x2="416" y2="284" stroke="#E2E4E9" strokeWidth="1" />
          <text
            x="244"
            y="318"
            fill="#9E7E43"
            fontSize="9"
            letterSpacing="1.6"
            fontFamily="Geist Mono, monospace"
          >
            PARTNER QUALITY REVIEW
          </text>
        </g>

        {/* Precision concentric assurance rings */}
        <circle
          className="about-draw"
          cx="270"
          cy="210"
          r="138"
          stroke="#9E7E43"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <circle
          className="about-draw"
          cx="270"
          cy="210"
          r="94"
          stroke="#090D16"
          strokeOpacity="0.25"
          strokeWidth="1"
        />

        {/* Keystone diamond */}
        <path
          className="about-draw"
          d="M270 116 L364 210 L270 304 L176 210 Z"
          stroke="#9E7E43"
          strokeWidth="1.3"
        />

        {/* Intersecting governance nodes */}
        <g className="about-node">
          <circle cx="270" cy="116" r="5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
          <circle cx="270" cy="116" r="2" fill="#9E7E43" />
          <text
            x="270"
            y="62"
            textAnchor="middle"
            fill="#090D16"
            fontSize="9"
            letterSpacing="1.5"
            fontFamily="Geist Mono, monospace"
          >
            ASSURANCE
          </text>
        </g>

        <g className="about-node">
          <circle cx="364" cy="210" r="5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
          <circle cx="364" cy="210" r="2" fill="#9E7E43" />
        </g>

        <g className="about-node">
          <circle cx="176" cy="210" r="5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
          <circle cx="176" cy="210" r="2" fill="#9E7E43" />
        </g>

        <g className="about-node">
          <circle cx="270" cy="304" r="6" fill="#090D16" />
          <circle cx="270" cy="304" r="2.2" fill="#10B981" />
          <text
            x="270"
            y="370"
            textAnchor="middle"
            fill="#525866"
            fontSize="9"
            letterSpacing="1.5"
            fontFamily="Geist Mono, monospace"
          >
            INDEPENDENCE &amp; GOVERNANCE
          </text>
        </g>

        {/* Corner registration ticks */}
        <g stroke="#9E7E43" strokeWidth="1.2">
          <path d="M28 42 V28 H42" />
          <path d="M512 42 V28 H498" />
          <path d="M28 378 V392 H42" />
          <path d="M512 378 V392 H498" />
        </g>
      </svg>
    </div>
  );
};
