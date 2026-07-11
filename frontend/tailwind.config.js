/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"SF Pro Display"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Inter',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        surface: '#FFFFFF',
        'surface-secondary': '#F8F9FA',
        ink: '#111111',
        'ink-secondary': '#666666',
        border: '#E5E7EB',
        accent: '#2563EB',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(17, 17, 17, 0.04), 0 1px 1px rgba(17, 17, 17, 0.03)',
        card: '0 1px 3px rgba(17, 17, 17, 0.06)',
      },
      borderRadius: {
        xl: '12px',
        lg: '10px',
      },
      transitionDuration: {
        150: '150ms',
        200: '200ms',
      },
    },
  },
  plugins: [],
};
