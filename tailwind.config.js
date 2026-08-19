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
        spotify: {
          green: '#1ed760',
          'green-hover': '#1fdf64',
          'green-dark': '#169c46',
          'green-glow': 'rgba(30, 215, 96, 0.15)',
          dark: '#121212',
          black: '#000000',
          card: '#181818',
          'card-hover': '#242424',
          'card-elevated': '#282828',
          subtle: '#2a2a2a',
          border: '#282828',
          'border-light': '#333333',
          text: '#ffffff',
          'text-muted': '#b3b3b3',
          'text-subtle': '#727272',
        },
        background: {
          light: '#f8fafc',
          dark: '#000000',
        },
        surface: {
          light: '#ffffff',
          dark: '#121212',
        },
        surfaceSubtle: {
          light: '#f1f5f9',
          dark: '#181818',
        },
        borderSubtle: {
          light: '#e2e8f0',
          dark: '#282828',
        },
        brand: {
          50: '#eefcf3',
          100: '#d7f8e3',
          400: '#4ae384',
          500: '#1ed760',
          600: '#1db954',
          700: '#169c46',
        },
        accent: {
          green: '#1ed760',
          emerald: '#10b981',
          cyan: '#22d3ee',
          amber: '#f59e0b',
          rose: '#f43f5e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Circular', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scanline': 'scanline 6s linear infinite',
        'glow': 'glow 2.5s ease-in-out infinite alternate',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        },
        glow: {
          '0%': { opacity: '0.4' },
          '100%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
