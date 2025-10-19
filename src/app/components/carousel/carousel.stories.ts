import type { Meta, StoryObj } from '@storybook/angular';
import { CarouselComponent } from './carousel';

const meta: Meta<CarouselComponent> = {
  title: 'Cashly/Carousel',
  component: CarouselComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Carousel Component

An image and content carousel with autoplay support.

## Usage

\`\`\`html
<cashly-carousel [items]="slides" [autoplay]="true">
  <img src="image.jpg" alt="Slide" class="w-full" />
</cashly-carousel>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<CarouselComponent>;

export const Default: Story = {
  args: {
    items: ['Slide 1', 'Slide 2', 'Slide 3'],
    autoplay: false,
    loop: true,
    showDots: true,
    showArrows: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="max-w-2xl mx-auto">
        <cashly-carousel
          [items]="items"
          [autoplay]="autoplay"
          [loop]="loop"
          [showDots]="showDots"
          [showArrows]="showArrows"
        >
          <div class="bg-gradient-to-r from-blue-500 to-purple-500 h-64 flex items-center justify-center text-white text-4xl font-bold">
            Slide {{ currentIndex + 1 }}
          </div>
        </cashly-carousel>
      </div>
    `,
  }),
};

export const WithAutoplay: Story = {
  args: {
    ...Default.args,
    autoplay: true,
    interval: 2000,
  },
  render: Default.render,
};

export const WithoutControls: Story = {
  args: {
    ...Default.args,
    showDots: false,
    showArrows: false,
  },
  render: Default.render,
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary">
          <div class="max-w-2xl mx-auto">
            <cashly-carousel
              [items]="items"
              [autoplay]="autoplay"
              [loop]="loop"
            >
              <div class="bg-ds-bg-elevated h-64 flex items-center justify-center text-ds-text-primary text-4xl font-bold">
                Slide {{ currentIndex + 1 }}
              </div>
            </cashly-carousel>
          </div>
        </div>
      </div>
    `,
  }),
};
