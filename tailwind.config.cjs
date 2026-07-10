/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pbl: {
          green: {
            light: '#E2ECE9',
            medium: '#52B788',
            main: '#2D6A4F',
            dark: '#1B4332',
            hover: '#1B4332',
          },
          sand: {
            bg: '#F5F0E9',
            light: '#EAE3DB',
            main: '#BFB09C',
            dark: '#B0A18E',
            border: '#B8A790',
          },
          success: {
            main: '#10B981',
            bg: '#ECFDF5',
          },
          warning: {
            main: '#F59E0B',
            bg: '#FFFBEB',
          },
          danger: {
            main: '#EF4444',
            bg: '#FEF2F2',
          },
          info: {
            main: '#3B82F6',
            bg: '#EFF6FF',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
