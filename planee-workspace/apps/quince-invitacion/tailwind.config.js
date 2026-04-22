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
        invitation: {
          night: '#0A1A2F',
          nightSoft: '#1E3A5F',
          silver: '#C0C0C0',
          white: '#FFFFFF',
          mist: '#F5F7FA',
          stroke: '#E5E5E5',
          success: '#D9E8FF',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Cinzel"', 'serif'],
        body: ['"Montserrat"', '"Poppins"', 'sans-serif'],
      },
      keyframes: {
        fadeSlideIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        swipeHint: {
          '0%, 100%': { opacity: '0.6', transform: 'translateY(0)' },
          '50%': { opacity: '1', transform: 'translateY(-3px)' },
        },
        chevronBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        wave: {
          '0%, 100%': { height: '4px' },
          '50%': { height: '12px' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-slide-in': 'fadeSlideIn 680ms ease-out both',
        'swipe-hint': 'swipeHint 2.1s ease-in-out infinite',
        'chevron-bounce': 'chevronBounce 1.2s ease-in-out infinite',
        wave: 'wave 1s ease-in-out infinite',
        shimmer: 'shimmer 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
