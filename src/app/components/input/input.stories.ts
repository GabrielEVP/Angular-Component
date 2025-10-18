import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from './input';

const meta: Meta<InputComponent> = {
  title: 'Cashly/Input',
  component: InputComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Input Component

A minimalist and elegant input component with various types and states, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-input
  type="text"
  placeholder="Enter text"
  size="md">
</cashly-input>
\`\`\`

## Features

- **Types**: Text, Email, Password, Number, Tel, URL
- **Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: Normal, Disabled, Readonly, Error
- **Icons**: Prefix and suffix icon support
- **Form Integration**: ControlValueAccessor support

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
      description: 'Input type',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    readonly: {
      control: { type: 'boolean' },
      description: 'Readonly state',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Input size',
    },
    error: {
      control: { type: 'boolean' },
      description: 'Error state',
    },
    prefixIcon: {
      control: { type: 'text' },
      description: 'Prefix icon name',
    },
    suffixIcon: {
      control: { type: 'text' },
      description: 'Suffix icon name',
    },
  },
};

export default meta;
type Story = StoryObj<InputComponent>;

export const Default: Story = {
  args: {
    type: 'text',
    placeholder: 'Enter text',
    size: 'md',
    disabled: false,
    readonly: false,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default text input.',
      },
    },
  },
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'Enter email',
    size: 'md',
    disabled: false,
    readonly: false,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Email input type.',
      },
    },
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password',
    size: 'md',
    disabled: false,
    readonly: false,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Password input type.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    type: 'text',
    placeholder: 'Small input',
    size: 'sm',
    disabled: false,
    readonly: false,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized input.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    type: 'text',
    placeholder: 'Large input',
    size: 'lg',
    disabled: false,
    readonly: false,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized input.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    type: 'text',
    placeholder: 'Disabled input',
    size: 'md',
    disabled: true,
    readonly: false,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input in disabled state.',
      },
    },
  },
};

export const Readonly: Story = {
  args: {
    type: 'text',
    placeholder: 'Readonly input',
    size: 'md',
    disabled: false,
    readonly: true,
    error: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input in readonly state.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    type: 'text',
    placeholder: 'Input with error',
    size: 'md',
    disabled: false,
    readonly: false,
    error: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input in error state with red border.',
      },
    },
  },
};
