import type { Meta, StoryObj } from '@storybook/angular';
import { CardComponent } from './card';

const meta: Meta<CardComponent> = {
  title: 'Cashly/Card',
  component: CardComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Card Component

A minimalist and elegant card component with black styling, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-card 
  title="Card Title" 
  subtitle="Card Subtitle"
  content="Card content goes here"
  variant="default">
</cashly-card>
\`\`\`

## Features

- **Variants**: Default, Bordered, Elevated, Minimal
- **Padding**: None, Small (sm), Medium (md), Large (lg)
- **Content**: Title, Subtitle, Content, Image support
- **Interactions**: Clickable cards with hover effects
- **Flexibility**: Content projection support

## Design

Clean and minimal design with focus on content hierarchy and readability.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Card title',
    },
    subtitle: {
      control: { type: 'text' },
      description: 'Card subtitle',
    },
    content: {
      control: { type: 'text' },
      description: 'Card content text',
    },
    imageUrl: {
      control: { type: 'text' },
      description: 'Image URL',
    },
    imageAlt: {
      control: { type: 'text' },
      description: 'Image alt text',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'bordered', 'elevated', 'minimal'],
      description: 'Card visual variant',
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg'],
      description: 'Card padding size',
    },
    clickable: {
      control: { type: 'boolean' },
      description: 'Make card clickable',
    },
  },
};

export default meta;
type Story = StoryObj<CardComponent>;

export const Default: Story = {
  args: {
    title: 'Default Card',
    subtitle: 'This is a subtitle',
    content:
      'This is the default card with standard border and medium padding. Perfect for most use cases.',
    variant: 'default',
    padding: 'md',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default card with standard styling.',
      },
    },
  },
};

export const Bordered: Story = {
  args: {
    title: 'Bordered Card',
    subtitle: 'Bold border variant',
    content:
      'This card features a bold black border for stronger visual emphasis.',
    variant: 'bordered',
    padding: 'md',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with bold black border.',
      },
    },
  },
};

export const Elevated: Story = {
  args: {
    title: 'Elevated Card',
    subtitle: 'Shadow elevation',
    content: 'This card uses shadow to create depth and visual hierarchy.',
    variant: 'elevated',
    padding: 'md',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with shadow elevation.',
      },
    },
  },
};

export const Minimal: Story = {
  args: {
    title: 'Minimal Card',
    subtitle: 'Clean and simple',
    content:
      'Minimal card with only a bottom border for a clean, list-like appearance.',
    variant: 'minimal',
    padding: 'md',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimal card with bottom border only.',
      },
    },
  },
};

export const WithImage: Story = {
  args: {
    title: 'Card with Image',
    subtitle: 'Featured content',
    content: 'This card includes an image at the top for visual appeal.',
    variant: 'default',
    padding: 'md',
    clickable: false,
    imageUrl:
      'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
    imageAlt: 'Beautiful landscape',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with image header.',
      },
    },
  },
};

export const Clickable: Story = {
  args: {
    title: 'Clickable Card',
    subtitle: 'Interactive element',
    content: 'This card is clickable and shows hover effects.',
    variant: 'default',
    padding: 'md',
    clickable: true,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Clickable card with hover effects.',
      },
    },
  },
};

export const LargePadding: Story = {
  args: {
    title: 'Large Padding',
    subtitle: 'Spacious layout',
    content: 'Card with large padding for a more spacious feel.',
    variant: 'default',
    padding: 'lg',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with large padding.',
      },
    },
  },
};

export const SmallPadding: Story = {
  args: {
    title: 'Small Padding',
    subtitle: 'Compact layout',
    content: 'Card with small padding for compact layouts.',
    variant: 'default',
    padding: 'sm',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with small padding.',
      },
    },
  },
};

export const NoPadding: Story = {
  args: {
    title: 'No Padding',
    subtitle: 'Full width content',
    content: 'Card without internal padding for full control over spacing.',
    variant: 'default',
    padding: 'none',
    clickable: false,
    imageUrl: '',
    imageAlt: 'Card image',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card without internal padding.',
      },
    },
  },
};
