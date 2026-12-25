import React from 'react';
import ASCIIDiagram from '../components/ASCIIDiagram';
import LessonEnding from '../components/LessonEnding';
import Math from '../components/Math';

export default function TextureMapping() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-4xl">
      <header className="space-y-3">
        <h1 className="text-4xl font-black text-white tracking-tight">Texture mapping (texX/texY, flipping)</h1>
        <p className="text-lg text-slate-400 leading-relaxed">
          After you know where the ray hit the wall, you compute which column of the texture to sample.
        </p>
      </header>

      <section className="space-y-4">
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
          <Math block>{String.raw`\text{wallX} = \begin{cases}
posY + perpWallDist\cdot rayDirY & side=0\\
posX + perpWallDist\cdot rayDirX & side=1
\end{cases}`}</Math>
          <Math block>{String.raw`wallX \leftarrow wallX - \lfloor wallX \rfloor`}</Math>
          <Math block>{String.raw`texX = \lfloor wallX \cdot texW \rfloor`}</Math>
        </div>

        <ASCIIDiagram
          caption="wallX is the fractional hit position along the wall."
          content={`
Wall tile (1x1), seen from the front

|<-- wallX --->|
+--------------+----+
|              |    |
|              *    |   * = hit point
|              |    |
+--------------+----+
0             0.7   1

texX chooses which texture column to sample.
`}
        />

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-2">
          <div className="text-xs font-black tracking-widest uppercase text-slate-500">Flipping (common cub3D detail)</div>
          <p className="text-slate-300 leading-relaxed">
            On two of the four sides wallX runs from right to left as you look at the wall, and the picture would be mirrored. Flip it there:
          </p>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 font-mono text-sm text-slate-200">
            if (side == 0 && rayDirX &lt; 0) texX = texW - texX - 1;
            <br />
            if (side == 1 && rayDirY &gt; 0) texX = texW - texX - 1;
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            This holds for a map read as map[y][x], with y growing downward. Lode’s tutorial has the opposite signs, because there x counts the rows.
          </p>
        </div>
      </section>

      <LessonEnding
        mustRemember={[
          'Compute wallX (fractional hit position) to get texX.',
          'texY is chosen per pixel as you move along the slice.',
          'Flipping depends on side + ray direction.',
        ]}
        commonMistakes={[
          'Forgetting wallX = wallX - floor(wallX) (tex jumps).',
          'Using raw distance instead of perpWallDist for wallX.',
          'Not flipping texX → mirrored textures on some walls.',
        ]}
        quiz={[
          'What does wallX represent?',
          'Why do we take only the fractional part of wallX?',
          'When would you flip texX?',
        ]}
      />
    </div>
  );
}
