import { site } from './src/config/site.js';

/** Brand colours and fonts come from src/config/site.js. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: { xs: '420px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: {
        ...site.colors,
        // Tints derived from the five brand colours. Every text pairing used passes WCAG AA.
        paper: '#F7F8F3', // cards on fog
        rule: '#CBCFC0', // hairlines on fog and paper
        muted: '#565A4F', // secondary text on fog and paper (not on straw)
        'loam-2': '#2A2822', // raised surfaces on loam
        'rule-dark': '#3E3B33', // hairlines on loam
        haze: '#B9BCB0', // secondary text on loam and fern
        'fern-deep': '#1A372C', // fern hover
        sprout: '#9FD3A8', // fern-family text on loam and fern
        ember: '#B5400F', // orange-family text on fog and paper
        'orange-deep': '#D9480F', // orange hover
        alert: '#B3261E', // errors on light
        'alert-soft': '#FF9B85', // errors on dark
      },
      fontFamily: {
        display: [`"${site.fonts.display}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: [`"${site.fonts.body}"`, 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '82rem', prose: '40rem' },
      letterSpacing: { label: '0.14em' },
      fontSize: {
        poster: ['clamp(2.75rem, 7.2vw, 7rem)', { lineHeight: '0.92', letterSpacing: '-0.04em' }],
        headline: ['clamp(2.25rem, 4.8vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        title: ['clamp(1.85rem, 3.2vw, 3rem)', { lineHeight: '1.04', letterSpacing: '-0.03em' }],
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'none' } },
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        wipe: { '0%': { transform: 'translateX(-101%)' }, '45%,55%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(101%)' } },
        ribbon: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.2,0.8,0.2,1) both',
        fade: 'fade 0.25s ease-out both',
        wipe: 'wipe 0.9s cubic-bezier(0.7,0,0.3,1) both',
        ribbon: 'ribbon 45s linear infinite',
      },
    },
  },
  plugins: [],
};
