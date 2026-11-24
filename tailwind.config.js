/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        avant: ['"ITC Avant Garde Gothic"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}