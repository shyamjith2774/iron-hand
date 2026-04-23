/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['"Barlow"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'sans-serif'],
      },
      colors: {
        red: {
          DEFAULT: '#E8220A',
          dark: '#C41A08',
          glow: 'rgba(232,34,10,0.18)',
        },
        dark: {
          DEFAULT: '#0D0D0D',
          mid: '#141414',
          card: '#1A1A1A',
          steel: '#222222',
        },
        silver: '#A0A0A0',
        yellow: '#F5C400',
      },
      animation: {
        ticker: 'ticker 25s linear infinite',
        slowzoom: 'slowzoom 14s ease-in-out infinite alternate',
        fadein: 'fadein 0.7s ease forwards',
        slideup: 'slideup 0.7s ease forwards',
        rotatebadge: 'rotatebadge 14s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slowzoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.07)' },
        },
        fadein: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideup: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        rotatebadge: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
