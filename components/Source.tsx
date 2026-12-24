import React from 'react';

export default function Source({ href }: { href: string }) {
  return (
    <p className="text-slate-400">
      This lesson follows{' '}
      <a href={href} className="text-emerald-400 underline underline-offset-4">Lode Vandevenne’s raycasting tutorial</a>.
      Read the original too.
    </p>
  );
}
