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
        planee: {
          base: '#f5f2f7',
          card: '#f2ebf5',
          cardStrong: '#ece2f1',
          ink: '#121217',
          text: '#2f3442',
          muted: '#5b6478',
          line: '#d9cbe3',
          violet: '#8f29ff',
          magenta: '#ec008c',
          peach: '#ff6a00',
          gold: '#f2bf00',
          soft: '#e3d8ea',
          white: '#ffffff',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 18px 48px rgba(143, 41, 255, 0.2)',
        card: '0 14px 36px rgba(18, 18, 23, 0.1)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(120deg, rgba(143, 41, 255, 0.12), rgba(236, 0, 140, 0.12), rgba(255, 255, 255, 0.7))',
        'cta-gradient':
          'linear-gradient(95deg, rgba(143, 41, 255, 1), rgba(236, 0, 140, 1))',
        'warm-gradient':
          'linear-gradient(95deg, rgba(242, 191, 0, 1), rgba(255, 106, 0, 1), rgba(236, 0, 140, 1))',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
