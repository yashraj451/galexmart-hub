module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0E1525',
          soft: '#161F35',
        },
        paper: '#F7F8FB',
        mist: '#EDEFF6',
        line: '#E3E6F0',
        steel: {
          DEFAULT: '#5B6478',
          dark: '#41506E',
        },
        brand: {
          DEFAULT: '#FF3E8D',
          deep: '#C4226A',
          soft: '#FFE4F1',
        },
        navy: '#14213D',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1180px',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(14,21,37,0.04), 0 12px 32px -16px rgba(14,21,37,0.18)',
        'card-hover': '0 1px 2px rgba(14,21,37,0.04), 0 24px 48px -20px rgba(255,62,141,0.28)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(10px) translateX(-8px)' },
        },
        dash: {
          to: { strokeDashoffset: 0 },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
