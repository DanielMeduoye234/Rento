/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#06080C',
          900: '#0A0D14',
          850: '#0F131D',
          800: '#141A28',
          700: '#1F293D',
          600: '#2F3D5B'
        },
        ivory: {
          50: '#FFFFFF',
          100: '#F2F2F2',
          200: '#D9D9D9',
          300: '#B8B8B8'
        },
        aurora: {
          500: '#FFFFFF',
          600: '#D9D9D9',
          400: '#FFFFFF',
          300: '#B8B8B8'
        },
        solar: {
          500: '#FFFFFF',
          600: '#D9D9D9',
          400: '#FFFFFF'
        },
        copper: {
          400: '#D99A6E',
          500: '#C7763E',
          600: '#A65E30'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'Arial', 'sans-serif'],
        display: ['Archivo', 'Arial', 'sans-serif'],
        mono: ['Manrope', 'Arial', 'sans-serif']
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow-aurora': '0 0 25px rgba(255, 255, 255, 0.25)',
        'glow-solar': '0 0 25px rgba(255, 255, 255, 0.25)'
      }
    },
  },
  plugins: [],
}
