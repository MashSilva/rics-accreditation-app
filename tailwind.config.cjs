module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
      },
    },
    extend: {
      colors: {
        primary: '#0b63a6',
        'primary-600': '#07548a',
        accent: '#f59e0b',
        accent2: '#06b6d4',
        muted: '#6b7280',
        brand: {
          DEFAULT: '#0b63a6',
          600: '#07548a',
        },
      },
      boxShadow: {
        sm: '0 6px 18px rgba(15,23,42,0.04)',
      },
      borderRadius: {
        lg: '0.75rem',
      },
    },
  },
  plugins: [],
};
