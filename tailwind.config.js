/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'Noto_Sans_SC': ['"Noto Sans SC"', 'sans-serif'],
      },
      colors: {
        peach: {
          200: '#FFD6D6',
          300: '#FFB8B8',
          400: '#FF9999',
          500: '#FF7B7B',
        },
        periwinkle: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
        },
        lavender: {
          50: '#FAF7FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
        }
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.05)',
        'medium': '0 4px 12px -2px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'scale-down': 'scaleDown 0.15s ease-out',
      },
      keyframes: {
        scaleDown: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(0.95)' },
        }
      }
    },
  },
  plugins: [],
}
