/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gx: {
          bg: '#0c0a09',
          bg2: '#141110',
          panel: '#1a1613',
          panel2: '#221b17',
          red: '#ff5a1f', // flame orange-red (primary)
          'red-deep': '#e03314', // deep ember
          gold: '#ffc247',
          'gold-light': '#ffd877',
          cream: '#f7f1e8',
          muted: '#9a9185',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        script: ['Pacifico', 'cursive'],
        chunk: ['Fraunces', 'Georgia', 'serif'],
        elegant: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spin3d: { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        bob: {
          '0%,100%': { translate: '0 0', rotate: '0deg' },
          '50%': { translate: '0 -12px', rotate: '8deg' },
        },
        glow: { '0%,100%': { opacity: '0.45' }, '50%': { opacity: '1' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '60%,100%': { transform: 'translateX(360%) skewX(-18deg)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s ease both',
        'spin-slow': 'spin3d 22s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        'fade-in': 'fade-in 0.6s ease both',
        bob: 'bob 6s ease-in-out infinite',
        glow: 'glow 4s ease-in-out infinite',
        marquee: 'marquee 24s linear infinite',
        shine: 'shine 4.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
