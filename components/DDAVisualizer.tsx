import React, { useState } from 'react';
import { DEMO_DIR, DEMO_MAP, DEMO_RAY, DEMO_START, DEMO_STEPS } from '../utils/demoRay';

const TILE = 64;
const COLUMNS = DEMO_MAP[0].length;
const ROWS = DEMO_MAP.length;
const BLUE = '#60a5fa';
const ROSE = '#fb7185';

const at = (distance: number) => ({
  x: (DEMO_START.x + DEMO_DIR.x * distance) * TILE,
  y: (DEMO_START.y + DEMO_DIR.y * distance) * TILE,
});

const DDAVisualizer: React.FC = () => {
  const [step, setStep] = useState(0);
  const last = DEMO_STEPS.length - 1;
  const { mapX, mapY, sideDistX, sideDistY } = DEMO_STEPS[step];
  const crossings = DEMO_STEPS.slice(1, step + 1).map((s) => ({
    took: s.took,
    distance: s.took === 'x' ? s.sideDistX - DEMO_RAY.deltaDistX : s.sideDistY - DEMO_RAY.deltaDistY,
  }));
  const reached = at(crossings[crossings.length - 1]?.distance ?? 0);
  const hit = at(DEMO_RAY.perpWallDist);
  const next = sideDistX < sideDistY ? 'x' : 'y';

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-4">
        <svg viewBox={`-16 -16 ${COLUMNS * TILE + 18} ${ROWS * TILE + 18}`} className="w-full h-auto" role="img" aria-label={`Step ${step} of ${last}: the ray is in cell ${mapX}, ${mapY}`}>
          {DEMO_MAP.map((row, y) =>
            row.map((wall, x) => {
              const visited = DEMO_STEPS.slice(0, step + 1).some((s) => s.mapX === x && s.mapY === y);
              return (
                <rect
                  key={`${x},${y}`}
                  x={x * TILE}
                  y={y * TILE}
                  width={TILE}
                  height={TILE}
                  fill={wall ? '#f43f5e' : '#10b981'}
                  fillOpacity={wall ? (visited ? 0.6 : 0.25) : visited ? 0.2 : 0}
                  stroke="#334155"
                />
              );
            })
          )}
          {Array.from({ length: COLUMNS }, (_, x) => (
            <text key={`x${x}`} x={(x + 0.5) * TILE} y={-5} textAnchor="middle" fontSize="11" fill="#94a3b8">{x}</text>
          ))}
          {Array.from({ length: ROWS }, (_, y) => (
            <text key={`y${y}`} x={-9} y={(y + 0.5) * TILE + 4} textAnchor="middle" fontSize="11" fill="#94a3b8">{y}</text>
          ))}

          <line x1={DEMO_START.x * TILE} y1={DEMO_START.y * TILE} x2={hit.x} y2={hit.y} stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1={DEMO_START.x * TILE} y1={DEMO_START.y * TILE} x2={reached.x} y2={reached.y} stroke="#f8fafc" strokeWidth="2" />
          {crossings.map(({ took, distance }) => {
            const { x, y } = at(distance);
            return <circle key={distance} cx={x} cy={y} r={5} fill={took === 'x' ? BLUE : ROSE} />;
          })}
          <circle cx={DEMO_START.x * TILE} cy={DEMO_START.y * TILE} r={6} fill="#10b981" />
        </svg>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
            className="px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 text-sm font-bold disabled:opacity-40"
          >
            Back
          </button>
          <button
            onClick={() => setStep(step + 1)}
            disabled={step === last}
            className="px-4 py-2 bg-emerald-500 text-slate-950 rounded-lg hover:bg-emerald-400 text-sm font-bold disabled:opacity-40"
          >
            Next step
          </button>
          <span className="ml-auto text-sm text-slate-400">Step {step} of {last}</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-emerald-400">Step data</h4>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">mapX, mapY:</span>
              <span>{mapX}, {mapY}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">sideDistX:</span>
              <span className="text-blue-400">{sideDistX.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">sideDistY:</span>
              <span className="text-rose-400">{sideDistY.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">deltaDistX, deltaDistY:</span>
              <span>{DEMO_RAY.deltaDistX.toFixed(3)}, {DEMO_RAY.deltaDistY.toFixed(3)}</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-sm text-slate-300 leading-relaxed min-h-[9rem]" aria-live="polite">
          {step === last ? (
            <p>
              Cell ({mapX}, {mapY}) is a wall, so the ray stops. The last step was on X, so <code>perpWallDist</code> is{' '}
              <code>sideDistX - deltaDistX</code> = {DEMO_RAY.perpWallDist.toFixed(3)}. The loop had already added one step too many.
            </p>
          ) : next === 'x' ? (
            <p>
              <span className="text-blue-400">sideDistX</span> is smaller, so a vertical line comes first. Next, <code>mapX</code> changes by one and{' '}
              <code>sideDistX</code> grows by <code>deltaDistX</code>.
            </p>
          ) : (
            <p>
              <span className="text-rose-400">sideDistY</span> is smaller, so a horizontal line comes first. Next, <code>mapY</code> changes by one and{' '}
              <code>sideDistY</code> grows by <code>deltaDistY</code>.
            </p>
          )}
          <p className="mt-2 text-slate-400">Always taking the nearer line means that no cell on the way is skipped.</p>
        </div>
      </div>
    </div>
  );
};

export default DDAVisualizer;
