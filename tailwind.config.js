/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#1A1510',
        charcoal: '#2A2218',
        sand: '#DDD0B8',
        'sand-light': '#E8DDC8',
        cream: '#F2EDE4',
        stone: '#C9B898',
        'egyptian-gold': '#C89A45',
        'royal-gold': '#E0B967',
        'antique-gold': '#9F7738',
        'desert-sand': '#D8C5A5',
        'papyrus-beige': '#EEE4D3',
        'metallic-silver': '#B9BAB8',
        'dark-silver': '#747572',
        'warm-ivory': '#F5EFE5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
        arabic: ['Tajawal', 'Alexandria', 'sans-serif'],
        'arabic-kufi': ['Tajawal', '"IBM Plex Sans Arabic"', '"Noto Kufi Arabic"', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'slide-in-start': 'slideInStart 0.4s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'gold-line': 'goldLine 1.2s ease-out forwards',
        'spotlight': 'spotlight 4s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'slide-up': 'slideUp 0.3s ease-out forwards',
        'pulse-ring': 'pulseRing 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInStart: {
          '0%': { opacity: '0', transform: 'translateX(-100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        goldLine: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        spotlight: {
          '0%': { opacity: '0.3', transform: 'translateX(-20px) scale(1)' },
          '100%': { opacity: '0.6', transform: 'translateX(20px) scale(1.1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(200,154,69,0.5)' },
          '70%': { boxShadow: '0 0 0 16px rgba(200,154,69,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(200,154,69,0)' },
        },
      },
    },
  },
  plugins: [],
};
