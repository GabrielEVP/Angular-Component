import type { Meta, StoryObj } from '@storybook/angular';
import { RadioComponent } from './radio';

const meta: Meta<RadioComponent> = {
  title: 'Cashly/Radio',
  component: RadioComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Radio Component

A minimalist radio button component with label support, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-radio
  label="Option 1"
  value="option1"
  name="options"
  [checked]="true"
  size="md">
</cashly-radio>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: Checked, Unchecked, Disabled
- **Labels**: Built-in label support
- **Form Integration**: ControlValueAccessor support
- **Events**: Emits change events

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Radio button label',
    },
    value: {
      control: { type: 'text' },
      description: 'Radio button value',
    },
    name: {
      control: { type: 'text' },
      description: 'Radio button group name',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    checked: {
      control: { type: 'boolean' },
      description: 'Checked state',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Radio button size',
    },
  },
};

export default meta;
type Story = StoryObj<RadioComponent>;

export const Default: Story = {
  args: {
    label: 'Option 1',
    value: 'option1',
    name: 'options',
    checked: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default unchecked radio button.',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    label: 'Selected Option',
    value: 'option1',
    name: 'options',
    checked: true,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checked radio button.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Option',
    value: 'option1',
    name: 'options',
    checked: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled radio button.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled Selected',
    value: 'option1',
    name: 'options',
    checked: true,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled and checked radio button.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    label: 'Small Radio',
    value: 'option1',
    name: 'options',
    checked: false,
    disabled: false,
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized radio button.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    label: 'Large Radio',
    value: 'option1',
    name: 'options',
    checked: false,
    disabled: false,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized radio button.',
      },
    },
  },
};

export const WithoutLabel: Story = {
  args: {
    label: '',
    value: 'option1',
    name: 'options',
    checked: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Radio button without label.',
      },
    },
  },
};
