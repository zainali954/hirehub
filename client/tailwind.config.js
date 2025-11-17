/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        neutral: {
          // Light Mode
          50: '#fafaf9',    // Off-white
          100: '#f5f5f4',   // Very light
          200: '#e7e5e4',   // Light
          300: '#d6d3d1',   // Light-medium
          400: '#a8a29e',   // Medium
          500: '#78716f',   // Medium-dark
          600: '#57534e',   // Dark
          700: '#44403c',   // Darker
          800: '#292524',   // Very dark
          900: '#1c1917',   // Near black
          950: '#0f0d0c',   // Black
        }
      }
    }
  },
  plugins: []
}



