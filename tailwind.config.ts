import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard Variable', 'Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          lime:      '#D4FF00',
          limeHover: '#C2EB00',
          pink:      '#D81B60',
          pinkLight: '#FCE4EC',
          dark:      '#0F172A',
          darker:    '#020617',
        },
      },
      borderRadius: {
        '4xl': '32px',
        '3xl': '24px',
      },
      boxShadow: {
        soft:      '0 4px 24px rgba(0,0,0,0.04)',
        panel:     '0 10px 40px -10px rgba(0,0,0,0.08)',
        'glow-lime': '0 0 20px rgba(212,255,0,0.25)',
        'glow-pink': '0 0 20px rgba(216,27,96,0.25)',
      },
      keyframes: {
        scan: {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
        ping2: {
          '0%':   { transform: 'scale(1)', opacity: '0.15' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'scan-line': 'scan 2s linear infinite',
        'ping2':     'ping2 1s ease-out infinite',
      },
    },
  },
  plugins: [],
}

export default config
