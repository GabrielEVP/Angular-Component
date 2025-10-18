/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,ts}',
    './dist/**/*.{js,ts,html}',
    './.storybook/**/*.{js,ts,tsx}',
    './src/app/**/*.{html,ts,tsx,js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ds-bg': {
          primary: 'var(--ds-bg-primary)',
          secondary: 'var(--ds-bg-secondary)',
          tertiary: 'var(--ds-bg-tertiary)',
          elevated: 'var(--ds-bg-elevated)',
        },
        'ds-border': {
          DEFAULT: 'var(--ds-border)',
          hover: 'var(--ds-border-hover)',
        },
        'ds-text': {
          primary: 'var(--ds-text-primary)',
          secondary: 'var(--ds-text-secondary)',
          tertiary: 'var(--ds-text-tertiary)',
        },
        'ds-primary': {
          DEFAULT: 'var(--ds-primary)',
          text: 'var(--ds-primary-text)',
        },
        'ds-success': 'var(--ds-success)',
        'ds-error': 'var(--ds-error)',
        'ds-warning': 'var(--ds-warning)',
        'ds-info': 'var(--ds-info)',
        'ds-hover': 'var(--ds-hover)',
        'ds-active': 'var(--ds-active)',
        'ds-focus': 'var(--ds-focus)',
        'ds-accent': 'var(--ds-accent)',
        'ds-tertiary': 'var(--ds-tertiary)',
      },
      boxShadow: {
        ds: 'var(--ds-shadow)',
        'ds-md': 'var(--ds-shadow-md)',
        'ds-lg': 'var(--ds-shadow-lg)',
      },
    },
  },
  plugins: [],
};
