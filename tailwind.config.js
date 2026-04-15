/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'asphalt': '#2B2B2B',
        'road-black': '#121212',
        'road-yellow': '#FFC300',
        'stop-red': '#D62828',
        'safety-green': '#2A9D8F',
        'road-grey': '#F5F5F5',
      },
      backgroundImage: {
        'gradient-asphalt': 'linear-gradient(135deg, #2B2B2B 0%, #121212 100%)',
      },
      boxShadow: {
        'road': '0 10px 30px -5px rgba(0, 0, 0, 0.3)',
        'road-hover': '0 20px 40px -10px rgba(0, 0, 0, 0.4)',
      }
    },
  },
  plugins: [],
}
