import { castRayDetailed } from './engine';

// One ray for the DDA drawing and for the table next to it. Both show what the engine computes, step 0 is the start.
export const DEMO_MAP = [
  [0, 0, 0, 1, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0],
];
export const DEMO_START = { x: 1.2, y: 1.8 };
export const DEMO_DIR = { x: 0.8, y: -0.6 };
export const DEMO_RAY = castRayDetailed(DEMO_START.x, DEMO_START.y, DEMO_DIR.x, DEMO_DIR.y, DEMO_MAP);

export interface DemoStep {
  mapX: number;
  mapY: number;
  sideDistX: number;
  sideDistY: number;
  took?: 'x' | 'y';
}

export const DEMO_STEPS: DemoStep[] = [
  { mapX: Math.floor(DEMO_START.x), mapY: Math.floor(DEMO_START.y), sideDistX: DEMO_RAY.sideDistX0, sideDistY: DEMO_RAY.sideDistY0 },
  ...DEMO_RAY.steps,
];
