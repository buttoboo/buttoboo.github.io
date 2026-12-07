/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
          colors: {
            pink: {
              50: '#fff5f7',
              100: '#ffeaf0',
              200: '#ffdce5',
              300: '#ffc5d3',
              400: '#ffc5d3',
              500: '#ffc5d3',
              600: '#eaaabd',
              700: '#d98fa4',
              800: '#c77690',
              900: '#ad6079',
            },
          },
        },
    },
    plugins: [],
  }