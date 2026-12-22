export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#F9F9F9',
          surface: '#222222',
          'surface-hover': '#343434',
          border: '#000000',
          primary: '#000000',
          muted: '#555555',
          accent: '#00B7EB',
          'accent-hover': '#008FB8',
          'accent-text': '#000000',
        },
        bg: '#F9F9F9',
        surface: '#222222',
        'surface-hover': '#343434',
        accent: '#00B7EB',
        'accent-hover': '#008FB8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        theme: '0px',
      },
    },
  },
  plugins: [],
};