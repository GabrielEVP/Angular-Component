import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
  webpackFinal: async config => {
    // Ensure config.module exists
    config.module = config.module || {};
    config.module.rules = config.module.rules || [];

    // Remove existing CSS rules that might conflict
    config.module.rules = config.module.rules.filter((rule: unknown) => {
      if (rule && typeof rule === 'object' && rule !== null && 'test' in rule) {
        const testRegex = rule.test as RegExp;
        const testStr = testRegex.toString();
        // Keep all rules except those that handle CSS files
        return !testStr.includes('\\.css');
      }
      return true;
    });

    // Add our Tailwind CSS v4 compatible rule
    config.module.rules.push({
      test: /\.css$/,
      use: [
        {
          loader: 'style-loader',
          options: {
            injectType: 'singletonStyleTag',
          },
        },
        {
          loader: 'css-loader',
          options: {
            importLoaders: 1,
            sourceMap: false,
          },
        },
        {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              config: false,
              plugins: [
                // Directly import and configure Tailwind v4
                ['@tailwindcss/postcss', {}],
              ],
            },
          },
        },
      ],
    });

    return config;
  },
};
export default config;
