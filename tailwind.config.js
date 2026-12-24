/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F3ED',
        ink: '#172C35',
        sage: {
          light: '#E8EEE3',
          DEFAULT: '#A6B99A',
          dark: '#7F9470',
        },
        sand: {
          light: '#F3E7D6',
          DEFAULT: '#D6A979',
          dark: '#B98953',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,44,53,0.04), 0 8px 24px -8px rgba(23,44,53,0.10)',
        'card-hover': '0 2px 4px rgba(23,44,53,0.06), 0 16px 40px -12px rgba(23,44,53,0.18)',
      },
    },
  },
  plugins: [],
};
