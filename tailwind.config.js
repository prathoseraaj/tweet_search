/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#1D9BF0',
        dark: {
          bg: '#15202B',
          card: '#1E2732',
          border: '#2F3336',
          text: '#E7E9EA',
          textSecondary: '#71767B',
        },
        light: {
          bg: '#FFFFFF',
          card: '#F7F9F9',
          border: '#E1E8ED',
          text: '#0F1419',
          textSecondary: '#536471',
        }
      },
    },
  },
  plugins: [],
}
