/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D97757',
          50: '#FDF5F2',
          100: '#FAEAE4',
          200: '#F5D5C9',
          300: '#EFB59D',
          400: '#E48E6B',
          500: '#D97757',
          600: '#C85D3D',
          700: '#A64A30',
          800: '#883D28',
          900: '#6F3524',
        },
        secondary: {
          DEFAULT: '#8B7355',
          50: '#F8F6F4',
          100: '#F0EBE6',
          200: '#E3D8CE',
          300: '#D1BFAD',
          400: '#BDA288',
          500: '#8B7355',
          600: '#6E5B44',
          700: '#5A4937',
          800: '#4B3D2F',
          900: '#3F3428',
        },
        accent: {
          DEFAULT: '#E8B4A8',
          light: '#F5D9D2',
          dark: '#D88E7F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}