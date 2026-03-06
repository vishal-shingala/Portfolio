/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // enable class-based dark mode
  theme: {
    extend: {
      colors: {
        spacePurple: 'hsl(260, 80%, 60%)',
        spaceCyan: 'hsl(190, 80%, 60%)',
        spaceBlue: 'hsl(210, 80%, 55%)',
      },
      backgroundImage: {
        nebula: "url('/images/nebula.jpg')",
      },
    },
  },
  plugins: [],
};
