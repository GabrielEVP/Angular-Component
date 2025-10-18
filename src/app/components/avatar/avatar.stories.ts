import type { Meta, StoryObj } from '@storybook/angular';
import { AvatarComponent } from './avatar';

const meta: Meta<AvatarComponent> = {
  title: 'Cashly/Avatar',
  component: AvatarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Avatar Component

Minimalist and elegant avatar component with support for images, initials and presence states.

## Usage

\`\`\`html
<cashly-avatar
  src="https://example.com/image.jpg"
  alt="User"
  size="md"
  shape="circle"
  status="online">
</cashly-avatar>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg), Extra Large (xl)
- **Shapes**: Circle, Square
- **States**: Online, Offline, Away, None
- **Fallback**: Shows initials when no image available
- **Accessibility**: Alt attributes for screen readers

## Design

Minimalist design focused on elegance and functionality, using a grayscale color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: { type: 'text' },
      description: 'Avatar image URL',
    },
    alt: {
      control: { type: 'text' },
      description: 'Alternative text for the image',
    },
    fallback: {
      control: { type: 'text' },
      description: 'Text to generate initials when image fails',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Avatar size',
    },
    shape: {
      control: { type: 'select' },
      options: ['circle', 'square'],
      description: 'Avatar shape',
    },
    status: {
      control: { type: 'select' },
      options: ['online', 'offline', 'away', 'none'],
      description: 'User presence status',
    },
  },
};

export default meta;
type Story = StoryObj<AvatarComponent>;

export const Default: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'User',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default avatar with circular image.',
      },
    },
  },
};

export const WithInitials: Story = {
  args: {
    src: '',
    alt: 'John Doe',
    fallback: 'John Doe',
    size: 'md',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar showing initials when no image is available.',
      },
    },
  },
};

export const Online: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=2',
    alt: 'Online user',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'online',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar with online status indicator (green).',
      },
    },
  },
};

export const Offline: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=3',
    alt: 'Offline user',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'offline',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar with offline status indicator (gray).',
      },
    },
  },
};

export const Away: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=4',
    alt: 'Away user',
    fallback: '',
    size: 'md',
    shape: 'circle',
    status: 'away',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar with away status indicator (yellow).',
      },
    },
  },
};

export const Small: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=5',
    alt: 'Small avatar',
    fallback: '',
    size: 'sm',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar in small size.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=6',
    alt: 'Large avatar',
    fallback: '',
    size: 'lg',
    shape: 'circle',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar in large size.',
      },
    },
  },
};

export const ExtraLarge: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=7',
    alt: 'Extra large avatar',
    fallback: '',
    size: 'xl',
    shape: 'circle',
    status: 'online',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar in extra large size with online status.',
      },
    },
  },
};

export const Square: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=8',
    alt: 'Square avatar',
    fallback: '',
    size: 'md',
    shape: 'square',
    status: 'none',
  },
  parameters: {
    docs: {
      description: {
        story: 'Avatar with square shape.',
      },
    },
  },
};

export const SquareWithStatus: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=9',
    alt: 'Square avatar with status',
    fallback: '',
    size: 'lg',
    shape: 'square',
    status: 'online',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large square avatar with online status indicator.',
      },
    },
  },
};
