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
            light: '#FDF6E9',      // cream
            medium: '#C66B3D',     // desertSaddle
            main: '#8B5A2B',       // weatheredSaddle
            dark: '#2C1810',       // espresso
            hover: '#1A0D07',      // darker espresso
          },
          sand: {
            bg: '#FAF7F5',         // beige bg
            light: '#FAF3E5',
            main: '#EEDDCC',
            dark: '#8B5A2B',
            border: '#EEDDCC',
          },
          success: {
            main: '#8B5A2B',       // weatheredSaddle
            bg: '#FDF6E9',
          },
          warning: {
            main: '#C66B3D',       // desertSaddle
            bg: '#FAF3E5',
          },
          danger: {
            main: '#E76F51',       // clay
            bg: '#FAF7F5',
          },
          info: {
            main: '#C66B3D',
            bg: '#FDF6E9',
          }
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
