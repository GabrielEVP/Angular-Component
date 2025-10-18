import type { Meta, StoryObj } from '@storybook/angular';
import { SkeletonComponent } from './skeleton';

const meta: Meta<SkeletonComponent> = {
  title: 'Cashly/Skeleton',
  component: SkeletonComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Skeleton Component

A minimalist skeleton loading component for placeholder content, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-skeleton
  variant="text"
  size="md"
  [animated]="true">
</cashly-skeleton>
\`\`\`

## Features

- **Variants**: Text, Circle, Rectangle
- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Custom Dimensions**: Optional width and height
- **Animation**: Pulse animation toggle
- **Flexible**: Use for loading states

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['text', 'circle', 'rectangle'],
      description: 'Skeleton variant',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Skeleton size',
    },
    width: {
      control: { type: 'text' },
      description: 'Custom width (overrides size)',
    },
    height: {
      control: { type: 'text' },
      description: 'Custom height (overrides size)',
    },
    animated: {
      control: { type: 'boolean' },
      description: 'Enable pulse animation',
    },
  },
};

export default meta;
type Story = StoryObj<SkeletonComponent>;

export const Text: Story = {
  args: {
    variant: 'text',
    size: 'md',
    animated: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Text line skeleton for loading text content.',
      },
    },
  },
};

export const Circle: Story = {
  args: {
    variant: 'circle',
    size: 'md',
    animated: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Circular skeleton for loading avatars or icons.',
      },
    },
  },
};

export const Rectangle: Story = {
  args: {
    variant: 'rectangle',
    size: 'md',
    animated: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Rectangular skeleton for loading images or cards.',
      },
    },
  },
};

export const SmallText: Story = {
  args: {
    variant: 'text',
    size: 'sm',
    animated: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small text skeleton.',
      },
    },
  },
};

export const LargeCircle: Story = {
  args: {
    variant: 'circle',
    size: 'lg',
    animated: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large circular skeleton.',
      },
    },
  },
};

export const CustomDimensions: Story = {
  args: {
    variant: 'rectangle',
    size: 'md',
    width: '300px',
    height: '150px',
    animated: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Skeleton with custom width and height.',
      },
    },
  },
};

export const NotAnimated: Story = {
  args: {
    variant: 'text',
    size: 'md',
    animated: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Skeleton without pulse animation.',
      },
    },
  },
};

export const FullWidth: Story = {
  args: {
    variant: 'text',
    size: 'md',
    width: '100%',
    animated: true,
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Full width text skeleton.',
      },
    },
  },
};
