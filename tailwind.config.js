/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          brown: '#6B4F4F',
          brownDark: '#4E3A3A',
          brownLight: '#A07C7C'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
}
