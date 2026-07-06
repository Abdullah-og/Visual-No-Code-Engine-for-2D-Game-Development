/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        // Hero section ki horizontal movement ke liye
        'scrolling-game': 'scrolling 15s linear infinite', 
        // Showcase section ki vertical movement ke liye
        'scrolling-vertical': 'scrolling-v 20s linear infinite', 
        // Slow spin for modal gradient circle
        'spin-slow': 'spin-slow 12s linear infinite',
        'waveform': 'waveform 1s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        // Horizontal keyframes (Left to Right)
        scrolling: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        // Vertical keyframes (Bottom to Top)
        'scrolling-v': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        // Slow spin keyframes
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        waveform: {
          '0%, 100%': { height: '20%' },
          '50%': { height: '100%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%) skewX(-15deg)' },
          '100%': { transform: 'translateX(200%) skewX(-15deg)' }
        }
      },
    },
  },
  plugins: [],
}