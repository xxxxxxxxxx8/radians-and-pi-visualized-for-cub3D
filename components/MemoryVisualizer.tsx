
import React from 'react';

const MemoryVisualizer: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
           <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4">Logical 2D View</h4>
           <div className="grid grid-cols-4 gap-1">
             {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="aspect-square bg-slate-950 border border-slate-800 flex items-center justify-center text-[10px] font-mono">
                  {i % 4},{Math.floor(i / 4)}
                </div>
             ))}
           </div>
           <p className="mt-4 text-sm text-slate-500">How we think about pixels: x and y.</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
           <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4">MLX Memory Layout (1D)</h4>
           <div className="flex flex-wrap gap-1">
             {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-8 h-8 bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[10px] font-mono text-emerald-400">
                  {i * 4}
                </div>
             ))}
           </div>
           <p className="mt-4 text-sm text-slate-500 italic">The same 16 pixels in memory, row after row. Each one takes 4 bytes, and the number is its first byte.</p>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl font-mono">
        <h4 className="text-slate-400 text-xs mb-4">// THE PIXEL WRITE FORMULA</h4>
        <div className="text-blue-400 text-lg">
          char *dst = img.addr + (y * img.line_len + x * (img.bpp / 8));
        </div>
        <div className="text-emerald-500 text-lg">
          *(unsigned int*)dst = color;
        </div>
        
        <div className="mt-8 grid md:grid-cols-3 gap-6 text-xs leading-relaxed">
          <div className="space-y-2">
            <strong className="text-white block">line_len</strong>
            <p className="text-slate-500">The number of bytes from one row to the next, here 16. It can be larger than width * (bpp / 8), because rows may be padded.</p>
          </div>
          <div className="space-y-2">
            <strong className="text-white block">bpp</strong>
            <p className="text-slate-500">Bits per pixel, usually 32: 8 each for transparency, red, green and blue.</p>
          </div>
          <div className="space-y-2">
            <strong className="text-white block">endian</strong>
            <p className="text-slate-500">The order of the bytes. 0 is little endian, where blue comes first in memory. It matters when you write the bytes of a color one by one.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryVisualizer;
