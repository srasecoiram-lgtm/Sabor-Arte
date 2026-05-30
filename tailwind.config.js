/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#E8C87A',
          DEFAULT: '#C9943A',
          dark: '#8B6520',
        },
        cream: {
          DEFAULT: '#FAF6EF',
          dark: '#F0E8D8',
        },
        charcoal: {
          DEFAULT: '#1C1C1C',
          soft: '#2E2E2E',
        },
        muted: '#6B6355',
        green: { accent: '#3D6B4F' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
