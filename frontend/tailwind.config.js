/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { inter: ['Inter', 'sans-serif'] },
      colors: {
        bgTop: '#07102E',
        bgBottom: '#0E1629',
        cardGlass: 'rgba(255,255,255,0.025)',
        cardGlassBorder: 'rgba(255,255,255,0.06)',
        accent: '#C474FF',
        accent2: '#45D1C1',
        textPrimary: '#E6EEF6',
        textMuted: '#A1B0C2'
      },
      borderRadius: { '2xl': '1rem' }
    }
  },
  plugins: []
}
