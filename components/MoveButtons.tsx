import React from 'react';
import type { Move } from '../utils/useMoves';

const BUTTONS: [Move, string][] = [
  ['left', 'Turn left'],
  ['forward', 'Walk'],
  ['back', 'Back up'],
  ['right', 'Turn right'],
];

// Four buttons to hold down, for everyone without a keyboard.
export default function MoveButtons({ held }: { held: React.RefObject<Set<Move>> }) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {BUTTONS.map(([move, label]) => {
        const release = () => held.current.delete(move);
        return (
          <button
            key={move}
            type="button"
            className="min-h-12 px-0.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-emerald-500 active:text-slate-950 text-xs sm:text-sm font-bold select-none touch-none"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              held.current.add(move);
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onKeyDown={(e) => {
              if (e.key !== ' ' && e.key !== 'Enter') return;
              e.preventDefault();
              held.current.add(move);
            }}
            onKeyUp={release}
            onBlur={release}
            onContextMenu={(e) => e.preventDefault()}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
