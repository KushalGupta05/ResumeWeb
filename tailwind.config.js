/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f5f1eb',
        text: '#1a1a2e',
        textSec: '#6b6580',
        accent: '#2563eb',
        accentTeal: '#0891b2',
        glass: 'rgba(255, 255, 255, 0.55)',
        glassBorder: 'rgba(255, 255, 255, 0.7)',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 40px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
