// Compiles the C code of the build sheet as it stands on the page and draws a room with it, looking in all four directions.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const page = readFileSync(new URL('../pages/BuildSheet.tsx', import.meta.url), 'utf8');
const blocks = [...page.matchAll(/<pre>\{`(.*?)`\}<\/pre>/gs)].map((match) => match[1]);
const code = (words) => blocks.find((block) => block.includes(words)) ?? assert.fail(`no code with "${words}" on the page`);

const program = `
#include <stdio.h>
#include <math.h>
${code('typedef struct s_vec2')}
int main(void) {
  char *map[] = {"1111111", "1000001", "1000001", "1000001", "1000001", "1000001", "1111111"};
  double look[4][2] = {{0, -1}, {0, 1}, {1, 0}, {-1, 0}};
  int w = 640, h = 480;
  t_img tex = {.w = 64, .h = 64};
  for (int i = 0; i < 4; i++) {
    t_player p = {.pos = {3.5, 3.5}, .dir = {look[i][0], look[i][1]}};
    p.plane.x = -p.dir.y * 0.66;
    p.plane.y = p.dir.x * 0.66;
    int left = 0, right = 0, first = tex.h, last = 0;
    for (int x = 0; x < w; x++) {
      t_ray ray = {0};
      ray.camera_x = 2.0 * x / (double)w - 1.0;
      ray.dir.x = p.dir.x + p.plane.x * ray.camera_x;
      ray.dir.y = p.dir.y + p.plane.y * ray.camera_x;
      ${code('ray.map_x = (int)')}
      ${code('ray.hit = 0')}
      ray.perp_dist = ray.side_hit == 0 ? ray.side.x - ray.delta.x : ray.side.y - ray.delta.y;
      ${code('ray.line_h =')}
      ${code('ray.wall_x =')}
      if (x == w / 2 - 40) left = ray.tex_x;
      if (x == w / 2 + 40) right = ray.tex_x;
      for (int y = ray.draw_start; y < ray.draw_end; y++) {
        ${code('ray.tex_y =')}
        if (ray.tex_y < first) first = ray.tex_y;
        if (ray.tex_y > last) last = ray.tex_y;
      }
    }
    printf("%d %d %d %d\\n", left, right, first, last);
  }
}`;

test('the C code of the build sheet draws textures the right way round', { skip: spawnSync('cc', ['--version']).error ? 'no C compiler here' : false }, () => {
  const folder = mkdtempSync(join(tmpdir(), 'build-sheet-'));
  try {
    writeFileSync(join(folder, 'sheet.c'), program);
    execFileSync('cc', ['-w', '-o', join(folder, 'sheet'), join(folder, 'sheet.c'), '-lm']);
    const views = execFileSync(join(folder, 'sheet'), { encoding: 'utf8' }).trim().split('\n').map((line) => line.split(' ').map(Number));
    assert.equal(views.length, 4);
    for (const [left, right, first, last] of views) {
      assert.ok(left < right, `the texture is mirrored: column ${left} is left of column ${right}`);
      assert.deepEqual([first, last], [0, 63], 'the rows of the texture that are read');
    }
  } finally {
    rmSync(folder, { recursive: true });
  }
});
