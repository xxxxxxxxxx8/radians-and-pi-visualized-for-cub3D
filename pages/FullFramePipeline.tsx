import React from 'react';
import LessonEnding from '../components/LessonEnding';
import ASCIIDiagram from '../components/ASCIIDiagram';
import Math from '../components/Math';

export default function FullFramePipeline() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-4xl">
      <header className="space-y-3">
        <h1 className="text-4xl font-black text-white tracking-tight">Full frame pipeline</h1>
        <p className="text-lg text-slate-400 leading-relaxed">
          A frame is: input → update player → cast rays → draw → present.
          If your pipeline order is wrong, debugging becomes impossible.
        </p>
      </header>

      <section className="space-y-4">
        <ASCIIDiagram
          caption="One frame. MiniLibX calls it again and again: mlx_loop_hook(mlx, render_frame, game)."
          content={`
int render_frame(t_game *game)
{
  update_player(game);   // with the keys that are down

  for (x = 0; x < screenW; x++) {
    build_ray(x);
    dda();
    compute_perpWallDist();
    draw_column(x);
  }

  mlx_put_image_to_window(...);
  return (0);
}
`}
        />

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
          <div className="text-xs font-black tracking-widest uppercase text-slate-500">Time budget intuition</div>
          <p className="text-slate-300 leading-relaxed">
            If you draw <Math>{String.raw`W`}</Math> columns of <Math>{String.raw`H`}</Math> pixels and each ray takes
            about <Math>{String.raw`S`}</Math> DDA steps, a frame costs roughly:
          </p>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
            <Math block>{String.raw`\text{work} \approx W \cdot S + W \cdot H`}</Math>
          </div>
          <p className="text-slate-500 text-sm">S is a handful, H is hundreds. So most of the time goes into writing pixels, not into casting rays.</p>
        </div>
      </section>

      <LessonEnding
        mustRemember={[
          'Frame order matters: input → update → render → present.',
          'You cast and draw one column at a time.',
          'Casting costs columns × DDA steps, drawing costs columns × rows. Drawing is the larger part.',
        ]}
        commonMistakes={[
          'Updating player after rendering (input feels delayed).',
          'Not clearing the image buffer each frame (ghosting).',
          'Calling mlx_put_image_to_window for every column (slow).',
        ]}
        quiz={[
          'Why should mlx_put_image_to_window happen once per frame?',
          'What happens if the map is open and DDA never hits?',
          'What is the typical loop nesting for cub3D rendering?',
        ]}
      />
    </div>
  );
}
