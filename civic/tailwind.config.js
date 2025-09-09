/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
            "./*.{html,js,php}",
            "./**/*.{html,js,php}"
          ],
  theme: {
    extend: {
      animation: {
        'three-slides': 'three-slides 30s ease-in-out infinite',
        'four-slides': 'four-slides 40s ease-in-out infinite',
        'five-slides': 'five-slides 25s ease-in-out infinite',
        'strip-animation': 'strip-animation 20s linear infinite',
        'slow-zoom': 'slow-zoom 5s linear infinite',
        'slide-slow': 'slide 30s linear infinite'
      },
      colors: {
        'brand': '#0ea5e9', // light-green
        'brand-primary': '#1b4332', // green
        'brand-secondary': '#263238', // grayish
        'brand-accent': '#d8f3dc', //super-light-green
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'script': ['Script', 'sans-serif']
      }
    },
  },
  plugins: [],
}
