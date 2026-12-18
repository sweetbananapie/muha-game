/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'my-purple': '#967adc',
        'my-green': '#78c36e'
      }
    },
  },
  plugins: [],
  darkMode: 'media'
};

