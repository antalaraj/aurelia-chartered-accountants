import React from 'react';

interface AssuranceDiagramProps {
  activePhase: number;
  onSelectPhase?: (phaseIndex: number) => void;
}

const METHODOLOGY_NODES = [
  { label: 'PLANNING', angleDeg: -90, phaseIndex: 0, anchor: 'middle' as const, dx: 0, dy: -22 },
  { label: 'RISK ASSESSMENT', angleDeg: -26, phaseIndex: 0, anchor: 'start' as const, dx: 14, dy: 3 },
  { label: 'EVIDENCE', angleDeg: 26, phaseIndex: 1, anchor: 'start' as const, dx: 14, dy: 3 },
  { label: 'EVALUATION', angleDeg: 90, phaseIndex: 2, anchor: 'middle' as const, dx: 0, dy: 24 },
  { label: 'REPORTING', angleDeg: 154, phaseIndex: 3, anchor: 'end' as const, dx: -14, dy: 3 },
  { label: 'REVIEW', angleDeg: -154, phaseIndex: 3, anchor: 'end' as const, dx: -14, dy: 3 },
];

/**
 * Concentric assurance process diagram with non-overlapping directional label anchors
 * and interactive node selection synchronized with scroll position.
 */
export const AssuranceDiagram: React.FC<AssuranceDiagramProps> = ({
  activePhase,
  onSelectPhase,
}) => {
  const rotationDeg = activePhase * 60;
  const cx = 190;
  const cy = 122;
  const radius = 64;

  return (
    <div className="mt-6 border border-white/10 bg-[#0D1320] p-4 max-w-[390px]">
      <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-white/10">
        <span className="font-mono-tech text-[10px] text-[#9E7E43]">
          ASSURANCE PROCESS RING
        </span>
        <span className="font-mono-tech text-[10px] text-[#10B981]">
          PHASE 0{activePhase + 1} / 04
        </span>
      </div>

      <svg
        viewBox="0 0 380 244"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Assurance methodology diagram connecting planning, risk assessment, evidence, evaluation, reporting, and review"
      >
        <circle cx={cx} cy={cy} r={radius} stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1" />
        <circle
          cx={cx}
          cy={cy}
          r={40}
          stroke="#9E7E43"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeDasharray="4 4"
          style={{
            transform: `rotate(${rotationDeg}deg)`,
            transformOrigin: `${cx}px ${cy}px`,
            transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        {METHODOLOGY_NODES.map((node) => {
          const rad = (node.angleDeg * Math.PI) / 180;
          const x = cx + radius * Math.cos(rad);
          const y = cy + radius * Math.sin(rad);
          const isActive = node.phaseIndex === activePhase;

          return (
            <g
              key={node.label}
              onClick={() => onSelectPhase?.(node.phaseIndex)}
              className="cursor-pointer"
            >
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={isActive ? '#9E7E43' : '#FFFFFF'}
                strokeOpacity={isActive ? 0.9 : 0.14}
                strokeWidth={isActive ? 1.5 : 1}
              />
              <circle
                cx={x}
                cy={y}
                r={isActive ? 5.5 : 3.5}
                fill={isActive ? '#9E7E43' : '#090D16'}
                stroke={isActive ? '#FFFFFF' : '#525866'}
                strokeWidth="1.2"
              />
              {isActive && <circle cx={x} cy={y} r="1.8" fill="#10B981" />}
              <text
                x={x + node.dx}
                y={y + node.dy}
                textAnchor={node.anchor}
                fill={isActive ? '#FFFFFF' : '#8A93A5'}
                fontSize="8"
                fontWeight={isActive ? '600' : '400'}
                letterSpacing="0.8"
                fontFamily="Geist Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r="18" fill="#090D16" stroke="#9E7E43" strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r="3" fill="#10B981" />
      </svg>
    </div>
  );
};
