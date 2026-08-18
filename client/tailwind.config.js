/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agri: {
          dark: '#0a1d13',
          forest: '#0f3826',
          emerald: '#10b981',
          light: '#ecfdf5',
          gold: '#f59e0b',
          amber: '#d97706',
          earth: '#92400e',
          clay: '#78350f',
          surface: '#13241b',
          card: '#162d22',
          border: 'rgba(52, 211, 153, 0.2)'
        }
      },
      boxShadow: {
        '3d-sm': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), 0 -2px 0 0 rgba(255, 255, 255, 0.05) inset',
        '3d-md': '0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.2), 0 1px 0 0 rgba(255, 255, 255, 0.1) inset',
        '3d-lg': '0 20px 35px -10px rgba(0, 0, 0, 0.35), 0 1px 0 0 rgba(255, 255, 255, 0.15) inset, 0 0 20px 2px rgba(16, 185, 129, 0.15)',
        '3d-gold': '0 15px 30px -8px rgba(245, 158, 11, 0.3), 0 1px 0 0 rgba(255, 255, 255, 0.2) inset',
        '3d-hover': '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 25px 4px rgba(16, 185, 129, 0.25)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(1deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        }
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
      }
    },
  },
  plugins: [],
}
