import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  isFinePointerDevice,
  prefersReducedMotion,
  prepareSvgStrokes,
} from '../../components/animations/svgUtils';

gsap.registerPlugin(ScrollTrigger);

interface PracticeGraphicProps {
  areaId: string;
}

/**
 * Custom editorial SVG illustrations tailored to each Chartered Accountancy practice vertical.
 * Features ScrollTrigger stroke-draw entrance and subtle desktop pointer depth.
 */
export const PracticeGraphic: React.FC<PracticeGraphicProps> = ({ areaId }) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const floatLayerRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || prefersReducedMotion()) return;

    const strokes = wrap.querySelectorAll<SVGGeometryElement>('.pg-draw');
    const nodes = wrap.querySelectorAll<SVGGElement>('.pg-node');

    const ctx = gsap.context(() => {
      prepareSvgStrokes(strokes);
      gsap.set(nodes, { opacity: 0, scale: 0.7, transformOrigin: 'center center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top 84%',
          once: true,
        },
      });

      tl.to(strokes, {
        strokeDashoffset: 0,
        duration: 0.9,
        stagger: 0.05,
        ease: 'power3.out',
      }).to(
        nodes,
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power3.out',
        },
        '-=0.45'
      );

      if (floatLayerRef.current && isFinePointerDevice()) {
        const moveX = gsap.quickTo(floatLayerRef.current, 'x', { duration: 0.55, ease: 'power3.out' });
        const moveY = gsap.quickTo(floatLayerRef.current, 'y', { duration: 0.55, ease: 'power3.out' });
        const card = wrap.closest('article') ?? wrap;

        const onMove = (e: Event) => {
          const pe = e as PointerEvent;
          const rect = card.getBoundingClientRect();
          const rx = (pe.clientX - rect.left) / rect.width - 0.5;
          const ry = (pe.clientY - rect.top) / rect.height - 0.5;
          moveX(rx * 6);
          moveY(ry * 4);
        };
        const onLeave = () => {
          moveX(0);
          moveY(0);
        };

        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        return () => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        };
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [areaId]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full bg-[#F7F7F5] border border-[#E2E4E9] p-3 overflow-hidden"
    >
      <svg
        viewBox="0 0 440 165"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-hidden="true"
      >
        {/* Shared architectural calibration grid */}
        <g stroke="#090D16" strokeOpacity="0.08" strokeWidth="1">
          <line className="pg-draw" x1="16" y1="36" x2="424" y2="36" />
          <line className="pg-draw" x1="16" y1="84" x2="424" y2="84" />
          <line className="pg-draw" x1="16" y1="132" x2="424" y2="132" />
          <line className="pg-draw" x1="140" y1="14" x2="140" y2="152" />
          <line className="pg-draw" x1="290" y1="14" x2="290" y2="152" />
        </g>

        <g ref={floatLayerRef}>
          {areaId === 'audit-assurance' && (
            <>
              {/* Audit Trail Document Verification & Precision Checkmarks */}
              <rect
                x="34"
                y="26"
                width="124"
                height="112"
                fill="#FFFFFF"
                stroke="#E2E4E9"
                strokeWidth="1"
              />
              <line className="pg-draw" x1="48" y1="48" x2="112" y2="48" stroke="#9E7E43" strokeWidth="1.4" />
              <line className="pg-draw" x1="48" y1="68" x2="140" y2="68" stroke="#090D16" strokeOpacity="0.2" />
              <line className="pg-draw" x1="48" y1="86" x2="134" y2="86" stroke="#090D16" strokeOpacity="0.2" />
              <line className="pg-draw" x1="48" y1="104" x2="124" y2="104" stroke="#090D16" strokeOpacity="0.2" />

              {/* Audit Trail Connector */}
              <path
                className="pg-draw"
                d="M158 84 H216 V52 H276"
                stroke="#090D16"
                strokeWidth="1.4"
              />
              <path
                className="pg-draw"
                d="M216 84 V116 H276"
                stroke="#9E7E43"
                strokeWidth="1.2"
              />

              {/* Verified Workpaper Checks */}
              <rect x="276" y="34" width="128" height="36" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.22" />
              <path className="pg-draw" d="M292 52 L297 57 L306 47" stroke="#10B981" strokeWidth="1.7" strokeLinecap="round" />
              <line className="pg-draw" x1="318" y1="52" x2="386" y2="52" stroke="#090D16" strokeOpacity="0.35" />

              <rect x="276" y="98" width="128" height="36" fill="#FFFFFF" stroke="#9E7E43" strokeOpacity="0.45" />
              <path className="pg-draw" d="M292 116 L297 121 L306 111" stroke="#10B981" strokeWidth="1.7" strokeLinecap="round" />
              <line className="pg-draw" x1="318" y1="116" x2="378" y2="116" stroke="#090D16" strokeOpacity="0.35" />

              <g className="pg-node">
                <circle cx="216" cy="84" r="4.5" fill="#090D16" />
                <circle cx="216" cy="84" r="1.8" fill="#10B981" />
              </g>
            </>
          )}

          {areaId === 'direct-indirect-tax' && (
            <>
              {/* Layered Tax Schedule Tiers & Credit Reconciliation Conduits */}
              <rect x="34" y="32" width="110" height="100" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.2" />
              <rect x="46" y="48" width="86" height="12" fill="#090D16" fillOpacity="0.08" />
              <rect x="46" y="72" width="64" height="12" fill="#9E7E43" fillOpacity="0.22" />
              <rect x="46" y="96" width="76" height="12" fill="#10B981" fillOpacity="0.18" />

              {/* Reconciliation Conduit Paths */}
              <path
                className="pg-draw"
                d="M144 54 C195 54, 210 72, 268 72"
                stroke="#090D16"
                strokeWidth="1.5"
              />
              <path
                className="pg-draw"
                d="M144 102 C195 102, 210 88, 268 88"
                stroke="#9E7E43"
                strokeWidth="1.4"
              />

              {/* Computed Output Frame */}
              <rect x="268" y="38" width="136" height="90" fill="#FFFFFF" stroke="#E2E4E9" />
              <line className="pg-draw" x1="286" y1="58" x2="386" y2="58" stroke="#9E7E43" strokeWidth="1.5" />
              <rect x="286" y="74" width="38" height="36" stroke="#090D16" strokeOpacity="0.25" />
              <rect x="334" y="84" width="52" height="26" fill="#090D16" fillOpacity="0.06" stroke="#090D16" strokeOpacity="0.2" />

              <g className="pg-node">
                <circle cx="268" cy="72" r="4" fill="#090D16" />
                <circle cx="268" cy="88" r="4" fill="#9E7E43" />
              </g>
            </>
          )}

          {areaId === 'transaction-valuation' && (
            <>
              {/* Valuation Bridge Curve & Capital Flow Nodes */}
              <path
                className="pg-draw"
                d="M36 126 C95 118, 138 78, 198 76 C256 74, 304 42, 398 34"
                stroke="#090D16"
                strokeWidth="2"
              />
              <path
                className="pg-draw"
                d="M36 134 C112 128, 174 108, 248 96 C308 86, 354 68, 398 58"
                stroke="#9E7E43"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* DCF Column Indicators */}
              <rect x="74" y="108" width="14" height="24" fill="#090D16" fillOpacity="0.08" stroke="#090D16" strokeOpacity="0.25" />
              <rect x="148" y="88" width="14" height="44" fill="#090D16" fillOpacity="0.1" stroke="#090D16" strokeOpacity="0.25" />
              <rect x="236" y="68" width="14" height="64" fill="#9E7E43" fillOpacity="0.16" stroke="#9E7E43" />
              <rect x="332" y="44" width="14" height="88" fill="#090D16" fillOpacity="0.12" stroke="#090D16" />

              <g className="pg-node">
                <circle cx="81" cy="108" r="4" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.5" />
                <circle cx="198" cy="76" r="4.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
                <circle cx="339" cy="44" r="4.5" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.5" />
                <circle cx="398" cy="34" r="5" fill="#090D16" />
                <circle cx="398" cy="34" r="2" fill="#10B981" />
              </g>
            </>
          )}

          {areaId !== 'audit-assurance' &&
            areaId !== 'direct-indirect-tax' &&
            areaId !== 'transaction-valuation' && (
              <>
                {/* Corporate & FEMA: Interconnected Regulatory Node Ring */}
                <circle
                  className="pg-draw"
                  cx="220"
                  cy="83"
                  r="58"
                  stroke="#9E7E43"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
                <circle
                  className="pg-draw"
                  cx="220"
                  cy="83"
                  r="34"
                  stroke="#090D16"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                />
                <line className="pg-draw" x1="88" y1="83" x2="352" y2="83" stroke="#090D16" strokeOpacity="0.25" />
                <line className="pg-draw" x1="220" y1="18" x2="220" y2="148" stroke="#9E7E43" strokeOpacity="0.45" />

                <rect x="44" y="64" width="70" height="38" fill="#FFFFFF" stroke="#E2E4E9" />
                <line x1="56" y1="83" x2="102" y2="83" stroke="#090D16" strokeOpacity="0.35" />

                <rect x="326" y="64" width="70" height="38" fill="#FFFFFF" stroke="#E2E4E9" />
                <line x1="338" y1="83" x2="384" y2="83" stroke="#9E7E43" strokeWidth="1.3" />

                <g className="pg-node">
                  <circle cx="220" cy="83" r="6" fill="#090D16" />
                  <circle cx="220" cy="83" r="2.2" fill="#10B981" />
                  <circle cx="220" cy="25" r="4" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.4" />
                  <circle cx="220" cy="141" r="4" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.4" />
                  <circle cx="162" cy="83" r="4" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.4" />
                  <circle cx="278" cy="83" r="4" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.4" />
                </g>
              </>
            )}
        </g>
      </svg>
    </div>
  );
};
