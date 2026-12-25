import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
after(() => vite.close());
const { DEMO_DIR, DEMO_RAY, DEMO_START, DEMO_STEPS } = await vite.ssrLoadModule('/utils/demoRay.ts');

test('the DDA drawing shows exactly the cells that the ray crosses', () => {
  const crossed = [];
  for (let t = 0; t < DEMO_RAY.perpWallDist + 1e-3; t += 1e-4) {
    const cell = `${Math.floor(DEMO_START.x + DEMO_DIR.x * t)},${Math.floor(DEMO_START.y + DEMO_DIR.y * t)}`;
    if (crossed.at(-1) !== cell) crossed.push(cell);
  }
  assert.deepEqual(DEMO_STEPS.map((s) => `${s.mapX},${s.mapY}`), crossed);
});

test('its numbers agree with the ones worked out by hand', () => {
  const numbers = DEMO_STEPS.map((s) => [s.sideDistX.toFixed(3), s.sideDistY.toFixed(3)].join(' '));
  assert.deepEqual(numbers, ['1.000 1.333', '2.250 1.333', '2.250 3.000', '3.500 3.000']);
  assert.equal(DEMO_RAY.perpWallDist.toFixed(3), '2.250');
});
