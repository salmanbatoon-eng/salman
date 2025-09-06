import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-sand': '#EAE0D5',
        'brand-beige': '#F7F1E5',
        'brand-light-brown': '#C6AC8F',
        'brand-dark-brown': '#5E503F',
        'brand-gold': '#D4AF37',
        'brand-ivory': '#FFFFF0',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'spotlight-gradient':
          'radial-gradient(circle at 50% 0, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0) 70.71%)',
      },
    },
  },
  plugins: [],
}
export default config
