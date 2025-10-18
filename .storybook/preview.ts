import type { Preview } from '@storybook/angular';
import { setCompactMode } from '@storybook/addon-docs';

// Import global styles
import '../src/styles.css';

setCompactMode(true);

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
      const theme = context.globals.theme || 'dark';

      // Apply theme to document root
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(theme);
      }

      return story();
    },
  ],
};

export default preview;