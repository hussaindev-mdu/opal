/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand tokens, see DESIGN.md
        royal: {
          50: '#EEF2FB',
          100: '#D9E2F6',
          200: '#B3C4EC',
          400: '#4D6FC4',
          600: '#1B3FA6',
          700: '#12307F',
          800: '#0B2A7A',
          900: '#071C52',
        },
        opal: {
          red: '#E3141B',
          'red-dark': '#B80F15',
          yellow: '#FFD400',
          gold: '#C9A227',
          ink: '#0E1726',
          mist: '#F4F6FA',
          line: '#E2E7F0',
          muted: '#5B6779',
        },
      },
      fontFamily: {
        display: ['Sora', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      boxShadow: {
        lift: '0 18px 40px -18px rgba(11,42,122,0.35)',
        card: '0 1px 2px rgba(14,23,38,0.06), 0 8px 24px -12px rgba(14,23,38,0.12)',
      },
    },
  },
  plugins: [],
}
