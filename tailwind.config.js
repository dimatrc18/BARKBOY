/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f6f5f3',     // Stumptown light background
        sand: '#e9e9eb',      // Stumptown secondary background
        mustard: '#d4422e',   // Stumptown burnt orange
        charcoal: '#1f1815',  // Stumptown text dark
        'deep-slate': '#2c2725', // Stumptown dark accent
      },
      fontFamily: {
        sans: ['"GT Flexa"', 'system-ui', 'sans-serif'],
        serif: ['"GT Flexa"', 'system-ui', 'sans-serif'],
      },
      scale: {
        '102': '1.02',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
