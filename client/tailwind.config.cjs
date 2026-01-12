/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif']
      },
     colors: {
'custom-blue': '#7C3AED',     // deep violet (primary)
'fade-blue': '#C4B5FD',       // soft lavender (faded accent)
'custom-gray': '#9CA3AF',     // medium gray (neutral text)
'regular-fade': '#F5F3FF',    // pale violet background fade
'custom-white': '#FAFAFA'     // near-white, softer on eyes
}

    },
  },
  plugins: [
    require('flowbite/plugin'),
    require('tailwindcss-scrollbar'),
    require('tailwind-scrollbar-hide'),
  ],
}
