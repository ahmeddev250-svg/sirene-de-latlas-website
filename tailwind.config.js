/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Oswald', 'Cairo', 'sans-serif'],
        sans: ['DM Sans', 'Cairo', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif'],
      },
      colors: {
        'brand-bg': 'var(--bg-main)',
        'brand-text': 'var(--text-main)',
        'brand-red': 'var(--brand-red)',
        'brand-red-hover': 'var(--brand-red-hover)',
        'brand-burgundy': 'var(--brand-burgundy)',
        'brand-burgundy-dark': 'var(--brand-burgundy-dark)',
        'brand-yellow': 'var(--brand-yellow)',
        'brand-dark': 'var(--bg-dark)',
        'brand-muted': 'var(--text-secondary)',
        'brand-subtle': 'var(--bg-subtle)',
        'brand-border': 'var(--border-pale)',
      },
    },
  },
  plugins: [],
};
