import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Custom editorial financial illustration combining architectural ledger grid lines,
 * statement outlines, a progressive trajectory curve, bronze data points, and
 * restrained verification marks. Reaches a stable resting state with zero looping noise.
 */
export const HeroFinancialIllustration: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const foregroundRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCompactViewport = typeof window !== 'undefined' && window.innerWidth < 768;

    const gridLines = container.querySelectorAll<SVGLineElement>('.hero-grid-line');
    const regMarks = container.querySelectorAll<SVGPathElement>('.hero-reg-mark');
    const docPanels = container.querySelectorAll<SVGGElement>('.hero-doc-panel');
    const trendPrimary = container.querySelector<SVGPathElement>('.hero-trend-primary');
    const trendSecondary = container.querySelector<SVGPathElement>('.hero-trend-secondary');
    const dropLines = container.querySelectorAll<SVGLineElement>('.hero-drop-line');
    const dataNodes = container.querySelectorAll<SVGGElement>('.hero-data-node');
    const verifyMarks = container.querySelectorAll<SVGPathElement>('.hero-verify-check');
    const verifyRings = container.querySelectorAll<SVGCircleElement>('.hero-verify-ring');

    const prepareStrokeDraw = (el: SVGGeometryElement | null) => {
      if (!el || typeof el.getTotalLength !== 'function') return;
      const length = el.getTotalLength();
      el.style.strokeDasharray = `${length}`;
      el.style.strokeDashoffset = `${length}`;
    };

    if (prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      // Prepare stroke-draw paths
      gridLines.forEach((line) => prepareStrokeDraw(line));
      prepareStrokeDraw(trendPrimary);
      prepareStrokeDraw(trendSecondary);
      dropLines.forEach((line) => prepareStrokeDraw(line));
      verifyMarks.forEach((mark) => prepareStrokeDraw(mark));

      if (isCompactViewport) {
        // Simplified, crisp mobile reveal without complex staggered choreography
        gsap.set([...docPanels, ...dataNodes, ...regMarks, ...verifyRings], {
          opacity: 0,
        });
        const mobileTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        mobileTl
          .to(gridLines, { strokeDashoffset: 0, duration: 0.6 })
          .to([trendSecondary, trendPrimary], { strokeDashoffset: 0, duration: 0.8 }, '-=0.3')
          .to(
            [...docPanels, ...dataNodes, ...regMarks, ...verifyRings],
            { opacity: 1, duration: 0.5 },
            '-=0.45'
          )
          .to(dropLines, { strokeDashoffset: 0, duration: 0.4 }, '<')
          .to(verifyMarks, { strokeDashoffset: 0, duration: 0.45 }, '-=0.2');
        return;
      }

      // Desktop 5-stage editorial sequence
      gsap.set(regMarks, { opacity: 0 });
      gsap.set(docPanels, { opacity: 0, y: 10 });
      gsap.set(dataNodes, { opacity: 0, scale: 0.55, transformOrigin: 'center center' });
      gsap.set(verifyRings, { opacity: 0, scale: 0.8, transformOrigin: 'center center' });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Ledger grid lines & registration marks draw into view
      tl.to(gridLines, {
        strokeDashoffset: 0,
        duration: 0.75,
        stagger: 0.035,
      })
        .to(
          regMarks,
          {
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
          },
          '-=0.45'
        )
        // 2. Statement outlines fade calmly into place
        .to(
          docPanels,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.14,
          },
          '-=0.35'
        )
        // 3. Secondary bronze reference line & primary financial trend line trace themselves
        .to(
          trendSecondary,
          {
            strokeDashoffset: 0,
            duration: 0.95,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        .to(
          trendPrimary,
          {
            strokeDashoffset: 0,
            duration: 1.15,
            ease: 'power2.out',
          },
          '-=0.75'
        )
        // 4. Projection lines and bronze data points appear
        .to(
          dropLines,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            stagger: 0.08,
          },
          '-=0.6'
        )
        .to(
          dataNodes,
          {
            opacity: 1,
            scale: 1,
            duration: 0.45,
            stagger: 0.09,
          },
          '-=0.5'
        )
        // 5. Verification marks conclude the composition
        .to(
          verifyRings,
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            stagger: 0.12,
          },
          '-=0.2'
        )
        .to(
          verifyMarks,
          {
            strokeDashoffset: 0,
            duration: 0.45,
            stagger: 0.12,
          },
          '-=0.25'
        );

      // Subtle pointer-responsive depth on desktop only
      if (foregroundRef.current && window.matchMedia('(pointer: fine)').matches) {
        const moveX = gsap.quickTo(foregroundRef.current, 'x', {
          duration: 0.65,
          ease: 'power3.out',
        });
        const moveY = gsap.quickTo(foregroundRef.current, 'y', {
          duration: 0.65,
          ease: 'power3.out',
        });

        const handlePointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          moveX(relX * 7);
          moveY(relY * 5);
        };

        const handlePointerLeave = () => {
          moveX(0);
          moveY(0);
        };

        container.addEventListener('pointermove', handlePointerMove);
        container.addEventListener('pointerleave', handlePointerLeave);

        return () => {
          container.removeEventListener('pointermove', handlePointerMove);
          container.removeEventListener('pointerleave', handlePointerLeave);
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-[560px] mx-auto select-none">
      <svg
        viewBox="0 0 560 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Architectural financial ledger and precision assurance geometric illustration"
        className="w-full h-auto overflow-visible"
      >
        {/* Ledger horizontal baseline grid */}
        <g stroke="#090D16" strokeOpacity="0.11" strokeWidth="1">
          <line className="hero-grid-line" x1="24" y1="56" x2="536" y2="56" />
          <line className="hero-grid-line" x1="24" y1="128" x2="536" y2="128" />
          <line className="hero-grid-line" x1="24" y1="200" x2="536" y2="200" />
          <line className="hero-grid-line" x1="24" y1="272" x2="536" y2="272" />
          <line className="hero-grid-line" x1="24" y1="344" x2="536" y2="344" strokeOpacity="0.24" />
        </g>

        {/* Ledger vertical structural columns */}
        <g stroke="#090D16" strokeOpacity="0.1" strokeWidth="1">
          <line className="hero-grid-line" x1="68" y1="32" x2="68" y2="378" strokeOpacity="0.22" />
          <line className="hero-grid-line" x1="164" y1="32" x2="164" y2="378" />
          <line className="hero-grid-line" x1="260" y1="32" x2="260" y2="378" />
          <line className="hero-grid-line" x1="356" y1="32" x2="356" y2="378" />
          <line className="hero-grid-line" x1="452" y1="32" x2="452" y2="378" />
        </g>

        {/* Fine bronze corner & axis registration marks */}
        <g stroke="#9E7E43" strokeWidth="1.2">
          <path className="hero-reg-mark" d="M24 44 V32 H36" />
          <path className="hero-reg-mark" d="M524 32 H536 V44" />
          <path className="hero-reg-mark" d="M24 366 V378 H36" />
          <path className="hero-reg-mark" d="M524 378 H536 V366" />
          {/* Precision axis crosshairs */}
          <path className="hero-reg-mark" d="M64 344 H72 M68 340 V348" />
          <path className="hero-reg-mark" d="M256 200 H264 M260 196 V204" />
        </g>

        {/* Background financial statement outline */}
        <g className="hero-doc-panel">
          <rect
            x="292"
            y="68"
            width="196"
            height="242"
            fill="#FFFFFF"
            fillOpacity="0.72"
            stroke="#090D16"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <line x1="316" y1="100" x2="404" y2="100" stroke="#9E7E43" strokeWidth="1.4" />
          <line x1="316" y1="126" x2="464" y2="126" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="316" y1="146" x2="444" y2="146" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="316" y1="166" x2="458" y2="166" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
          <line x1="316" y1="198" x2="464" y2="198" stroke="#090D16" strokeOpacity="0.2" strokeWidth="1" />
        </g>

        {/* Foreground interactive layer */}
        <g ref={foregroundRef}>
          {/* Primary audit/statement folio outline */}
          <g className="hero-doc-panel">
            <rect
              x="98"
              y="104"
              width="184"
              height="212"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#090D16"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <line x1="120" y1="132" x2="188" y2="132" stroke="#090D16" strokeWidth="1.5" />
            <line x1="120" y1="158" x2="258" y2="158" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="120" y1="176" x2="242" y2="176" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="120" y1="194" x2="252" y2="194" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="120" y1="224" x2="258" y2="224" stroke="#9E7E43" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="120" y1="246" x2="220" y2="246" stroke="#090D16" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="120" y1="286" x2="258" y2="286" stroke="#090D16" strokeOpacity="0.24" strokeWidth="1" />
          </g>

          {/* Subtle bronze reference curve */}
          <path
            className="hero-trend-secondary"
            d="M 68 320 C 142 308, 206 274, 260 250 C 324 222, 392 206, 488 158"
            stroke="#9E7E43"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />

          {/* Primary financial precision trend line */}
          <path
            className="hero-trend-primary"
            d="M 68 310 C 128 302, 168 258, 214 242 C 266 224, 308 232, 356 178 C 402 126, 444 128, 502 88"
            stroke="#090D16"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Vertical projection lines from nodes to baseline */}
          <g stroke="#9E7E43" strokeOpacity="0.45" strokeWidth="1">
            <line className="hero-drop-line" x1="164" y1="267" x2="164" y2="344" />
            <line className="hero-drop-line" x1="260" y1="230" x2="260" y2="344" />
            <line className="hero-drop-line" x1="356" y1="178" x2="356" y2="344" />
            <line className="hero-drop-line" x1="452" y1="117" x2="452" y2="344" />
          </g>

          {/* Carefully positioned bronze data points */}
          <g>
            <g className="hero-data-node">
              <circle cx="68" cy="310" r="4.5" fill="#F7F7F5" stroke="#090D16" strokeWidth="1.5" />
            </g>
            <g className="hero-data-node">
              <circle cx="164" cy="267" r="5" fill="#F7F7F5" stroke="#9E7E43" strokeWidth="1.5" />
              <circle cx="164" cy="267" r="2" fill="#9E7E43" />
            </g>
            <g className="hero-data-node">
              <circle cx="260" cy="230" r="5" fill="#F7F7F5" stroke="#9E7E43" strokeWidth="1.5" />
              <circle cx="260" cy="230" r="2" fill="#9E7E43" />
            </g>
            <g className="hero-data-node">
              <circle cx="356" cy="178" r="5.5" fill="#F7F7F5" stroke="#090D16" strokeWidth="1.5" />
              <circle cx="356" cy="178" r="2.2" fill="#9E7E43" />
            </g>
            <g className="hero-data-node">
              <circle cx="452" cy="117" r="5" fill="#F7F7F5" stroke="#9E7E43" strokeWidth="1.5" />
              <circle cx="452" cy="117" r="2" fill="#9E7E43" />
            </g>
            <g className="hero-data-node">
              <circle cx="502" cy="88" r="5.5" fill="#090D16" />
              <circle cx="502" cy="88" r="2" fill="#F7F7F5" />
            </g>
          </g>

          {/* Subtle emerald verification marks on statement folios */}
          <g>
            <circle
              className="hero-verify-ring"
              cx="248"
              cy="132"
              r="10"
              fill="#10B981"
              fillOpacity="0.09"
              stroke="#10B981"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            <path
              className="hero-verify-check"
              d="M243.5 132.2 L246.8 135.4 L252.8 128.8"
              stroke="#10B981"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <circle
              className="hero-verify-ring"
              cx="454"
              cy="100"
              r="10"
              fill="#10B981"
              fillOpacity="0.09"
              stroke="#10B981"
              strokeOpacity="0.6"
              strokeWidth="1"
            />
            <path
              className="hero-verify-check"
              d="M449.5 100.2 L452.8 103.4 L458.8 96.8"
              stroke="#10B981"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* Minimal typographic scale caption along lower baseline */}
        <g fill="#525866" fontSize="9.5" fontFamily="Geist Mono, monospace" letterSpacing="0.08em">
          <text x="68" y="366">T1</text>
          <text x="160" y="366">T2</text>
          <text x="256" y="366">T3</text>
          <text x="352" y="366">T4</text>
          <text x="448" y="366">T5</text>
        </g>
      </svg>
    </div>
  );
};
