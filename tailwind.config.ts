import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'
import typography from '@tailwindcss/typography'
import animate from 'tailwindcss-animate'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    // Add any MDX / docs paths if you have them
  ],
  theme: {
    extend: {
      colors: {
        neutral: {
          900: '#111111',
          800: '#1a1a1a',
          700: '#262626',
          600: '#333333',
          500: '#4d4d4d',
          400: '#666666',
          300: '#8c8c8c',
          200: '#b3b3b3',
          100: '#d9d9d9',
        },
        brand: {
          // Inspired by Creative Commons style guide
          red: '#ed592f',
          gold: '#efbe00',
          green: '#04a635',
          blue: '#3C5C99',
          turquoise: '#05b5da',
        },
        accent: {
          primary: '#05b5da',   // turquoise-ish
          secondary: '#04a635', // green accent
          highlight: '#efbe00', // gold highlight
        },
      },
      fontFamily: {
        sans: ['Source Sans Pro', ...defaultTheme.fontFamily.sans],
        mono: ['JetBrains Mono', ...defaultTheme.fontFamily.mono],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at top, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at center, var(--tw-gradient-stops))',
      },
      // Explicitly typed to avoid implicit-any error
      typography: ({ theme }: { theme: (path: string) => string }) => ({
        DEFAULT: {
          css: {
            color: theme('colors.neutral.200'),
            a: {
              color: theme('colors.accent.primary'),
              '&:hover': {
                color: theme('colors.accent.highlight'),
              },
            },
            h1: { color: theme('colors.neutral.50') },
            h2: { color: theme('colors.neutral.100') },
            h3: { color: theme('colors.neutral.200') },
            blockquote: {
              borderLeftColor: theme('colors.accent.primary'),
              color: theme('colors.neutral.300'),
            },
            code: {
              color: theme('colors.accent.primary'),
              backgroundColor: theme('colors.neutral.800'),
              padding: '0.2em 0.4em',
              borderRadius: theme('borderRadius.md'),
            },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            pre: {
              backgroundColor: theme('colors.neutral.800'),
              color: theme('colors.neutral.100'),
            },
            hr: {
              borderColor: theme('colors.neutral.700'),
            },
          },
        },
        dark: {
          css: {
            color: theme('colors.neutral.200'),
            a: {
              color: theme('colors.accent.primary'),
              '&:hover': {
                color: theme('colors.accent.highlight'),
              },
            },
            h1: { color: theme('colors.neutral.50') },
            h2: { color: theme('colors.neutral.100') },
            blockquote: {
              borderLeftColor: theme('colors.accent.primary'),
              color: theme('colors.neutral.300'),
            },
          },
        },
      }),
    },
  },
  plugins: [typography, animate],
}

export default config
