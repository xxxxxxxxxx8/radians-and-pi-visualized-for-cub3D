// Renders every page and reads it the way a visitor does.
import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
after(() => vite.close());
const { PAGES } = await vite.ssrLoadModule('/site/siteMap.tsx');

// The text outside of formulas. A formula becomes one ∑, and ‹ › mark code and bold words, so that a missing space next to them shows.
const marked = /^(code|strong)$/;
function visibleText(html) {
  let text = '', depth = 0, formula = 0;
  for (const [, close, name, rest, words] of html.matchAll(/<(\/?)([a-z0-9]+)([^>]*)>|([^<]+)/gi)) {
    if (words) text += formula ? '' : words;
    else if (!formula && !/^(a|code|em|kbd|span|strong)$/.test(name)) text += '\n';
    if (words) continue;
    if (close) {
      if (depth === formula) formula = 0;
      else if (marked.test(name) && !formula) text += '›';
      depth--;
    } else if (!rest.endsWith('/')) {
      depth++;
      if (!formula && /class="katex/.test(rest)) { formula = depth; text += '∑'; }
      else if (marked.test(name) && !formula) text += '‹';
    }
  }
  return text;
}

for (const { id, Component } of PAGES) {
  test(id, () => {
    const html = renderToStaticMarkup(createElement(Component)), text = visibleText(html);
    assert.ok(!/katex-error|#cc0000/.test(html), 'a formula uses a command that KaTeX does not know');
    assert.deepEqual(text.match(/\$[^$\s][^$]*\$|\\[A-Za-z]+/g) ?? [], [], 'LaTeX outside of a formula');
    assert.deepEqual(text.match(/[\w,;:.](∑|‹\S)\S{0,12}|\S{0,12}[∑›]\w+/g) ?? [], [], 'no space next to a formula, code or bold words');
  });
}
