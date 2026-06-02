/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sovereign brand palette pulled from the designs
        ink: '#05060f',          // near-black page base
        navy: {
          900: '#070a1e',
          800: '#0b1030',
          700: '#11173f',
          600: '#171f55',
          500: '#1f2a6e',
        },
        brand: {
          orange: '#F2641E',
          'orange-light': '#FF7A33',
          blue: '#2C45D6',
          'blue-light': '#3A55F0',
        },
        muted: '#9aa3b5',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(120% 90% at 50% -10%, #2a3aa0 0%, #141a4d 28%, #080b22 60%, #04050f 100%)',
        'navy-fade':
          'linear-gradient(180deg, #0b1030 0%, #080b22 45%, #04050f 100%)',
        'card-glow':
          'linear-gradient(160deg, rgba(44,69,214,0.18) 0%, rgba(11,16,48,0.6) 55%, rgba(5,6,15,0.9) 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
