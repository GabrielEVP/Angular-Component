import type { Meta, StoryObj } from '@storybook/angular';
import { NumberFieldComponent } from './number-field';
import { ButtonComponent } from '../button/button';

const meta: Meta<NumberFieldComponent> = {
  title: 'Cashly/NumberField',
  component: NumberFieldComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly NumberField Component

A number input component with increment/decrement buttons and value constraints.

## Usage

\`\`\`html
<cashly-number-field
  [(ngModel)]="quantity"
  [min]="0"
  [max]="100"
  [step]="1"
></cashly-number-field>

<cashly-number-field
  placeholder="Enter amount"
  [step]="0.01"
  [hasError]="errors.amount"
></cashly-number-field>
\`\`\`

## Features

- **Increment/Decrement**: Button controls for adjusting values
- **Min/Max Constraints**: Enforce value boundaries
- **Custom Step**: Configure increment/decrement amount
- **Form Control**: Full Angular forms integration
- **Error States**: Visual error indication
- **Size Variants**: Small, medium, and large sizes
- **Disabled/Readonly**: Support for non-editable states
- **Accessibility**: ARIA attributes and keyboard support
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`id\`: Element ID
- \`name\`: Form field name
- \`placeholder\`: Placeholder text
- \`min\`: Minimum allowed value
- \`max\`: Maximum allowed value
- \`step\`: Increment/decrement step (default: 1)
- \`disabled\`: Disabled state (default: false)
- \`readonly\`: Readonly state (default: false)
- \`required\`: Required field (default: false)
- \`hasError\`: Error state (default: false)
- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')
- \`ariaLabel\`: Accessibility label
- \`ariaDescribedBy\`: ID of describing element

## Outputs

- \`valueChange\`: Emitted when value changes
- \`blurEvent\`: Emitted on blur
- \`focusEvent\`: Emitted on focus
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the number field',
    },
  },
};

export default meta;
type Story = StoryObj<NumberFieldComponent>;

export const Default: Story = {
  args: {
    placeholder: 'Enter number',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default number field.',
      },
    },
  },
};

export const WithValue: Story = {
  args: {
    value: 42,
  },
  parameters: {
    docs: {
      description: {
        story: 'Number field with initial value.',
      },
    },
  },
};

export const WithMinMax: Story = {
  args: {
    value: 50,
    min: 0,
    max: 100,
  },
  parameters: {
    docs: {
      description: {
        story: 'Number field with min/max constraints.',
      },
    },
  },
};

export const CustomStep: Story = {
  args: {
    value: 0,
    step: 5,
    placeholder: 'Step by 5',
  },
  parameters: {
    docs: {
      description: {
        story: 'Number field with custom step increment.',
      },
    },
  },
};

export const DecimalStep: Story = {
  args: {
    value: 10.5,
    step: 0.5,
    min: 0,
    max: 20,
    placeholder: 'Step by 0.5',
  },
  parameters: {
    docs: {
      description: {
        story: 'Number field with decimal step for precise values.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    value: 150,
    max: 100,
    hasError: true,
    placeholder: 'Max 100',
  },
  render: args => ({
    props: args,
    template: `
      <div class="flex flex-col gap-2">
        <cashly-number-field
          [value]="value"
          [max]="max"
          [hasError]="hasError"
          [placeholder]="placeholder"
        ></cashly-number-field>
        <p class="text-sm text-ds-error">Value exceeds maximum of 100</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Number field with error state.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    value: 25,
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled number field.',
      },
    },
  },
};

export const Readonly: Story = {
  args: {
    value: 100,
    readonly: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Readonly number field displays value without allowing changes.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    value: 10,
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small size number field.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    value: 10,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large size number field.',
      },
    },
  },
};

export const Quantity: Story = {
  args: {
    value: 1,
    min: 1,
    max: 99,
    step: 1,
    ariaLabel: 'Product quantity',
  },
  render: args => ({
    props: args,
    template: `
      <div class="flex items-center gap-4">
        <span class="text-sm text-ds-text-secondary">Quantity:</span>
        <cashly-number-field
          [value]="value"
          [min]="min"
          [max]="max"
          [step]="step"
          [ariaLabel]="ariaLabel"
        ></cashly-number-field>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Product quantity selector example.',
      },
    },
  },
};

export const PriceInput: Story = {
  args: {
    value: 99.99,
    min: 0,
    step: 0.01,
    placeholder: '0.00',
  },
  render: args => ({
    props: args,
    template: `
      <div class="flex flex-col gap-2">
        <label class="text-sm font-medium text-ds-text-primary">Price</label>
        <div class="flex items-center gap-2">
          <span class="text-sm text-ds-text-secondary">$</span>
          <cashly-number-field
            [value]="value"
            [min]="min"
            [step]="step"
            [placeholder]="placeholder"
          ></cashly-number-field>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Price input with currency symbol.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6">
        <div class="flex items-center gap-4">
          <span class="text-xs text-ds-text-secondary w-16">Small</span>
          <cashly-number-field [value]="10" size="sm"></cashly-number-field>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-xs text-ds-text-secondary w-16">Medium</span>
          <cashly-number-field [value]="10" size="md"></cashly-number-field>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-xs text-ds-text-secondary w-16">Large</span>
          <cashly-number-field [value]="10" size="lg"></cashly-number-field>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all size variants.',
      },
    },
  },
};

export const FormExample: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <div class="w-[400px] p-6 bg-ds-bg-elevated rounded-lg border border-ds-border">
        <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Order Form</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Quantity <span class="text-ds-error">*</span>
            </label>
            <cashly-number-field
              [value]="1"
              [min]="1"
              [max]="100"
              [required]="true"
            ></cashly-number-field>
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Unit Price
            </label>
            <cashly-number-field
              [value]="29.99"
              [min]="0"
              [step]="0.01"
            ></cashly-number-field>
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Discount %
            </label>
            <cashly-number-field
              [value]="0"
              [min]="0"
              [max]="100"
              [step]="5"
            ></cashly-number-field>
          </div>

          <cashly-button text="Submit Order" variant="primary" size="md" [fullWidth]="true"></cashly-button>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete form example with multiple number fields.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    value: 42,
    min: 0,
    max: 100,
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'NumberField component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
