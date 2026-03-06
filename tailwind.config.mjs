/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,svelte,vue}'],
  theme: {
    extend: {
      colors: {
        beige:    '#F5E9D3',
        terracot: '#D58A6A',
        mint:     '#A9C9B3',
        graphite: '#4A4A4A',
        lavender: '#C4B2D1',
        gold:     '#E69C4E',
        azure:    '#246075',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
