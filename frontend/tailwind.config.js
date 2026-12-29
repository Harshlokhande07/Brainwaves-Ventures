/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#0B1F3A' },
        gold: { 500: '#D4A017', 400: '#D4A017' },
        white: '#FFFFFF',
        light: '#F4F7FB',
        surface: '#F4F7FB',
        body: '#1E293B',
        muted: '#475569',
        technologies: '#2563eb',
        education: '#4f46e5',
        innovation: '#C2410C',
        impact: '#15803D',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        panel: '28px',
        btn: '10px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11, 31, 58, 0.08)',
        'soft-hover': '0 16px 40px rgba(11, 31, 58, 0.14)',
      },
      letterSpacing: {
        eyebrow: '0.08em',
      },
    },
  },
  plugins: [],
}
