import type { Meta, StoryObj } from '@storybook/angular';
import { ComboboxComponent } from './combobox';

const meta: Meta<ComboboxComponent> = {
  title: 'Cashly/Combobox',
  component: ComboboxComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Combobox Component

Combined selection component (combobox) with integrated search and support for reactive forms.

## Usage

\`\`\`html
<cashly-combobox
  [options]="countries"
  placeholder="Select country..."
  [searchable]="true">
</cashly-combobox>
\`\`\`

\`\`\`typescript
countries = [
  { label: 'Mexico', value: 'mx' },
  { label: 'Spain', value: 'es' },
  { label: 'Argentina', value: 'ar' }
];
\`\`\`

## Features

- **Search**: Real-time option filtering
- **Forms**: Compatible with Angular Reactive Forms (ControlValueAccessor)
- **States**: Normal, Disabled
- **Options**: Support for disabled options
- **Accessibility**: Keyboard navigation and ARIA

## Design

Minimalist design focused on usability and user experience.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    options: {
      control: { type: 'object' },
      description: 'Array of combobox options',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder text when no selection',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    searchable: {
      control: { type: 'boolean' },
      description: 'Enable option search',
    },
  },
};

export default meta;
type Story = StoryObj<ComboboxComponent>;

export const Default: Story = {
  args: {
    options: [
      { label: 'Mexico', value: 'mx' },
      { label: 'Spain', value: 'es' },
      { label: 'Argentina', value: 'ar' },
      { label: 'Colombia', value: 'co' },
      { label: 'Chile', value: 'cl' },
    ],
    placeholder: 'Select country...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default combobox with search enabled.',
      },
    },
  },
};

export const WithoutSearch: Story = {
  args: {
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
      { label: 'Option 3', value: '3' },
    ],
    placeholder: 'Select option...',
    disabled: false,
    searchable: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox without search functionality.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
    placeholder: 'Select...',
    disabled: true,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox in disabled state.',
      },
    },
  },
};

export const WithDisabledOptions: Story = {
  args: {
    options: [
      { label: 'Available 1', value: '1' },
      { label: 'Not available', value: '2', disabled: true },
      { label: 'Available 2', value: '3' },
      { label: 'Out of stock', value: '4', disabled: true },
    ],
    placeholder: 'Select product...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox with some disabled options.',
      },
    },
  },
};

export const LongList: Story = {
  args: {
    options: [
      { label: 'Afghanistan', value: 'af' },
      { label: 'Albania', value: 'al' },
      { label: 'Algeria', value: 'dz' },
      { label: 'Andorra', value: 'ad' },
      { label: 'Angola', value: 'ao' },
      { label: 'Argentina', value: 'ar' },
      { label: 'Armenia', value: 'am' },
      { label: 'Australia', value: 'au' },
      { label: 'Austria', value: 'at' },
      { label: 'Azerbaijan', value: 'az' },
      { label: 'Bahamas', value: 'bs' },
      { label: 'Bahrain', value: 'bh' },
      { label: 'Bangladesh', value: 'bd' },
      { label: 'Barbados', value: 'bb' },
      { label: 'Belarus', value: 'by' },
      { label: 'Belgium', value: 'be' },
    ],
    placeholder: 'Search country...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Combobox with long list of options, useful for demonstrating search.',
      },
    },
  },
};

export const Categories: Story = {
  args: {
    options: [
      { label: 'Electronics', value: 'electronics' },
      { label: 'Clothing', value: 'clothing' },
      { label: 'Home and Garden', value: 'home' },
      { label: 'Sports', value: 'sports' },
      { label: 'Toys', value: 'toys' },
      { label: 'Books', value: 'books' },
      { label: 'Food', value: 'food' },
    ],
    placeholder: 'Select category...',
    disabled: false,
    searchable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Combobox for category selection.',
      },
    },
  },
};
