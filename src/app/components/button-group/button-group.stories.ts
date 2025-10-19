import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonGroupComponent } from './button-group';
import { ButtonComponent } from '../button/button';

const meta: Meta<ButtonGroupComponent> = {
  title: 'Cashly/ButtonGroup',
  component: ButtonGroupComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly ButtonGroup Component

A container component that groups multiple buttons together with shared styling.

## Usage

\`\`\`html
<cashly-button-group>
  <cashly-button>Left</cashly-button>
  <cashly-button>Center</cashly-button>
  <cashly-button>Right</cashly-button>
</cashly-button-group>

<cashly-button-group orientation="vertical">
  <cashly-button>Top</cashly-button>
  <cashly-button>Middle</cashly-button>
  <cashly-button>Bottom</cashly-button>
</cashly-button-group>
\`\`\`

## Features

- **Orientation**: Horizontal or vertical button layout
- **Size Variants**: Small, medium, and large sizes
- **Visual Variants**: Default, outline, and ghost styles
- **Attached Mode**: Buttons attached or with spacing
- **Full Width**: Option to stretch across container
- **Disabled State**: Disable entire button group
- **Accessibility**: Proper ARIA role and labels
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`orientation\`: Layout direction - 'horizontal', 'vertical' (default: 'horizontal')
- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')
- \`variant\`: Visual variant - 'default', 'outline', 'ghost' (default: 'default')
- \`fullWidth\`: Stretch to full width (default: false)
- \`attached\`: Attach buttons without spacing (default: true)
- \`disabled\`: Disable entire group (default: false)
- \`ariaLabel\`: Accessibility label for the group
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Layout direction of buttons',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the button group',
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'ghost'],
      description: 'Visual style variant',
    },
  },
};

export default meta;
type Story = StoryObj<ButtonGroupComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group>
        <cashly-button variant="ghost">Left</cashly-button>
        <cashly-button variant="ghost">Center</cashly-button>
        <cashly-button variant="ghost">Right</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default horizontal button group.',
      },
    },
  },
};

export const Vertical: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group orientation="vertical">
        <cashly-button variant="ghost">Top</cashly-button>
        <cashly-button variant="ghost">Middle</cashly-button>
        <cashly-button variant="ghost">Bottom</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Vertical orientation button group.',
      },
    },
  },
};

export const Small: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group size="sm">
        <cashly-button variant="ghost" size="sm">Small</cashly-button>
        <cashly-button variant="ghost" size="sm">Buttons</cashly-button>
        <cashly-button variant="ghost" size="sm">Group</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Small size button group.',
      },
    },
  },
};

export const Large: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group size="lg">
        <cashly-button variant="ghost" size="lg">Large</cashly-button>
        <cashly-button variant="ghost" size="lg">Buttons</cashly-button>
        <cashly-button variant="ghost" size="lg">Group</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Large size button group.',
      },
    },
  },
};

export const FullWidth: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <div class="w-[500px]">
        <cashly-button-group [fullWidth]="true">
          <cashly-button variant="ghost" class="flex-1">Left</cashly-button>
          <cashly-button variant="ghost" class="flex-1">Center</cashly-button>
          <cashly-button variant="ghost" class="flex-1">Right</cashly-button>
        </cashly-button-group>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Full width button group stretches across container.',
      },
    },
  },
};

export const Detached: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group [attached]="false">
        <cashly-button>One</cashly-button>
        <cashly-button>Two</cashly-button>
        <cashly-button>Three</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Detached mode adds spacing between buttons.',
      },
    },
  },
};

export const Disabled: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group [disabled]="true">
        <cashly-button variant="ghost">Left</cashly-button>
        <cashly-button variant="ghost">Center</cashly-button>
        <cashly-button variant="ghost">Right</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Disabled button group prevents all interactions.',
      },
    },
  },
};

export const WithIcons: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group>
        <cashly-button variant="ghost">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M11 19l-7-7 7-7m8 14l-7-7 7-7"></path>
          </svg>
        </cashly-button>
        <cashly-button variant="ghost">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path>
          </svg>
        </cashly-button>
        <cashly-button variant="ghost">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M13 5l7 7-7 7M5 5l7 7-7 7"></path>
          </svg>
        </cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Button group with icon-only buttons.',
      },
    },
  },
};

export const TextAlignment: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group ariaLabel="Text alignment">
        <cashly-button variant="ghost">Left</cashly-button>
        <cashly-button variant="ghost">Center</cashly-button>
        <cashly-button variant="ghost">Right</cashly-button>
        <cashly-button variant="ghost">Justify</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Text alignment toolbar example.',
      },
    },
  },
};

export const Pagination: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group ariaLabel="Pagination">
        <cashly-button variant="ghost">Previous</cashly-button>
        <cashly-button variant="ghost">1</cashly-button>
        <cashly-button variant="ghost">2</cashly-button>
        <cashly-button variant="ghost">3</cashly-button>
        <cashly-button variant="ghost">Next</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Pagination controls using button group.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <div class="flex flex-col gap-6 items-start">
        <div>
          <p class="text-xs text-ds-text-secondary mb-2">Small</p>
          <cashly-button-group size="sm">
            <cashly-button variant="ghost" size="sm">Left</cashly-button>
            <cashly-button variant="ghost" size="sm">Center</cashly-button>
            <cashly-button variant="ghost" size="sm">Right</cashly-button>
          </cashly-button-group>
        </div>
        <div>
          <p class="text-xs text-ds-text-secondary mb-2">Medium</p>
          <cashly-button-group size="md">
            <cashly-button variant="ghost" size="md">Left</cashly-button>
            <cashly-button variant="ghost" size="md">Center</cashly-button>
            <cashly-button variant="ghost" size="md">Right</cashly-button>
          </cashly-button-group>
        </div>
        <div>
          <p class="text-xs text-ds-text-secondary mb-2">Large</p>
          <cashly-button-group size="lg">
            <cashly-button variant="ghost" size="lg">Left</cashly-button>
            <cashly-button variant="ghost" size="lg">Center</cashly-button>
            <cashly-button variant="ghost" size="lg">Right</cashly-button>
          </cashly-button-group>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all size variants.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <cashly-button-group>
        <cashly-button variant="ghost">Bold</cashly-button>
        <cashly-button variant="ghost">Italic</cashly-button>
        <cashly-button variant="ghost">Underline</cashly-button>
      </cashly-button-group>
    `,
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'ButtonGroup component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
