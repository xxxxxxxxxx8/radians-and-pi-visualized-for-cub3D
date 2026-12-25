import defaults from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './{components,pages,site}/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', ...defaults.fontFamily.sans],
        // No ligatures: a beginner should see != and -> the way they are typed.
        mono: [['"JetBrains Mono Variable"', ...defaults.fontFamily.mono], { fontFeatureSettings: '"calt" 0, "liga" 0' }],
      },
      // The usual slate 500 to 700 are too dark for small text on these cards.
      textColor: { slate: { 500: '#8291a7', 600: '#8291a7', 700: '#64748b' } },
    },
  },
};
