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
 * Expanded editorial SVG compositions tailored to each Chartered Accountancy practice vertical.
 * ScrollTrigger draws paths in smoothly; fine-pointer hover provides restrained depth parallax.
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
      gsap.set(nodes, { opacity: 0, scale: 0.72, transformOrigin: 'center center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top 84%',
          once: true,
        },
      });

      tl.to(strokes, {
        strokeDashoffset: 0,
        duration: 0.95,
        stagger: 0.045,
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

        const onMove = (e: PointerEvent) => {
          const rect = wrap.getBoundingClientRect();
          const rx = (e.clientX - rect.left) / rect.width - 0.5;
          const ry = (e.clientY - rect.top) / rect.height - 0.5;
          moveX(rx * 7);
          moveY(ry * 5);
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
  }, [areaId]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full bg-[#F7F7F5] border border-[#E2E4E9] p-4 sm:p-5 overflow-hidden group-hover:border-[#9E7E43]/70 transition-colors"
    >
      <svg
        viewBox="0 0 520 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-hidden="true"
      >
        {/* Fine Technical Axis Grid */}
        <g stroke="#090D16" strokeOpacity="0.07" strokeWidth="1">
          <line className="pg-draw" x1="20" y1="52" x2="500" y2="52" />
          <line className="pg-draw" x1="20" y1="120" x2="500" y2="120" />
          <line className="pg-draw" x1="20" y1="188" x2="500" y2="188" />
          <line className="pg-draw" x1="168" y1="20" x2="168" y2="220" />
          <line className="pg-draw" x1="348" y1="20" x2="348" y2="220" />
        </g>

        <g ref={floatLayerRef}>
          {areaId === 'audit-assurance' && (
            <>
              {/* Audit Verification Folio & Multi-Checkpoint Evidence Trail */}
              <rect x="34" y="34" width="152" height="172" fill="#FFFFFF" stroke="#E2E4E9" />
              <line x1="34" y1="34" x2="186" y2="34" stroke="#090D16" strokeWidth="2.5" />
              <text x="50" y="60" fill="#9E7E43" fontSize="8" letterSpacing="1.3" fontFamily="Geist Mono, monospace">
                TRIAL BALANCE
              </text>
              <line className="pg-draw" x1="50" y1="78" x2="168" y2="78" stroke="#090D16" strokeOpacity="0.22" />
              <line className="pg-draw" x1="50" y1="98" x2="152" y2="98" stroke="#090D16" strokeOpacity="0.22" />
              <line className="pg-draw" x1="50" y1="118" x2="164" y2="118" stroke="#090D16" strokeOpacity="0.22" />
              <line className="pg-draw" x1="50" y1="138" x2="144" y2="138" stroke="#090D16" strokeOpacity="0.22" />
              <rect x="50" y="158" width="116" height="28" fill="#F7F7F5" stroke="#E2E4E9" />
              <text x="60" y="176" fill="#090D16" fontSize="7.5" fontFamily="Geist Mono, monospace">
                SA · IFCOFR · CARO
              </text>

              {/* Evidence Connector */}
              <path className="pg-draw" d="M186 120 H252 V70 H322" stroke="#090D16" strokeWidth="1.5" />
              <path className="pg-draw" d="M252 120 V170 H322" stroke="#9E7E43" strokeWidth="1.4" />

              {/* Dual Verification Cards */}
              <rect x="322" y="42" width="164" height="56" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.2" />
              <path className="pg-draw" d="M342 70 L349 77 L362 63" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
              <text x="376" y="66" fill="#090D16" fontSize="8" fontFamily="Geist Mono, monospace">
                CONTROLS VERIFIED
              </text>
              <line className="pg-draw" x1="376" y1="78" x2="466" y2="78" stroke="#090D16" strokeOpacity="0.2" />

              <rect x="322" y="142" width="164" height="56" fill="#FFFFFF" stroke="#9E7E43" strokeOpacity="0.55" />
              <path className="pg-draw" d="M342 170 L349 177 L362 163" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
              <text x="376" y="166" fill="#9E7E43" fontSize="8" fontFamily="Geist Mono, monospace">
                PARTNER SIGN-OFF
              </text>
              <line className="pg-draw" x1="376" y1="178" x2="454" y2="178" stroke="#090D16" strokeOpacity="0.2" />

              <g className="pg-node">
                <circle cx="252" cy="120" r="5" fill="#090D16" />
                <circle cx="252" cy="120" r="2" fill="#10B981" />
              </g>
            </>
          )}

          {areaId === 'direct-indirect-tax' && (
            <>
              {/* Layered Tax Computations & Portal Conduit Tie-Out */}
              <rect x="34" y="40" width="152" height="160" fill="#FFFFFF" stroke="#090D16" strokeOpacity="0.2" />
              <text x="50" y="64" fill="#9E7E43" fontSize="8" letterSpacing="1.2" fontFamily="Geist Mono, monospace">
                TAX SCHEDULES
              </text>
              <rect x="50" y="80" width="120" height="18" fill="#090D16" fillOpacity="0.06" />
              <rect x="50" y="108" width="92" height="18" fill="#9E7E43" fillOpacity="0.22" />
              <rect x="50" y="136" width="108" height="18" fill="#10B981" fillOpacity="0.18" />
              <text x="50" y="182" fill="#525866" fontSize="7.5" fontFamily="Geist Mono, monospace">
                IT ACT · GST 2B · DTAA
              </text>

              {/* Computation Flow Conduits */}
              <path className="pg-draw" d="M186 89 C244 89, 256 106, 322 106" stroke="#090D16" strokeWidth="1.6" />
              <path className="pg-draw" d="M186 145 C244 145, 256 126, 322 126" stroke="#9E7E43" strokeWidth="1.5" />

              <rect x="322" y="48" width="164" height="144" fill="#FFFFFF" stroke="#E2E4E9" />
              <line x1="322" y1="48" x2="486" y2="48" stroke="#9E7E43" strokeWidth="2.5" />
              <text x="340" y="74" fill="#090D16" fontSize="8" fontFamily="Geist Mono, monospace">
                RECONCILIATION PACK
              </text>
              <rect x="340" y="92" width="54" height="72" stroke="#090D16" strokeOpacity="0.22" />
              <rect x="406" y="114" width="62" height="50" fill="#090D16" fillOpacity="0.05" stroke="#9E7E43" strokeOpacity="0.45" />

              <g className="pg-node">
                <circle cx="322" cy="106" r="4.5" fill="#090D16" />
                <circle cx="322" cy="126" r="4.5" fill="#9E7E43" />
              </g>
            </>
          )}

          {areaId === 'transaction-valuation' && (
            <>
              {/* DCF Curve, EBITDA Multiples & Sensitivity Corridor */}
              <text x="36" y="38" fill="#9E7E43" fontSize="8" letterSpacing="1.3" fontFamily="Geist Mono, monospace">
                VALUATION &amp; DILIGENCE CURVE
              </text>
              <path
                className="pg-draw"
                d="M42 186 C118 176, 174 114, 248 110 C320 106, 376 58, 476 46"
                stroke="#090D16"
                strokeWidth="2.2"
              />
              <path
                className="pg-draw"
                d="M42 198 C132 190, 210 156, 294 140 C366 126, 420 98, 476 82"
                stroke="#9E7E43"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />

              {/* Valuation Bars */}
              <rect x="92" y="156" width="18" height="38" fill="#090D16" fillOpacity="0.08" stroke="#090D16" strokeOpacity="0.25" />
              <rect x="184" y="128" width="18" height="66" fill="#090D16" fillOpacity="0.1" stroke="#090D16" strokeOpacity="0.25" />
              <rect x="292" y="96" width="18" height="98" fill="#9E7E43" fillOpacity="0.16" stroke="#9E7E43" />
              <rect x="404" y="64" width="18" height="130" fill="#090D16" fillOpacity="0.12" stroke="#090D16" />

              <g className="pg-node">
                <circle cx="101" cy="156" r="4.5" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.5" />
                <circle cx="248" cy="110" r="5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
                <circle cx="413" cy="64" r="5" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.5" />
                <circle cx="476" cy="46" r="5.5" fill="#090D16" />
                <circle cx="476" cy="46" r="2.2" fill="#10B981" />
              </g>
            </>
          )}

          {areaId !== 'audit-assurance' &&
            areaId !== 'direct-indirect-tax' &&
            areaId !== 'transaction-valuation' && (
              <>
                {/* Corporate & FEMA Interlocking Compliance Nexus */}
                <circle className="pg-draw" cx="260" cy="120" r="78" stroke="#9E7E43" strokeOpacity="0.6" strokeWidth="1.2" />
                <circle className="pg-draw" cx="260" cy="120" r="46" stroke="#090D16" strokeOpacity="0.28" strokeWidth="1.2" />
                <line className="pg-draw" x1="112" y1="120" x2="408" y2="120" stroke="#090D16" strokeOpacity="0.25" />
                <line className="pg-draw" x1="260" y1="30" x2="260" y2="210" stroke="#9E7E43" strokeOpacity="0.5" />

                <rect x="34" y="94" width="84" height="52" fill="#FFFFFF" stroke="#E2E4E9" />
                <text x="76" y="124" textAnchor="middle" fill="#090D16" fontSize="8" fontFamily="Geist Mono, monospace">
                  MCA / ROC
                </text>

                <rect x="402" y="94" width="84" height="52" fill="#FFFFFF" stroke="#E2E4E9" />
                <text x="444" y="124" textAnchor="middle" fill="#9E7E43" fontSize="8" fontFamily="Geist Mono, monospace">
                  RBI / FEMA
                </text>

                <g className="pg-node">
                  <circle cx="260" cy="120" r="7" fill="#090D16" />
                  <circle cx="260" cy="120" r="2.5" fill="#10B981" />
                  <circle cx="260" cy="42" r="4.5" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.5" />
                  <circle cx="260" cy="198" r="4.5" fill="#FFFFFF" stroke="#9E7E43" strokeWidth="1.5" />
                  <circle cx="182" cy="120" r="4.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
                  <circle cx="338" cy="120" r="4.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="1.5" />
                </g>
              </>
            )}
        </g>
      </svg>
    </div>
  );
};
