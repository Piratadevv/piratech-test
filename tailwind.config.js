/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          DEFAULT: '#050810',
          950: '#050810',
          900: '#080c18',
          800: '#0d1220',
        },
        carbon: {
          DEFAULT: '#111418',
          dark: '#0d1014',
          light: '#181d24',
        },
        lime: {
          pira: '#b8f400',
          dim: '#8ab800',
        },
        cyan: {
          pira: '#4df0c0',
          dim: '#2bb890',
        },
        zinc: {
          pira: '#7a8494',
        },
        amber: {
          pira: '#f59e0b',
        },
        teal: {
          glow: 'rgba(77,240,192,0.08)',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', '"Cascadia Code"', 'Consolas', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'ticker': 'ticker 30s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'float-in': 'floatIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        'scan-line': 'scanLine 3s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'typewriter': 'typewriter 4s steps(40) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'count-up': 'countUp 0.3s ease-out forwards',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        floatIn: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scanLine: {
          '0%, 100%': { opacity: '0.02' },
          '50%': { opacity: '0.05' },
        },
        pulseDot: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%': { transform: 'scale(1.5)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'lime-glow': '0 0 20px 0px rgba(184,244,0,0.25)',
        'cyan-glow': '0 0 20px 0px rgba(77,240,192,0.2)',
      },
      letterSpacing: {
        'ultra': '0.12em',
        'wide-xl': '0.08em',
      },
    },
  },
  plugins: [],
};
