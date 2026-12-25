import { useEffect, useRef } from 'react';

export type Move = 'forward' | 'back' | 'left' | 'right';

const KEYS: Record<string, Move> = { KeyW: 'forward', KeyS: 'back', KeyA: 'left', KeyD: 'right', ArrowLeft: 'left', ArrowRight: 'right' };

// Letters typed into a field are text, and arrows on a slider belong to the slider.
function isTyping({ target, code }: KeyboardEvent) {
  if (!(target instanceof HTMLElement)) return false;
  return target.matches('textarea, select, input:not([type="range"])') || (code.startsWith('Arrow') && target.matches('input'));
}

// The moves that are held down right now, by key or by button.
export function useMoves() {
  const held = useRef(new Set<Move>());

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const move = KEYS[e.code];
      if (move && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping(e)) held.current.add(move);
    };
    const up = (e: KeyboardEvent) => held.current.delete(KEYS[e.code]);
    const stop = () => held.current.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', stop);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', stop);
    };
  }, []);

  return held;
}
