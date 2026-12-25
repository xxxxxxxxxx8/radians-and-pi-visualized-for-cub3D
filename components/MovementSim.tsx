import React, { useEffect, useState } from 'react';
import { PlayerState } from '../types';
import { useMoves } from '../utils/useMoves';
import MoveButtons from './MoveButtons';

const MAP = [
  '111111111111111',
  '100000000000001',
  '100000000111001',
  '100000000100001',
  '100110000100001',
  '100110000000001',
  '100000000000001',
  '100000000000001',
  '111111111111111',
];
const WALK = 4; // cells per second
const TURN = 2.5; // radians per second

const isWall = (x: number, y: number) => MAP[Math.floor(y)]?.[Math.floor(x)] !== '0';

const MovementSim: React.FC = () => {
  const held = useMoves();
  const [player, setPlayer] = useState<PlayerState>({ pos: { x: 6.5, y: 2.5 }, angle: 0.4 });

  useEffect(() => {
    let last = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      const moves = held.current;
      last = now;
      if (moves.size) {
        setPlayer(({ pos, angle }) => {
          const turn = Number(moves.has('right')) - Number(moves.has('left'));
          const walk = Number(moves.has('forward')) - Number(moves.has('back'));
          const next = angle + turn * TURN * dt;
          const x = pos.x + Math.cos(next) * walk * WALK * dt;
          const y = pos.y + Math.sin(next) * walk * WALK * dt;
          const stayX = isWall(x, pos.y);
          return { pos: { x: stayX ? pos.x : x, y: isWall(stayX ? pos.x : x, y) ? pos.y : y }, angle: next };
        });
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [held]);

  const { pos, angle } = player;

  return (
    <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700 flex flex-col md:flex-row gap-6">
      <div className="flex-1 min-w-0 space-y-4">
        <h3 className="text-xl font-bold text-yellow-400">Walk around</h3>
        <svg viewBox={`0 0 ${MAP[0].length} ${MAP.length}`} className="w-full h-auto bg-slate-950 rounded-lg" role="img" aria-label="A small map from above with the player in it">
          {MAP.map((row, y) =>
            [...row].map((cell, x) => (
              <rect key={`${x},${y}`} x={x} y={y} width={1} height={1} fill={cell === '1' ? '#334155' : 'none'} stroke="#1e293b" strokeWidth={0.04} />
            ))
          )}
          <g transform={`translate(${pos.x} ${pos.y}) rotate(${(angle * 180) / Math.PI})`}>
            <line x1={0} y1={0} x2={1} y2={0} stroke="#f8fafc" strokeWidth={0.12} />
            <circle r={0.32} fill="#facc15" />
          </g>
        </svg>
        <MoveButtons held={held} />
        <div className="flex gap-4 text-xs font-mono">
          <div className="bg-slate-800 p-2 rounded flex-1">
            <span className="text-slate-400">x:</span> {pos.x.toFixed(2)}<br />
            <span className="text-slate-400">y:</span> {pos.y.toFixed(2)}
          </div>
          <div className="bg-slate-800 p-2 rounded flex-1">
            <span className="text-slate-400">θ:</span> {angle.toFixed(2)}<br />
            <span className="text-slate-400">dir:</span> [{Math.cos(angle).toFixed(2)}, {Math.sin(angle).toFixed(2)}]
          </div>
        </div>
      </div>

      <div className="flex-1 min-w-0 space-y-4">
        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-sm font-mono">
          <p className="text-slate-400 mb-2">// walking, dt is the time since the last frame</p>
          <div className="text-emerald-400">
            x += cos(θ) * speed * dt;<br />
            y += sin(θ) * speed * dt;
          </div>
          <p className="text-slate-400 mt-4 mb-2">// turning</p>
          <div className="text-emerald-400">
            θ += turn * dt;
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          Hold the buttons, or use <kbd className="px-1 bg-slate-700 rounded text-slate-100">W</kbd> and{' '}
          <kbd className="px-1 bg-slate-700 rounded text-slate-100">S</kbd> to walk, <kbd className="px-1 bg-slate-700 rounded text-slate-100">A</kbd> and{' '}
          <kbd className="px-1 bg-slate-700 rounded text-slate-100">D</kbd> to turn. The <strong>cosine</strong> is the part of each step along x,
          the <strong>sine</strong> the part along y. Together they form the <span className="text-fuchsia-400 font-bold">direction vector</span>.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed">
          x and y are checked against the walls one after the other. That is why you slide along a wall instead of sticking to it.
        </p>
      </div>
    </div>
  );
};

export default MovementSim;
