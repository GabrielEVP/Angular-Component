import type { Meta, StoryObj } from '@storybook/angular';
import { ProgressBarComponent } from './progress-bar';

const meta: Meta<ProgressBarComponent> = {
  title: 'Cashly/ProgressBar',
  component: ProgressBarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Progress Bar Component

A minimalist progress bar component with multiple variants and optional label, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-progress-bar
  [value]="75"
  variant="default"
  size="md"
  [showLabel]="true">
</cashly-progress-bar>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Variants**: Default (black), Success (green), Error (red)
- **Label**: Optional percentage display
- **Smooth**: Animated progress transitions
- **Safe**: Automatically clamps values to 0-100%

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: 'Progress value (0-100)',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Progress bar size',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'success', 'error'],
      description: 'Progress bar variant',
    },
    showLabel: {
      control: { type: 'boolean' },
      description: 'Show percentage label',
    },
  },
};

export default meta;
type Story = StoryObj<ProgressBarComponent>;

export const Default: Story = {
  args: {
    value: 75,
    size: 'md',
    variant: 'default',
    showLabel: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default progress bar at 75%.',
      },
    },
  },
};

export const WithLabel: Story = {
  args: {
    value: 60,
    size: 'md',
    variant: 'default',
    showLabel: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Progress bar with percentage label.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    value: 100,
    size: 'md',
    variant: 'success',
    showLabel: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Success variant in green color.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    value: 45,
    size: 'md',
    variant: 'error',
    showLabel: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Error variant in red color.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    value: 50,
    size: 'sm',
    variant: 'default',
    showLabel: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized progress bar.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    value: 80,
    size: 'lg',
    variant: 'default',
    showLabel: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized progress bar.',
      },
    },
  },
};

export const Empty: Story = {
  args: {
    value: 0,
    size: 'md',
    variant: 'default',
    showLabel: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty progress bar at 0%.',
      },
    },
  },
};

export const Complete: Story = {
  args: {
    value: 100,
    size: 'md',
    variant: 'default',
    showLabel: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete progress bar at 100%.',
      },
    },
  },
};
