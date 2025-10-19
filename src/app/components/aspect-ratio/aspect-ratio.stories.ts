import type { Meta, StoryObj } from '@storybook/angular';
import { AspectRatioComponent } from './aspect-ratio';

const meta: Meta<AspectRatioComponent> = {
  title: 'Cashly/AspectRatio',
  component: AspectRatioComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly AspectRatio Component

A container component that maintains a specific aspect ratio for its content.

## Usage

\`\`\`html
<cashly-aspect-ratio [ratio]="16/9">
  <img src="image.jpg" class="object-cover w-full h-full" />
</cashly-aspect-ratio>

<cashly-aspect-ratio preset="video">
  <iframe src="video-url"></iframe>
</cashly-aspect-ratio>
\`\`\`

## Features

- **Flexible Ratios**: Support for any custom aspect ratio
- **Preset Ratios**: Common presets like video (16:9), square (1:1), etc.
- **Responsive**: Maintains ratio across all screen sizes
- **Content Agnostic**: Works with images, videos, iframes, or any content
- **CSS-based**: Uses padding-bottom technique for reliable ratios
- **Zero Layout Shift**: Prevents content jumping during load

## Inputs

- \`ratio\`: Custom aspect ratio as number (width/height, e.g., 16/9)
- \`preset\`: Predefined ratio - 'video', 'square', 'portrait', 'ultrawide', 'classic'

## Presets

- **video**: 16:9 - Standard widescreen video
- **square**: 1:1 - Perfect square
- **portrait**: 3:4 - Portrait orientation
- **ultrawide**: 21:9 - Cinematic ultrawide
- **classic**: 4:3 - Classic television ratio
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    preset: {
      control: 'select',
      options: ['video', 'square', 'portrait', 'ultrawide', 'classic'],
      description: 'Predefined aspect ratio preset',
    },
  },
};

export default meta;
type Story = StoryObj<AspectRatioComponent>;

export const Default: Story = {
  args: {
    ratio: 16 / 9,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-aspect-ratio [ratio]="ratio">
          <div class="w-full h-full bg-gradient-to-br from-ds-primary to-purple-500 flex items-center justify-center text-white font-semibold">
            16:9 Ratio
          </div>
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default 16:9 aspect ratio.',
      },
    },
  },
};

export const VideoPreset: Story = {
  args: {
    preset: 'video',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[600px]">
        <cashly-aspect-ratio [preset]="preset">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=675&fit=crop" 
            alt="Car"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Video preset (16:9) with image.',
      },
    },
  },
};

export const SquarePreset: Story = {
  args: {
    preset: 'square',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[400px]">
        <cashly-aspect-ratio [preset]="preset">
          <img 
            src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&h=800&fit=crop" 
            alt="Gradient"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Square preset (1:1) perfect for avatars and thumbnails.',
      },
    },
  },
};

export const PortraitPreset: Story = {
  args: {
    preset: 'portrait',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[300px]">
        <cashly-aspect-ratio [preset]="preset">
          <img 
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&h=800&fit=crop" 
            alt="Portrait"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Portrait preset (3:4) for vertical content.',
      },
    },
  },
};

export const UltrawidePreset: Story = {
  args: {
    preset: 'ultrawide',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[700px]">
        <cashly-aspect-ratio [preset]="preset">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=2100&h=900&fit=crop" 
            alt="Mountain"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Ultrawide preset (21:9) for cinematic content.',
      },
    },
  },
};

export const ClassicPreset: Story = {
  args: {
    preset: 'classic',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-aspect-ratio [preset]="preset">
          <div class="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
            4:3 Classic
          </div>
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Classic preset (4:3) traditional screen ratio.',
      },
    },
  },
};

export const CustomRatio: Story = {
  args: {
    ratio: 2.39,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[600px]">
        <cashly-aspect-ratio [ratio]="ratio">
          <div class="w-full h-full bg-gradient-to-r from-pink-500 to-orange-500 flex items-center justify-center text-white font-semibold">
            2.39:1 Cinemascope
          </div>
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Custom aspect ratio (2.39:1) for cinemascope content.',
      },
    },
  },
};

export const AllPresets: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6 w-[600px]">
        <div>
          <p class="text-sm text-ds-text-secondary mb-2">Video (16:9)</p>
          <cashly-aspect-ratio preset="video">
            <div class="w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white">
              16:9
            </div>
          </cashly-aspect-ratio>
        </div>
        <div>
          <p class="text-sm text-ds-text-secondary mb-2">Classic (4:3)</p>
          <cashly-aspect-ratio preset="classic">
            <div class="w-full h-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center text-white">
              4:3
            </div>
          </cashly-aspect-ratio>
        </div>
        <div>
          <p class="text-sm text-ds-text-secondary mb-2">Ultrawide (21:9)</p>
          <cashly-aspect-ratio preset="ultrawide">
            <div class="w-full h-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white">
              21:9
            </div>
          </cashly-aspect-ratio>
        </div>
        <div class="w-[300px]">
          <p class="text-sm text-ds-text-secondary mb-2">Square (1:1)</p>
          <cashly-aspect-ratio preset="square">
            <div class="w-full h-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white">
              1:1
            </div>
          </cashly-aspect-ratio>
        </div>
        <div class="w-[300px]">
          <p class="text-sm text-ds-text-secondary mb-2">Portrait (3:4)</p>
          <cashly-aspect-ratio preset="portrait">
            <div class="w-full h-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-white">
              3:4
            </div>
          </cashly-aspect-ratio>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all preset ratios.',
      },
    },
  },
};

export const WithVideo: Story = {
  args: {
    preset: 'video',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[640px]">
        <cashly-aspect-ratio [preset]="preset">
          <iframe 
            class="w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'AspectRatio with embedded YouTube video.',
      },
    },
  },
};

export const ResponsiveGrid: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-3 gap-4 w-[800px]">
        <cashly-aspect-ratio preset="square">
          <img 
            src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400&h=400&fit=crop" 
            alt="Image 1"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
        <cashly-aspect-ratio preset="square">
          <img 
            src="https://images.unsplash.com/photo-1682687221038-404cb8830901?w=400&h=400&fit=crop" 
            alt="Image 2"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
        <cashly-aspect-ratio preset="square">
          <img 
            src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=400&h=400&fit=crop" 
            alt="Image 3"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
        <cashly-aspect-ratio preset="square">
          <img 
            src="https://images.unsplash.com/photo-1682687220795-796d3f6f7000?w=400&h=400&fit=crop" 
            alt="Image 4"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
        <cashly-aspect-ratio preset="square">
          <img 
            src="https://images.unsplash.com/photo-1682687221080-5cb261c645cb?w=400&h=400&fit=crop" 
            alt="Image 5"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
        <cashly-aspect-ratio preset="square">
          <img 
            src="https://images.unsplash.com/photo-1682687220499-d9c06b872eee?w=400&h=400&fit=crop" 
            alt="Image 6"
            class="object-cover w-full h-full rounded-lg"
          />
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Responsive grid layout using AspectRatio to maintain consistent image sizes.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    preset: 'video',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-aspect-ratio [preset]="preset">
          <div class="w-full h-full bg-gradient-to-br from-ds-primary to-purple-600 flex items-center justify-center text-white font-semibold rounded-lg">
            16:9 Video Ratio
          </div>
        </cashly-aspect-ratio>
      </div>
    `,
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'AspectRatio component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
