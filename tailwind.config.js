/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink:    '#1A1A18',
        canvas: '#F9F8F6',
        mist:   '#EFEFEC',
      },
      letterSpacing: {
        widest2: '.18em',
      },
    },
  },
  plugins: [],
}
