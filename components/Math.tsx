import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  children: string;
  block?: boolean;
}

export default function Math({ children, block }: MathProps) {
  const html = useMemo(() => {
    return katex.renderToString(children, {
      throwOnError: false,
      displayMode: Boolean(block),
      strict: 'ignore',
    });
  }, [children, block]);

  // KaTeX brings its own elements with its own class names. Repeating them here would add their margins twice.
  const Around = block ? 'div' : 'span';
  return <Around dangerouslySetInnerHTML={{ __html: html }} />;
}
