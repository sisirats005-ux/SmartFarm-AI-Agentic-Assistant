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
        obsidian: {
          DEFAULT: '#020509',
          surface: '#080e14',
          card: '#101720',
          hover: '#182230',
        },
        agri: {
          green: {
            light: '#34d399',
            DEFAULT: '#10b981',
            dark: '#059669',
            glow: 'rgba(16, 185, 129, 0.15)',
          },
          blue: {
            DEFAULT: '#3b82f6',
            glow: 'rgba(59, 130, 246, 0.15)',
          },
          gold: {
            DEFAULT: '#f59e0b',
            glow: 'rgba(245, 158, 11, 0.15)',
          }
        }
      },
      fontFamily: {
        primary: ['Plus Jakarta Sans', 'sans-serif'],
        secondary: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glass-hover': '0 8px 32px 0 rgba(16, 185, 129, 0.2)',
      },
      backdropBlur: {
        glass: '16px',
      }
    },
  },
  plugins: [],
}
