import type { Meta, StoryObj } from '@storybook/angular';
import { HoverCardComponent } from './hover-card';

const meta: Meta<HoverCardComponent> = {
  title: 'Cashly/HoverCard',
  component: HoverCardComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Hover Card Component

A hover-triggered card component for rich content previews.

## Usage

\`\`\`html
<cashly-hover-card>
  <span trigger>Hover me</span>
  <div content>Rich content</div>
</cashly-hover-card>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<HoverCardComponent>;

export const Default: Story = {
  args: {
    openDelay: 200,
    closeDelay: 300,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-hover-card [openDelay]="openDelay" [closeDelay]="closeDelay">
        <span trigger class="text-ds-primary underline cursor-pointer">@username</span>
        <div content>
          <div class="flex items-center gap-3 mb-2">
            <div class="w-12 h-12 rounded-full bg-ds-primary flex items-center justify-center text-white font-bold">
              UN
            </div>
            <div>
              <div class="font-semibold text-ds-text-primary">Username</div>
              <div class="text-sm text-ds-text-secondary">@username</div>
            </div>
          </div>
          <p class="text-sm text-ds-text-secondary">Software developer passionate about creating beautiful user interfaces.</p>
        </div>
      </cashly-hover-card>
    `,
  }),
};

export const WithImage: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <cashly-hover-card [openDelay]="openDelay" [closeDelay]="closeDelay">
        <span trigger class="text-ds-primary underline cursor-pointer">Product Name</span>
        <div content>
          <div class="w-full h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-md mb-3"></div>
          <h3 class="font-semibold text-ds-text-primary mb-1">Product Name</h3>
          <p class="text-sm text-ds-text-secondary mb-2">Premium quality product with excellent features.</p>
          <div class="flex items-center justify-between">
            <span class="text-lg font-bold text-ds-primary">$99.99</span>
            <span class="text-xs text-ds-text-tertiary">In Stock</span>
          </div>
        </div>
      </cashly-hover-card>
    `,
  }),
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary">
          <cashly-hover-card [openDelay]="openDelay" [closeDelay]="closeDelay">
            <span trigger class="text-ds-primary underline cursor-pointer">@username</span>
            <div content>
              <div class="flex items-center gap-3 mb-2">
                <div class="w-12 h-12 rounded-full bg-ds-primary flex items-center justify-center text-white font-bold">
                  UN
                </div>
                <div>
                  <div class="font-semibold text-ds-text-primary">Username</div>
                  <div class="text-sm text-ds-text-secondary">@username</div>
                </div>
              </div>
              <p class="text-sm text-ds-text-secondary">Software developer passionate about creating beautiful user interfaces.</p>
            </div>
          </cashly-hover-card>
        </div>
      </div>
    `,
  }),
};
