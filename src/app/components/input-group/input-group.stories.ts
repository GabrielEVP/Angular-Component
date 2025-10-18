import type { Meta, StoryObj } from '@storybook/angular';
import { InputGroupComponent } from './input-group';

const meta: Meta<InputGroupComponent> = {
  title: 'Cashly/InputGroup',
  component: InputGroupComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Input Group Component

A minimalist input component with prefix/suffix text or buttons support, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-input-group
  placeholder="Enter text"
  prefix="@"
  size="md">
</cashly-input-group>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Addons**: Prefix and suffix text
- **Buttons**: Prefix and suffix button support
- **States**: Normal, Disabled
- **Flexible**: Combine text and buttons as needed

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Input group size',
    },
    prefix: {
      control: { type: 'text' },
      description: 'Prefix text',
    },
    suffix: {
      control: { type: 'text' },
      description: 'Suffix text',
    },
    prefixButton: {
      control: { type: 'boolean' },
      description: 'Show prefix button',
    },
    suffixButton: {
      control: { type: 'boolean' },
      description: 'Show suffix button',
    },
    prefixButtonText: {
      control: { type: 'text' },
      description: 'Prefix button text',
    },
    suffixButtonText: {
      control: { type: 'text' },
      description: 'Suffix button text',
    },
  },
};

export default meta;
type Story = StoryObj<InputGroupComponent>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default input group without addons.',
      },
    },
  },
};

export const WithPrefix: Story = {
  args: {
    placeholder: 'Username',
    prefix: '@',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input group with prefix text.',
      },
    },
  },
};

export const WithSuffix: Story = {
  args: {
    placeholder: 'Domain',
    suffix: '.com',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input group with suffix text.',
      },
    },
  },
};

export const WithPrefixAndSuffix: Story = {
  args: {
    placeholder: 'Amount',
    prefix: '$',
    suffix: 'USD',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input group with both prefix and suffix.',
      },
    },
  },
};

export const WithPrefixButton: Story = {
  args: {
    placeholder: 'Search',
    prefixButton: true,
    prefixButtonText: 'Go',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input group with prefix button.',
      },
    },
  },
};

export const WithSuffixButton: Story = {
  args: {
    placeholder: 'Email',
    suffixButton: true,
    suffixButtonText: 'Subscribe',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input group with suffix button.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    placeholder: 'Small input',
    prefix: '@',
    size: 'sm',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized input group.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    placeholder: 'Large input',
    prefix: '@',
    size: 'lg',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized input group.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    prefix: '@',
    size: 'md',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Input group in disabled state.',
      },
    },
  },
};
