/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.tsx",
    "./App.tsx",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ucm-maroon': '#9d2235',
        'ucm-maroon-hover': '#801c2b',
      },
    },
  },
  plugins: [],
}
