/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base:    '#FAF8F4',
        panel:   '#F2EDE4',
        green:   '#16663E',
        forest:  '#0d3d25',
        gold:    '#E5AE65',
        'gold-muted': '#F5EDD8',
        charcoal: '#1C1C1C',
        mid:     '#6B6B6B',
        line:    '#E2DDD6',
        // legacy aliases kept for data/seed
        primary: '#16663E',
        'soft-green': '#F2EDE4',
        'light-bg': '#FAF8F4',
        'dark-text': '#1C1C1C',
        'mid-text': '#6B6B6B',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'system-ui', 'sans-serif'],
        arabic:  ['"Noto Nastaliq Urdu"', 'serif'],
        amiri:   ['Amiri', 'serif'],
        // legacy aliases
        playfair: ['"Cormorant Garamond"', 'serif'],
        nunito:  ['"DM Sans"', 'sans-serif'],
        nastaliq: ['"Noto Nastaliq Urdu"', 'serif'],
      },
      maxWidth: {
        content: '1200px',
      },
      spacing: {
        '18': '72px',
        '22': '88px',
        '30': '120px',
      },
      boxShadow: {
        card: '0 2px 24px rgba(0,0,0,0.05)',
        hover: '0 8px 40px rgba(0,0,0,0.10)',
        nav: '0 2px 16px rgba(0,0,0,0.06)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
      borderRadius: {
        card: '2px',
      },
      letterSpacing: {
        label: '0.15em',
        nav: '0.08em',
      },
    },
  },
  plugins: [],
}
