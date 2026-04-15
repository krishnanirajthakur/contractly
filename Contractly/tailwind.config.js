/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        govtech: {
          slate: {
            900: '#0f172a',
          },
          emerald: {
            500: '#10b981',
          },
        },
      },
    },
  },

  plugins: [],
}
