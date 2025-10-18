/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{html,ts}',
    './dist/**/*.{js,ts,html}',
    './.storybook/**/*.{js,ts,tsx}',
    './src/app/**/*.{html,ts,tsx,js,jsx}',
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // Dark Mode Palette (PRIMARY/DEFAULT)
        'ds-bg-primary': 'var(--ds-bg-primary)',
        'ds-bg-secondary': 'var(--ds-bg-secondary)',
        'ds-bg-tertiary': 'var(--ds-bg-tertiary)',
        'ds-bg-elevated': 'var(--ds-bg-elevated)',
        'ds-border': 'var(--ds-border)',
        'ds-text-primary': 'var(--ds-text-primary)',
        'ds-text-secondary': 'var(--ds-text-secondary)',
        'ds-text-tertiary': 'var(--ds-text-tertiary)',

        // Semantic Colors (work in both modes)
        'ds-success': 'var(--ds-success)',
        'ds-error': 'var(--ds-error)',
        'ds-warning': 'var(--ds-warning)',
        'ds-info': 'var(--ds-info)',

        // Interactive States
        'ds-hover': 'var(--ds-hover)',
        'ds-active': 'var(--ds-active)',
        'ds-focus': 'var(--ds-focus)',
      },
      backgroundColor: {
        'ds-primary': 'var(--ds-bg-primary)',
        'ds-secondary': 'var(--ds-bg-secondary)',
        'ds-tertiary': 'var(--ds-bg-tertiary)',
        'ds-elevated': 'var(--ds-bg-elevated)',
      },
      borderColor: {
        'ds-default': 'var(--ds-border)',
        'ds-hover': 'var(--ds-border-hover)',
      },
      textColor: {
        'ds-primary': 'var(--ds-text-primary)',
        'ds-secondary': 'var(--ds-text-secondary)',
        'ds-tertiary': 'var(--ds-text-tertiary)',
      },
    },
  },
  plugins: [],
};
