/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        physics: {
          field: '#3b82f6',
          current: '#10b981',
          force: '#ef4444',
          bg: '#0f172a',
          card: '#1e293b',
        },
      },
    },
  },
  plugins: [],
};
