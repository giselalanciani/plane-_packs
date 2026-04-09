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
        brand: {
          ink: '#060404',
          surface: '#120905',
          panel: '#1b110b',
          panelSoft: '#24160e',
          gold: '#d4a11e',
          goldSoft: '#f5d97d',
          sand: '#b7a08a',
          mist: '#f8efe2',
          line: '#4a2b10',
        },
      },
      fontFamily: {
        body: ['Lato', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        glow: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
      keyframes: {
        heroReveal: {
          '0%': {
            opacity: '0',
            transform: 'translateY(18px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        floatSlow: {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-8px)',
          },
        },
        glowPulse: {
          '0%, 100%': {
            opacity: '0.5',
          },
          '50%': {
            opacity: '0.9',
          },
        },
      },
      animation: {
        'hero-reveal': 'heroReveal 700ms ease-out both',
        'hero-reveal-delayed': 'heroReveal 900ms ease-out both',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
