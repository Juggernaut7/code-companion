/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        juggernaut: {
          dark: '#0A0A0A',
          medium: '#1A1A1A',
          light: '#2A2A2A',
          'accent-1': '#00F0FF',
          'accent-2': '#FF00A0',
          'text-light': '#E0E0E0',
          'text-muted': '#A0A0A0',
        },
      },
    },
  },
  plugins: [],
}