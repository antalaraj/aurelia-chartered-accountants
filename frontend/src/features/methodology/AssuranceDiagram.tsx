import React from 'react';

interface AssuranceDiagramProps {
  activePhase: number;
}

const METHODOLOGY_NODES = [
  { label: 'PLANNING', angleDeg: -90, phaseIndex: 0 },
  { label: 'RISK ASSESSMENT', angleDeg: -30, phaseIndex: 0 },
  { label: 'EVIDENCE', angleDeg: 30, phaseIndex: 1 },
  { label: 'EVALUATION', angleDeg: 90, phaseIndex: 2 },
  { label: 'REPORTING', angleDeg: 150, phaseIndex: 3 },
  { label: 'REVIEW', angleDeg: 210, phaseIndex: 3 },
];

/**
 * Interactive SVG concentric assurance diagram responding smoothly to the scroll-pinned phase.
 */
export const AssuranceDiagram: React.FC<AssuranceDiagramProps> = ({ activePhase }) => {
  const rotationDeg = activePhase * 60;

  return (
    <div className="mt-8 border border-white/10 bg-[#0D1320] p-4 max-w-[360px]">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
        <span className="font-mono-tech text-[10px] text-[#9E7E43]">
          ASSURANCE PROCESS RING
        </span>
        <span className="font-mono-tech text-[10px] text-[#10B981]">
          PHASE 0{activePhase + 1} / 04
        </span>
      </div>

      <svg
        viewBox="0 0 320 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Assurance methodology diagram connecting planning, risk assessment, evidence, evaluation, reporting, and review"
      >
        <circle cx="160" cy="115" r="76" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
        <circle
          cx="160"
          cy="115"
          r="52"
          stroke="#9E7E43"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="4 4"
          style={{
            transform: `rotate(${rotationDeg}deg)`,
            transformOrigin: '160px 115px',
            transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        {METHODOLOGY_NODES.map((node) => {
          const rad = (node.angleDeg * Math.PI) / 180;
          const x = 160 + 76 * Math.cos(rad);
          const y = 115 + 76 * Math.sin(rad);
          const lx = 160 + 106 * Math.cos(rad);
          const ly = 115 + 102 * Math.sin(rad);
          const isActive = node.phaseIndex === activePhase;

          return (
            <g key={node.label}>
              <line
                x1="160"
                y1="115"
                x2={x}
                y2={y}
                stroke={isActive ? '#9E7E43' : '#FFFFFF'}
                strokeOpacity={isActive ? 0.9 : 0.12}
                strokeWidth={isActive ? 1.5 : 1}
                style={{ transition: 'stroke 400ms ease, stroke-opacity 400ms ease' }}
              />
              <circle
                cx={x}
                cy={y}
                r={isActive ? 5.5 : 3.5}
                fill={isActive ? '#9E7E43' : '#090D16'}
                stroke={isActive ? '#FFFFFF' : '#525866'}
                strokeWidth="1.2"
                style={{ transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
              {isActive && <circle cx={x} cy={y} r="1.8" fill="#10B981" />}
              <text
                x={lx}
                y={ly + 3}
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : '#8A93A5'}
                fontSize="7.5"
                fontWeight={isActive ? '600' : '400'}
                fontFamily="Geist Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        <circle cx="160" cy="115" r="20" fill="#090D16" stroke="#9E7E43" strokeWidth="1.2" />
        <circle cx="160" cy="115" r="3" fill="#10B981" />
      </svg>
    </div>
  );
};
