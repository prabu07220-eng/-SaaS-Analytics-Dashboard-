/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0D0D0F',
          panel: '#161618',
          raised: '#1E1E21',
          line: '#2A2A2E',
        },
        ink: {
          DEFAULT: '#EDEDEF',
          dim: '#9A9AA1',
          faint: '#5E5E66',
        },
        accent: {
          DEFAULT: '#FF7A33',
          soft: '#FFA268',
          dim: '#B85420',
        },
        up: '#3FCB7C',
        down: '#F05252',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        'fade-in': 'fadeIn 0.15s ease-out',
        'slide-down': 'slideDown 0.18s ease-out',
      },
    },
  },
  plugins: [],
}
