/** @type {import('tailwindcss').Config} */
export default {
  // Scan index.html and all JS/JSX files in src for Tailwind classes
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Sahulat brand color palette
      colors: {
        'sahulat-green': '#1E7A3E',
        'fresh-green': '#2E9B4F',
        'sahulat-blue': '#1D5FA8',
        ink: '#0F2A4A',
        mint: '#F3F8F4',
        white: '#FFFFFF',
        body: '#2B3644',
      },
      // Use Inter for English and Noto Nastaliq Urdu for Urdu script
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
