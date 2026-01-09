/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'swiss': ['Arial', 'Liberation Sans', 'sans-serif'],
      },
      spacing: {
        '46mm': '174px',
        '105mm': '397px',
        '210mm': '794px',
      },
    },
  },
  plugins: [],
}
