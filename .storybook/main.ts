import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
  core: {
    builder: '@storybook/builder-webpack5',
  },
  webpackFinal: async (config) => {
    // Add PostCSS loader for Tailwind CSS
    config.module = config.module || {};
    config.module.rules = config.module.rules || [];

    // Find the css rule and add postcss-loader
    const cssRule = config.module.rules.find(
      (rule) => rule && typeof rule === 'object' && rule.test && rule.test.toString().includes('css')
    );

    if (cssRule && typeof cssRule === 'object' && Array.isArray(cssRule.use)) {
      cssRule.use = cssRule.use.map((loader) => {
        if (typeof loader === 'object' && loader.loader && loader.loader.includes('css-loader')) {
          return {
            ...loader,
            options: {
              ...loader.options,
              importLoaders: 1,
            },
          };
        }
        return loader;
      });

      // Add postcss-loader after css-loader
      const cssLoaderIndex = cssRule.use.findIndex(
        (loader) => typeof loader === 'object' && loader.loader && loader.loader.includes('css-loader')
      );

      if (cssLoaderIndex !== -1) {
        cssRule.use.splice(cssLoaderIndex + 1, 0, {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              plugins: [
                require('tailwindcss'),
                require('autoprefixer'),
              ],
            },
          },
        });
      }
    }

    return config;
  },
};
export default config;
