/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        champagne: '#F2E8CF',
        sage: '#6A994E',
        hunter: '#386641',
        brick: '#BC4749',
        'yellow-green': '#A7C957',
        'champagne-dark': '#E8D9B5',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        'dm-sans': ['"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(56, 102, 65, 0.08)',
        'card-lg': '0 8px 40px rgba(56, 102, 65, 0.12)',
        btn: '0 2px 8px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
