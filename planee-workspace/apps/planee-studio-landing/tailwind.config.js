const { createGlobPatternsForDependencies } = require('@nx/react/tailwind');
const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    join(
      __dirname,
      '{src,pages,components,app}/**/*!(*.stories|*.spec).{ts,tsx,html}'
    ),
    ...createGlobPatternsForDependencies(__dirname),
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          ink: '#0b1021',
          surface: '#111936',
          mist: '#f6f8ff',
          accent: '#d4a017',
          accentSoft: '#f0d78a',
        },
      },
      fontFamily: {
        display: ['"DM Serif Text"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        studioFadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'studio-fade-up': 'studioFadeUp 720ms cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
