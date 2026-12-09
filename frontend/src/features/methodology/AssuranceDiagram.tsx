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

const CALIBRATION_TICKS = Array.from({ length: 24 }, (_, idx) => idx * 15);

/**
 * Signature multi-ring circular assurance diagram with precision bezel ticks,
 * continuous perimeter arc linking the six assurance disciplines, and synchronized
 * rotation per scroll-activated review phase.
 */
export const AssuranceDiagram: React.FC<AssuranceDiagramProps> = ({
  activePhase,
  onSelectPhase,
}) => {
  const rotationDeg = activePhase * 60;
  const cx = 190;
  const cy = 124;
  const radius = 64;

  return (
    <div className="mt-6 border border-white/15 bg-[#0D1320] p-4 max-w-[400px]">
      <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-white/10">
        <span className="font-mono-tech text-[10px] text-[#9E7E43]">
          AUDIT &amp; REVIEW CYCLE
        </span>
        <span className="font-mono-tech text-[10px] text-[#10B981]">
          STAGE 0{activePhase + 1} / 04
        </span>
      </div>

      <svg
        viewBox="0 0 380 248"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Assurance methodology diagram connecting planning, risk assessment, evidence, evaluation, reporting, and review"
      >
        {/* Outer bezel calibration ticks */}
        {CALIBRATION_TICKS.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + 76 * Math.cos(rad);
          const y1 = cy + 76 * Math.sin(rad);
          const x2 = cx + 80 * Math.cos(rad);
          const y2 = cy + 80 * Math.sin(rad);
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#FFFFFF"
              strokeOpacity={deg % 90 === 0 ? 0.3 : 0.1}
              strokeWidth="1"
            />
          );
        })}

        {/* Primary perimeter ring + rotating bronze calibration ring */}
        <circle cx={cx} cy={cy} r={radius} stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
        <circle
          cx={cx}
          cy={cy}
          r={42}
          stroke="#9E7E43"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="6 4"
          style={{
            transform: `rotate(${rotationDeg}deg)`,
            transformOrigin: `${cx}px ${cy}px`,
            transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <path
          d={`M ${cx} ${cy - 48} A 48 48 0 0 1 ${cx + 41.5} ${cy - 24}`}
          stroke="#10B981"
          strokeWidth="1.8"
          strokeLinecap="round"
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
                strokeOpacity={isActive ? 0.95 : 0.14}
                strokeWidth={isActive ? 1.6 : 1}
              />
              <circle
                cx={x}
                cy={y}
                r={isActive ? 6 : 3.5}
                fill={isActive ? '#9E7E43' : '#090D16'}
                stroke={isActive ? '#FFFFFF' : '#525866'}
                strokeWidth="1.2"
              />
              {isActive && <circle cx={x} cy={y} r="2" fill="#10B981" />}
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
