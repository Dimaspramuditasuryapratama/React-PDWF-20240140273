/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6c63ff',
        'primary-dark': '#5248d4',
        secondary: '#f64f59',
        accent: '#43e97b',
        dark: '#0d0d1a',
        'dark-2': '#13132b',
        'dark-3': '#1a1a3e',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 8s ease-in-out infinite 2s',
        'morph': 'morph 8s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease both',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        morph: {
          '0%, 100%': { borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%' },
          '50%': { borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { borderColor: '#6c63ff' },
          '50%': { borderColor: 'transparent' },
        },
      },
    },
  },
  plugins: [],
}
