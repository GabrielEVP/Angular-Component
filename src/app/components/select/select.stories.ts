import type { Meta, StoryObj } from '@storybook/angular';
import { SelectComponent, SelectOption } from './select';

const meta: Meta<SelectComponent> = {
  title: 'Cashly/Select',
  component: SelectComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Select Component

A minimalist dropdown select component with custom styling, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-select
  [options]="selectOptions"
  placeholder="Select an option"
  size="md">
</cashly-select>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: Normal, Disabled, Open
- **Options**: Support for disabled options
- **Form Integration**: ControlValueAccessor support
- **Events**: Emits value change events

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: { type: 'object' },
      description: 'Array of select options',
    },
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
      description: 'Select size',
    },
  },
};

export default meta;
type Story = StoryObj<SelectComponent>;

const basicOptions: SelectOption[] = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
  { value: '4', label: 'Option 4' },
];

const optionsWithDisabled: SelectOption[] = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2', disabled: true },
  { value: '3', label: 'Option 3' },
  { value: '4', label: 'Option 4' },
];

const countryOptions: SelectOption[] = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
];

export const Default: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Select an option',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default select dropdown.',
      },
    },
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: optionsWithDisabled,
    placeholder: 'Select an option',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Select with some disabled options.',
      },
    },
  },
};

export const Countries: Story = {
  args: {
    options: countryOptions,
    placeholder: 'Select a country',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Select dropdown with country options.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Small select',
    size: 'sm',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized select.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Large select',
    size: 'lg',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized select.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    options: basicOptions,
    placeholder: 'Disabled select',
    size: 'md',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Select in disabled state.',
      },
    },
  },
};

export const ManyOptions: Story = {
  args: {
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `${i + 1}`,
      label: `Option ${i + 1}`,
    })),
    placeholder: 'Select from many options',
    size: 'md',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Select with many options (scrollable dropdown).',
      },
    },
  },
};
