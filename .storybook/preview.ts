import type { Preview } from '@storybook/angular';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      disable: true, // Disable default backgrounds, use our theme system
    },
    layout: 'padded',
    // Ensure proper viewport for responsive testing
    viewport: {
      viewports: {
        small: { name: 'Small', styles: { width: '375px', height: '667px' } },
        medium: {
          name: 'Medium',
          styles: { width: '768px', height: '1024px' },
        },
        large: { name: 'Large', styles: { width: '1024px', height: '768px' } },
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'dark', // Default to dark mode as per requirements
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'dark', icon: 'moon', title: 'Dark Mode (Default)' },
          { value: 'light', icon: 'sun', title: 'Light Mode' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (story, context) => {
      const theme = context.globals['theme'] || 'dark';

      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(theme);

        document.body.classList.remove('light', 'dark');
        document.body.classList.add(theme);

        const style =
          document.getElementById('storybook-theme-vars') ||
          document.createElement('style');
        style.id = 'storybook-theme-vars';
        style.innerHTML = `
          :root, .dark {
            --ds-bg-primary: #000000;
            --ds-bg-secondary: #0e0e0e;
            --ds-bg-tertiary: #1d1d1d;
            --ds-bg-elevated: #2b2b2b;
            --ds-border: #393939;
            --ds-text-primary: #ffffff;
            --ds-text-secondary: #e0e0e0;
          }
          .light {
            --ds-bg-primary: #ffffff;
            --ds-bg-secondary: #fafbfc;
            --ds-bg-tertiary: #f5f7fa;
            --ds-bg-elevated: #ffffff;
            --ds-border: #e1e4e8;
            --ds-text-primary: #24292e;
            --ds-text-secondary: #586069;
          }
          body { background-color: var(--ds-bg-primary); color: var(--ds-text-primary); }
        `;
        document.head.appendChild(style);
      }

      return story();
    },
  ],
};

export default preview;
