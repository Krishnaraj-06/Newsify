/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'newsify-black': '#0A0A0A',
        'newsify-purple': '#6B21A8',
        'newsify-violet': '#7C3AED',
        'newsify-dark': '#1A1A1A',
        'newsify-border': '#2A2A2A',
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
