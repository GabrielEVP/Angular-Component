import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button';

const meta: Meta<ButtonComponent> = {
  title: 'Cashly/Button',
  component: ButtonComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Button Component

A minimalist and elegant button component with black styling, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-button 
  text="Click me" 
  variant="primary" 
  size="md">
</cashly-button>
\`\`\`

## Features

- **Variants**: Primary, Secondary, Outline, Ghost
- **Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: Normal, Disabled, Loading
- **Width**: Normal or full width
- **Accessibility**: Focus rings and keyboard states

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: { type: 'text' },
      description: 'Button text',
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'outline', 'ghost'],
      description: 'Button visual variant',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Loading state with spinner',
    },
    fullWidth: {
      control: { type: 'boolean' },
      description: 'Full width button',
    },
  },
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: {
    text: 'Primary Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Black primary button, ideal for primary actions.',
      },
    },
  },
};

export const Secondary: Story = {
  args: {
    text: 'Secondary Button',
    variant: 'secondary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Gray secondary button for secondary actions.',
      },
    },
  },
};

export const Outline: Story = {
  args: {
    text: 'Outline Button',
    variant: 'outline',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Button with black border and transparent background.',
      },
    },
  },
};

export const Ghost: Story = {
  args: {
    text: 'Ghost Button',
    variant: 'ghost',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Ghost button with transparent background.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    text: 'Small Button',
    variant: 'primary',
    size: 'sm',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized button.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    text: 'Large Button',
    variant: 'primary',
    size: 'lg',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized button.',
      },
    },
  },
};

export const Loading: Story = {
  args: {
    text: 'Loading...',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: true,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Button in loading state with animated spinner.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    text: 'Disabled Button',
    variant: 'primary',
    size: 'md',
    disabled: true,
    loading: false,
    fullWidth: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Button in disabled state.',
      },
    },
  },
};

export const FullWidth: Story = {
  args: {
    text: 'Full Width Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: true,
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Button that takes full available width.',
      },
    },
  },
};
