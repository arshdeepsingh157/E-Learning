/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#ecfeff',
          100: '#cffafe',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          900: '#134e4a',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 14px 38px rgba(15, 39, 49, 0.12)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 15% 10%, rgba(20, 184, 166, 0.25), transparent 40%), radial-gradient(circle at 85% 5%, rgba(249, 115, 22, 0.2), transparent 30%)',
      },
    },
  },
  plugins: [],
}
