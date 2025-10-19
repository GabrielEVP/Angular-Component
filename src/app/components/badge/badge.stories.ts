import type { Meta, StoryObj } from '@storybook/angular';
import { BadgeComponent } from './badge';

const meta: Meta<BadgeComponent> = {
  title: 'Cashly/Badge',
  component: BadgeComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Badge Component

Minimalist and elegant badge component for displaying labels, counters and states.

## Usage

\`\`\`html
<cashly-badge
  text="New"
  variant="default"
  size="md"
  [rounded]="true">
</cashly-badge>
\`\`\`

## Features

- **Variants**: Default (black), Secondary (gray), Outline, Destructive (red), Success (green)
- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Shapes**: Rectangular with rounded edges or fully rounded
- **Decorative dot**: Option to add a colored dot
- **Transitions**: Smooth color animations

## Design

Minimalist design focused on visual clarity and versatility.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Badge text',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'secondary', 'outline', 'destructive', 'success'],
      description: 'Badge visual variant',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Badge size',
    },
    rounded: {
      control: { type: 'boolean' },
      description: 'Fully rounded badge',
    },
    dot: {
      control: { type: 'boolean' },
      description: 'Show decorative dot',
    },
  },
};

export default meta;
type Story = StoryObj<BadgeComponent>;

export const Default: Story = {
  args: {
    text: 'Badge',
    variant: 'default',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default badge with black background.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    text: 'Secondary',
    variant: 'secondary',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Secondary badge with gray background.',
      },
    },
  },
};

export const Outline: Story = {
  args: {
    text: 'Outline',
    variant: 'outline',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge with black border and transparent background.',
      },
    },
  },
};

export const Destructive: Story = {
  args: {
    text: 'Error',
    variant: 'destructive',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Destructive badge with red background for errors or dangerous actions.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    text: 'Success',
    variant: 'success',
    size: 'md',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Success badge with green background.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    text: 'Small',
    variant: 'default',
    size: 'sm',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge in small size.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    text: 'Large',
    variant: 'default',
    size: 'lg',
    rounded: false,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge in large size.',
      },
    },
  },
};

export const Rounded: Story = {
  args: {
    text: 'Rounded',
    variant: 'default',
    size: 'md',
    rounded: true,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Fully rounded badge (pill-shaped).',
      },
    },
  },
};

export const WithDot: Story = {
  args: {
    text: 'With dot',
    variant: 'default',
    size: 'md',
    rounded: false,
    dot: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge with decorative dot.',
      },
    },
  },
};

export const Counter: Story = {
  args: {
    text: '99+',
    variant: 'destructive',
    size: 'sm',
    rounded: true,
    dot: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Badge used as notification counter.',
      },
    },
  },
};

export const Status: Story = {
  args: {
    text: 'Active',
    variant: 'success',
    size: 'sm',
    rounded: true,
    dot: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Status badge with indicator dot.',
      },
    },
  },
};
