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
          50: '#f0f4fe',
          100: '#dde6fd',
          200: '#c2d4fb',
          300: '#98baf9',
          400: '#6896f4',
          500: '#3b6eec',
          600: '#2551e0',
          700: '#1d3ec7',
          800: '#1d34a1',
          900: '#1c2f7f',
          950: '#111d4e',
        },
        trust: {
          true: '#10b981',
          'true-bg': '#ecfdf5',
          'true-border': '#a7f3d0',
          partial: '#f59e0b',
          'partial-bg': '#fffbeb',
          'partial-border': '#fde68a',
          false: '#ef4444',
          'false-bg': '#fef2f2',
          'false-border': '#fecaca',
          unverified: '#64748b',
          'unverified-bg': '#f8fafc',
          'unverified-border': '#e2e8f0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace']
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -2px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -4px rgba(0, 0, 0, 0.04)',
        'elevated': '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
