/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'movie-orange': '#fb923c',
        'movie-yellow': '#fbbf24',
      },
      backgroundImage: {
        'movie-gradient': 'linear-gradient(135deg, #fb923c 0%, #f59e0b 100%)',
      },
    },
  },
  plugins: [],
}
