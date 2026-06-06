/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E11D48',      // Premium Rose Red accent
          'red-dark': '#BE123C', // Deep red for hover
          'red-light': '#FFF1F2', // Light red for backgrounds / badges
          dark: '#0F172A',       // slate-900 for main titles
          text: '#334155',       // slate-700 for descriptions
          light: '#F8FAFC',      // slate-50 for sections
          border: '#E2E8F0',     // slate-200 for subtle borders
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        'premium': '0 4px 30px rgba(0, 0, 0, 0.03)',
        'premium-hover': '0 20px 40px rgba(0, 0, 0, 0.08)',
        'glass': '0 8px 32px 0 rgba(15, 23, 42, 0.04)',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
