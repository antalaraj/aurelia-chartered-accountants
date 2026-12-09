import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  isFinePointerDevice,
  prefersReducedMotion,
  prepareSvgStrokes,
} from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

/**
 * Architectural Swiss governance blueprint separating the Reporting card (top-left),
 * Central Assurance Axis (center), and Partner Review card (bottom-right) so no
 * geometric line intersects any typography label.
 */
export const AboutPracticeGraphic: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const floatRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || prefersReducedMotion()) return;

    const strokes = wrap.querySelectorAll<SVGGeometryElement>('.about-draw');
    const nodes = wrap.querySelectorAll<SVGGElement>('.about-node');
    const panels = wrap.querySelectorAll<SVGGElement>('.about-layer');

    const ctx = gsap.context(() => {
      prepareSvgStrokes(strokes);
      gsap.set(nodes, { opacity: 0, scale: 0.72, transformOrigin: 'center center' });
      gsap.set(panels, { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: wrap,
          start: 'top 82%',
          once: true,
        },
      });

      tl.to(panels, { opacity: 1, y: 0, duration: 0.65, stagger: 0.14 })
        .to(strokes, { strokeDashoffset: 0, duration: 0.85, stagger: 0.04 }, '-=0.4')
        .to(nodes, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08 }, '-=0.35');

      if (floatRef.current && isFinePointerDevice()) {
        const moveX = gsap.quickTo(floatRef.current, 'x', { duration: 0.6, ease: 'power3.out' });
        const moveY = gsap.quickTo(floatRef.current, 'y', { duration: 0.6, ease: 'power3.out' });

        const onMove = (e: PointerEvent) => {
          const rect = wrap.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          moveX(rx * 6);
          moveY(ry * 4);
        };
        const onLeave = () => {
          moveX(0);
          moveY(0);
        };

        wrap.addEventListener('pointermove', onMove);
        wrap.addEventListener('pointerleave', onLeave);
        return () => {
          wrap.removeEventListener('pointermove', onMove);
          wrap.removeEventListener('pointerleave', onLeave);
        };
      }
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
        {/* Crisp Alabaster Frame */}
        <rect x="16" y="16" width="508" height="388" fill="#F7F7F5" stroke="#E2E4E9" />

        {/* Subtle Architectural Calibration Grid */}
        <g stroke="#090D16" strokeOpacity="0.065" strokeWidth="1">
          <line className="about-draw" x1="270" y1="30" x2="270" y2="390" />
          <line className="about-draw" x1="30" y1="210" x2="510" y2="210" />
          <line className="about-draw" x1="135" y1="30" x2="135" y2="390" />
          <line className="about-draw" x1="405" y1="30" x2="405" y2="390" />
        </g>

        {/* Unobstructed Gutter Axis Labels */}
        <text
          x="270"
          y="48"
          textAnchor="middle"
          fill="#090D16"
          fontSize="9"
          letterSpacing="1.8"
          fontFamily="Geist Mono, monospace"
        >
          ASSURANCE
        </text>
        <text
          x="270"
          y="382"
          textAnchor="middle"
          fill="#525866"
          fontSize="9"
          letterSpacing="1.8"
          fontFamily="Geist Mono, monospace"
        >
          INDEPENDENCE &amp; GOVERNANCE
        </text>
        <text
          x="480"
          y="198"
          textAnchor="end"
          fill="#9E7E43"
          fontSize="8.5"
          letterSpacing="1.4"
          fontFamily="Geist Mono, monospace"
        >
          TAXATION
        </text>
        <text
          x="60"
          y="228"
          textAnchor="start"
          fill="#525866"
          fontSize="8.5"
          letterSpacing="1.4"
          fontFamily="Geist Mono, monospace"
        >
          ADVISORY
        </text>

        {/* Central Geometric Calibration Emblem (in open central corridor) */}
        <circle
          className="about-draw"
          cx="270"
          cy="210"
          r="98"
          stroke="#9E7E43"
          strokeOpacity="0.4"
          strokeWidth="1"
        />
        <circle
          className="about-draw"
          cx="270"
          cy="210"
          r="64"
          stroke="#090D16"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          className="about-draw"
          d="M270 146 L334 210 L270 274 L206 210 Z"
          stroke="#9E7E43"
          strokeWidth="1.25"
        />

        {/* Inter-pane Structural Flow Connectors */}
        <path
          className="about-draw"
          d="M226 116 H270 V146"
          stroke="#090D16"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          className="about-draw"
          d="M270 274 V302 H314"
          stroke="#9E7E43"
          strokeWidth="1.3"
        />

        <g ref={floatRef}>
          {/* Upper-Left Document Panel — Cleanly Isolated Above Center */}
          <g className="about-layer">
            <rect
              x="44"
              y="66"
              width="182"
              height="118"
              fill="#FFFFFF"
              stroke="#E2E4E9"
              strokeWidth="1"
            />
            <line x1="44" y1="66" x2="226" y2="66" stroke="#9E7E43" strokeWidth="2.5" />
            <text
              x="60"
              y="92"
              fill="#9E7E43"
              fontSize="8.5"
              letterSpacing="1.4"
              fontFamily="Geist Mono, monospace"
            >
              01 // CONTROLS
            </text>
            <line x1="60" y1="108" x2="196" y2="108" stroke="#090D16" strokeOpacity="0.16" />
            <line x1="60" y1="124" x2="178" y2="124" stroke="#090D16" strokeOpacity="0.16" />
            <line x1="60" y1="140" x2="188" y2="140" stroke="#090D16" strokeOpacity="0.16" />
            <text
              x="60"
              y="168"
              fill="#090D16"
              fontSize="8.5"
              letterSpacing="1.2"
              fontFamily="Geist Mono, monospace"
            >
              REPORTING RIGOUR
            </text>
          </g>

          {/* Lower-Right Review Panel — Cleanly Isolated Below Center */}
          <g className="about-layer">
            <rect
              x="314"
              y="236"
              width="182"
              height="118"
              fill="#FFFFFF"
              stroke="#090D16"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <rect x="314" y="236" width="182" height="3" fill="#090D16" />
            <text
              x="330"
              y="262"
              fill="#090D16"
              fontSize="8.5"
              letterSpacing="1.4"
              fontFamily="Geist Mono, monospace"
            >
              02 // SIGN-OFF
            </text>
            <line x1="330" y1="278" x2="466" y2="278" stroke="#E2E4E9" />
            <line x1="330" y1="294" x2="446" y2="294" stroke="#E2E4E9" />
            <path d="M330 314 L335 319 L344 309" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="354" y1="314" x2="438" y2="314" stroke="#090D16" strokeOpacity="0.22" />
            <text
              x="330"
              y="338"
              fill="#9E7E43"
              fontSize="8.5"
              letterSpacing="1.2"
              fontFamily="Geist Mono, monospace"
            >
              PARTNER REVIEW
            </text>
          </g>
        </g>

        {/* Keystone Nodes */}
        <g className="about-node">
          <circle cx="270" cy="146" r="4.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
          <circle cx="270" cy="146" r="1.8" fill="#9E7E43" />
          <circle cx="334" cy="210" r="4.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
          <circle cx="206" cy="210" r="4.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
          <circle cx="270" cy="274" r="5" fill="#090D16" />
          <circle cx="270" cy="274" r="2" fill="#10B981" />
          <circle cx="270" cy="210" r="4" fill="#9E7E43" />
        </g>

        {/* Corner Registration Marks */}
        <g stroke="#9E7E43" strokeWidth="1.2">
          <path d="M26 40 V26 H40" />
          <path d="M514 40 V26 H500" />
          <path d="M26 380 V394 H40" />
          <path d="M514 380 V394 H500" />
        </g>
      </svg>
    </div>
  );
};
