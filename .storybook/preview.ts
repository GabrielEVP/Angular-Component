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
      disable: false,
    },
    layout: 'padded',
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
      defaultValue: 'dark',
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
      }

      return story();
    },
  ],
};

export default preview;
