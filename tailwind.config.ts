import { type Config } from 'tailwindcss'
import { fontFamily } from 'tailwindcss/defaultTheme'

export default {
  content: ['./src/**/*.tsx'],
  theme: {
    colors: {
      core: {
        purple: {
          dark: 'rgb(var(--core-purple-dark) / <alpha-value> )',
        },
      },
      background: {
        primary: {
          default: 'rgb(var(--bg-primary-default) / <alpha-value> )',
        },
        secondary: {
          default: 'rgb(var(--bg-secondary-default) / <alpha-value> )',
        },
      },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      fontSize: {
        xxs: '0.63rem',
        xs: ['0.75rem', '1.125rem'],
        sm: ['0.875rem', '1.25rem'],
        base: ['1rem', '1.25rem'],
        lg: ['1.125rem', '1.75rem'],
        xl: ['1.25rem', '1.875rem'],
      },
      text: {
        'truncate-2-lines': {
          display: '-webkit-box',
          '-webkit-box-orient': 'vertical',
          '-webkit-line-clamp': '2',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
      },
    },
    borderWidth: {
      DEFAULT: '1px',
      '0': '0',
      '2': '2px',
      '3': '3px',
      '4': '4px',
      '5': '4px',
      '6': '6px',
      '7': '7px',
      '8': '8px',
    },
  },
  plugins: [require('@tailwindcss/forms')],
} satisfies Config
