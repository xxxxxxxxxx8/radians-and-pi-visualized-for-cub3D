import React, { useRef } from 'react';

interface UnitCircleProps {
  angle: number;
  setAngle: (val: number) => void;
}

const SIZE = 300;
const RADIUS = 110;
const CENTER = SIZE / 2;

const UnitCircle: React.FC<UnitCircleProps> = ({ angle, setAngle }) => {
  const drawing = useRef<HTMLDivElement>(null);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const x = CENTER + cos * RADIUS;
  const y = CENTER - sin * RADIUS; // SVG counts y downward

  const grab = (e: React.PointerEvent) => drawing.current?.setPointerCapture(e.pointerId);
  const follow = (e: React.MouseEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    const turn = Math.atan2(box.top + box.height / 2 - e.clientY, e.clientX - box.left - box.width / 2);
    setAngle(turn < 0 ? turn + Math.PI * 2 : turn);
  };

  return (
    <div className="flex flex-col items-center bg-slate-900/50 p-6 rounded-2xl border border-slate-700">
      <h3 className="text-xl font-bold mb-2 text-emerald-400">The unit circle</h3>
      <div
        ref={drawing}
        className="relative w-full max-w-[300px] cursor-crosshair"
        onPointerDown={(e) => e.pointerType === 'mouse' && grab(e)}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && follow(e)}
        onClick={follow}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="block w-full h-auto" aria-hidden="true">
          <line x1={0} y1={CENTER} x2={SIZE} y2={CENTER} stroke="#334155" />
          <line x1={CENTER} y1={0} x2={CENTER} y2={SIZE} stroke="#334155" />
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
          <path d={`M ${CENTER + RADIUS} ${CENTER} A ${RADIUS} ${RADIUS} 0 ${angle > Math.PI ? 1 : 0} 0 ${x} ${y}`} fill="none" stroke="#10b981" strokeWidth="4" />
          <line x1={x} y1={y} x2={x} y2={CENTER} stroke="#f43f5e" strokeWidth="2" strokeDasharray="3 3" />
          <line x1={x} y1={y} x2={CENTER} y2={y} stroke="#3b82f6" strokeWidth="2" strokeDasharray="3 3" />
          <line x1={CENTER} y1={CENTER} x2={x} y2={y} stroke="#f8fafc" strokeWidth="2" />
          <circle cx={x} cy={y} r={8} fill="#f8fafc" />
          <text x={SIZE - 4} y={CENTER - 6} textAnchor="end" fontSize="12" fill="#94a3b8">r = 1</text>
        </svg>
        {/* Room for a finger to take the point. Everywhere else a finger scrolls the page. */}
        <div
          className="absolute w-16 h-16 -translate-x-1/2 -translate-y-1/2 touch-none"
          style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
          onPointerDown={grab}
        />
      </div>

      <label className="w-full max-w-[300px] mt-2 text-sm text-slate-400">
        Angle
        <input type="range" min={0} max={6.28} step={0.01} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full" />
      </label>
      <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 text-sm font-mono">
        <span className="text-emerald-400">θ: {angle.toFixed(3)} rad</span>
        <span className="text-slate-400">arc: {angle.toFixed(3)}</span>
        <span className="text-blue-400">cos(θ): {cos.toFixed(3)}</span>
        <span className="text-rose-400">sin(θ): {sin.toFixed(3)}</span>
      </div>
      <p className="mt-4 text-sm text-slate-400 max-w-xs text-center">
        On a circle with radius 1, the <strong>angle θ</strong> in radians is exactly as long as the <strong>arc</strong> you walked along the edge.
      </p>
    </div>
  );
};

export default UnitCircle;
