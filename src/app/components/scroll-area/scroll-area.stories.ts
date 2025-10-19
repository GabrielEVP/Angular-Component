import type { Meta, StoryObj } from '@storybook/angular';
import { ScrollAreaComponent } from './scroll-area';

const meta: Meta<ScrollAreaComponent> = {
  title: 'Cashly/ScrollArea',
  component: ScrollAreaComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Scroll Area Component

A custom scrollbar component with styled scrollbars.

## Usage

\`\`\`html
<cashly-scroll-area height="300px">
  <div>Long content...</div>
</cashly-scroll-area>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ScrollAreaComponent>;

export const Default: Story = {
  args: {
    orientation: 'vertical',
    height: '300px',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-scroll-area [orientation]="orientation" [height]="height">
        <div class="p-4 space-y-4">
          @for (item of [1,2,3,4,5,6,7,8,9,10]; track item) {
            <div class="p-4 bg-ds-bg-elevated rounded-lg">
              <h3 class="font-semibold text-ds-text-primary mb-2">Item {{ item }}</h3>
              <p class="text-sm text-ds-text-secondary">
                This is some content for item {{ item }}. Scroll to see more items.
              </p>
            </div>
          }
        </div>
      </cashly-scroll-area>
    `,
  }),
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    width: '400px',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-scroll-area [orientation]="orientation" [width]="width">
        <div class="flex gap-4 p-4">
          @for (item of [1,2,3,4,5,6,7,8]; track item) {
            <div class="flex-shrink-0 w-48 p-4 bg-ds-bg-elevated rounded-lg">
              <h3 class="font-semibold text-ds-text-primary mb-2">Card {{ item }}</h3>
              <p class="text-sm text-ds-text-secondary">
                Horizontal scroll content
              </p>
            </div>
          }
        </div>
      </cashly-scroll-area>
    `,
  }),
};

export const BothDirections: Story = {
  args: {
    orientation: 'both',
    height: '300px',
    width: '400px',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-scroll-area
        [orientation]="orientation"
        [height]="height"
        [width]="width"
      >
        <div class="p-4">
          <div class="w-[800px]">
            @for (row of [1,2,3,4,5,6,7,8]; track row) {
              <div class="flex gap-4 mb-4">
                @for (col of [1,2,3,4]; track col) {
                  <div class="flex-shrink-0 w-48 p-4 bg-ds-bg-elevated rounded-lg">
                    <h3 class="font-semibold text-ds-text-primary mb-2">
                      Cell {{ row }},{{ col }}
                    </h3>
                    <p class="text-sm text-ds-text-secondary">
                      Scroll in both directions
                    </p>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </cashly-scroll-area>
    `,
  }),
};

export const LongContent: Story = {
  args: {
    orientation: 'vertical',
    height: '400px',
  },
  render: args => ({
    props: args,
    template: `
      <div class="max-w-2xl">
        <cashly-scroll-area [orientation]="orientation" [height]="height">
          <div class="p-6 space-y-4">
            <h2 class="text-2xl font-bold text-ds-text-primary">Long Article</h2>
            @for (para of [1,2,3,4,5,6,7,8,9,10]; track para) {
              <p class="text-ds-text-secondary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
                quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur.
              </p>
            }
          </div>
        </cashly-scroll-area>
      </div>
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
          <cashly-scroll-area [orientation]="orientation" [height]="height">
            <div class="p-4 space-y-4">
              @for (item of [1,2,3,4,5,6,7,8,9,10]; track item) {
                <div class="p-4 bg-ds-bg-elevated rounded-lg">
                  <h3 class="font-semibold text-ds-text-primary mb-2">Item {{ item }}</h3>
                  <p class="text-sm text-ds-text-secondary">
                    Dark mode scroll area content
                  </p>
                </div>
              }
            </div>
          </cashly-scroll-area>
        </div>
      </div>
    `,
  }),
};
