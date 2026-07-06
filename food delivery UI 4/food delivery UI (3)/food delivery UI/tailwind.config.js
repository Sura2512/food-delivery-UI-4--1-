export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FC8019',
          'orange-light': '#FF9F43',
          'orange-dark': '#FF6B00',
          green: '#16A34A',
        },
        dark: {
          bg: '#0F172A',
          navbar: '#111827',
          card: '#1E293B',
          border: '#334155',
          text: '#F8FAFC',
          'muted-text': '#CBD5E1',
          footer: '#020617',
        },
        light: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          text: '#1E293B',
          'muted-text': '#64748B',
        },
        seller: {
          bg: '#090909',
          panel: '#121212',
          accent: '#ff6d3a',
          accentSoft: '#ff9b6a',
          text: '#f8f8f8',
          border: '#2b2b2b',
        },
      },
      boxShadow: {
        glow: '0 20px 50px rgba(255, 109, 58, 0.18)',
        soft: '0 10px 30px rgba(0, 0, 0, 0.3)',
        premium: '0 25px 60px rgba(0, 0, 0, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
