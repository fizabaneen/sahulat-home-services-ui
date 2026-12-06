/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'sahulat-green': '#1E7A3E',
        'fresh-green': '#2E9B4F',
        'sahulat-blue': '#1D5FA8',
        ink: '#0F2A4A',
        mint: '#F3F8F4',
        white: '#FFFFFF',
        body: '#2B3644',
        page: 'var(--page-bg)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
