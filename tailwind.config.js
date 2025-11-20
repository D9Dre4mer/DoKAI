/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2fcf5',
          100: '#e1f8e8',
          200: '#c3eed4',
          300: '#94deb6',
          400: '#5bc492',
          500: '#34a873',
          600: '#228b22', // Forest Green
          700: '#1e6b49',
          800: '#1b553c',
          900: '#174633',
          950: '#0b271d',
        },
      },
    },
  },
  plugins: [],
}
