import type { Preview } from '@storybook/angular';

// Import Tailwind styles - critical for Tailwind v4
import '../src/styles.css';
import './tailwind-fallback.css';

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

      // Apply theme to document root and body for proper cascading
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(theme);

        // Also apply to body to ensure styles cascade properly
        document.body.classList.remove('light', 'dark');
        document.body.classList.add(theme);

        // Force Tailwind to regenerate styles by updating a CSS variable
        document.documentElement.style.setProperty('--storybook-theme', theme);
      }

      return story();
    },
  ],
};

export default preview;
