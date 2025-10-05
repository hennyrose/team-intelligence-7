import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          500: 'var(--color-teal-500)',
        },
        cream: {
          50: 'var(--color-cream-50)',
          100: 'var(--color-cream-100)',
        },
        slate: {
          900: 'var(--color-slate-900)',
          500: 'var(--color-slate-500)',
        },
        charcoal: {
          700: 'var(--color-charcoal-700)',
          800: 'var(--color-charcoal-800)',
        },
        brown: {
          600: 'var(--color-brown-600)',
        },
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 12px rgba(0,0,0,0.08)',
        lg: '0 10px 24px rgba(0,0,0,0.12)'
      },
      borderRadius: {
        md: '10px',
        lg: '12px',
      },
      transitionDuration: {
        fast: '150ms',
        standard: '250ms',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.2, 0.0, 0, 1)'
      },
      fontFamily: {
        grotesk: ['"FK Grotesk Neue"', 'Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        15: '3.75rem',
        70: '17.5rem',
      },
    },
  },
  plugins: [],
} satisfies Config
