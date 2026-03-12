/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // PCIP Nature-Inspired Palette
        forest: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        },
        earth: {
          50:  '#fdf8f0',
          100: '#faecd8',
          200: '#f5d7a8',
          300: '#efbb6d',
          400: '#e99938',
          500: '#c97c1f',
          600: '#a8621a',
          700: '#8a4e1a',
          800: '#6e3d1c',
          900: '#5a341a',
          950: '#311a09',
        },
        sky: {
          50:  '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        sand: {
          50:  '#fdfcf9',
          100: '#faf7f0',
          200: '#f5edda',
          300: '#eddfc0',
          400: '#e0c990',
          500: '#d4b05e',
          600: '#c49540',
          700: '#a47832',
          800: '#85612c',
          900: '#6c5028',
        },
        drought: {
          none:        '#22c55e',
          watch:       '#fbbf24',
          warning:     '#f97316',
          emergency:   '#ef4444',
          exceptional: '#7c3aed',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      backgroundImage: {
        'savanna-gradient': 'linear-gradient(135deg, #166534 0%, #15803d 30%, #854d0e 70%, #92400e 100%)',
        'drought-gradient': 'linear-gradient(135deg, #ef4444 0%, #f97316 50%, #fbbf24 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
