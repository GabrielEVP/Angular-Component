import type { Meta, StoryObj } from '@storybook/angular';
import { IconComponent } from './icon';

const meta: Meta<IconComponent> = {
  title: 'Cashly/Icon',
  component: IconComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Icon Component

A centralized icon component with 30+ predefined SVG icons.

## Usage

\`\`\`html
<cashly-icon name="check" size="md" color="text-green-500"></cashly-icon>
\`\`\`

## Features

- **30+ Icons**: All common icons in one place
- **5 Sizes**: xs, sm, md, lg, xl
- **Customizable**: Color, aria labels, etc.
- **Accessible**: Proper ARIA attributes
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: { type: 'select' },
      options: [
        'close',
        'trash',
        'edit',
        'check',
        'plus',
        'minus',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'chevron-down',
        'info',
        'success',
        'error',
        'warning',
        'search',
        'user',
        'settings',
        'home',
        'calendar',
        'mail',
        'bell',
        'menu',
        'more',
        'upload',
        'download',
        'eye',
        'eye-off',
        'lock',
        'unlock',
        'star',
        'heart',
        'share',
        'copy',
        'external-link',
      ],
      description: 'Icon name',
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Icon size',
    },
  },
};

export default meta;
type Story = StoryObj<IconComponent>;

export const Default: Story = {
  args: {
    name: 'info',
    size: 'md',
  },
};

export const AllIcons: Story = {
  render: () => ({
    template: `
      <div class="p-8 bg-ds-bg-secondary">
        <h2 class="text-2xl font-bold text-ds-text-primary mb-6">All Available Icons</h2>

        <div class="space-y-8">
          <!-- Actions -->
          <div>
            <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Actions</h3>
            <div class="grid grid-cols-4 md:grid-cols-8 gap-6">
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="close" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">close</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="trash" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">trash</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="edit" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">edit</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="check" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">check</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="plus" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">plus</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="minus" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">minus</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="copy" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">copy</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="share" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">share</span>
              </div>
            </div>
          </div>

          <!-- Navigation -->
          <div>
            <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Navigation</h3>
            <div class="grid grid-cols-4 md:grid-cols-8 gap-6">
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="chevron-left" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">chevron-left</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="chevron-right" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">chevron-right</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="chevron-up" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">chevron-up</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="chevron-down" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">chevron-down</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="menu" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">menu</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="more" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">more</span>
              </div>
            </div>
          </div>

          <!-- Status -->
          <div>
            <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Status</h3>
            <div class="grid grid-cols-4 md:grid-cols-8 gap-6">
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="info" size="lg" class="text-ds-text-secondary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">info</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="success" size="lg" class="text-ds-success"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">success</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="error" size="lg" class="text-ds-error"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">error</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="warning" size="lg" class="text-ds-warning"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">warning</span>
              </div>
            </div>
          </div>

          <!-- Common -->
          <div>
            <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Common</h3>
            <div class="grid grid-cols-4 md:grid-cols-8 gap-6">
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="search" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">search</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="user" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">user</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="settings" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">settings</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="home" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">home</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="calendar" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">calendar</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="mail" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">mail</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="bell" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">bell</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="upload" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">upload</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="download" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">download</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="eye" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">eye</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="eye-off" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">eye-off</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="lock" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">lock</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="unlock" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">unlock</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="star" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">star</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="heart" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">heart</span>
              </div>
              <div class="flex flex-col items-center gap-2">
                <cashly-icon name="external-link" size="lg" class="text-ds-text-primary"></cashly-icon>
                <span class="text-xs text-ds-text-secondary">external-link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex items-end gap-4">
        <div class="text-center">
          <cashly-icon name="star" size="xs" class="text-ds-text-primary"></cashly-icon>
          <p class="text-xs text-ds-text-secondary mt-2">xs</p>
        </div>
        <div class="text-center">
          <cashly-icon name="star" size="sm" class="text-ds-text-primary"></cashly-icon>
          <p class="text-xs text-ds-text-secondary mt-2">sm</p>
        </div>
        <div class="text-center">
          <cashly-icon name="star" size="md" class="text-ds-text-primary"></cashly-icon>
          <p class="text-xs text-ds-text-secondary mt-2">md</p>
        </div>
        <div class="text-center">
          <cashly-icon name="star" size="lg" class="text-ds-text-primary"></cashly-icon>
          <p class="text-xs text-ds-text-secondary mt-2">lg</p>
        </div>
        <div class="text-center">
          <cashly-icon name="star" size="xl" class="text-ds-text-primary"></cashly-icon>
          <p class="text-xs text-ds-text-secondary mt-2">xl</p>
        </div>
      </div>
    `,
  }),
};

export const WithColors: Story = {
  render: () => ({
    template: `
      <div class="flex gap-6">
        <cashly-icon name="success" size="xl" class="text-ds-success"></cashly-icon>
        <cashly-icon name="error" size="xl" class="text-ds-error"></cashly-icon>
        <cashly-icon name="warning" size="xl" class="text-ds-warning"></cashly-icon>
        <cashly-icon name="info" size="xl" class="text-ds-text-secondary"></cashly-icon>
        <cashly-icon name="heart" size="xl" class="text-red-500"></cashly-icon>
        <cashly-icon name="star" size="xl" class="text-yellow-500"></cashly-icon>
      </div>
    `,
  }),
};
