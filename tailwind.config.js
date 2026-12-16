/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        steel: {
          100: '#f3f4f6',
          200: '#e5e7eb',
          600: '#3b82f6',
          900: '#1f2937',
        },
      },
    },
  },
  plugins: [],
}
