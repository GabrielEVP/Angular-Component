import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from './checkbox';

const meta: Meta<CheckboxComponent> = {
  title: 'Cashly/Checkbox',
  component: CheckboxComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Checkbox Component

Minimalist checkbox component with support for indeterminate and disabled states.

## Usage

\`\`\`html
<cashly-checkbox
  label="I accept the terms and conditions"
  [checked]="true"
  size="md">
</cashly-checkbox>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: Normal, Checked, Indeterminate, Disabled
- **Forms**: Compatible with Angular Reactive Forms (ControlValueAccessor)
- **Labels**: Support for label text
- **Accessibility**: Focus rings and keyboard states

## Design

Minimalist design with black background when checked, focused on clarity and usability.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Label text',
    },
    checked: {
      control: { type: 'boolean' },
      description: 'Checked state',
    },
    indeterminate: {
      control: { type: 'boolean' },
      description: 'Indeterminate state',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Checkbox size',
    },
  },
};

export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
  args: {
    label: 'Default checkbox',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default unchecked checkbox.',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    label: 'Checked checkbox',
    checked: true,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in checked state.',
      },
    },
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Indeterminate checkbox',
    checked: false,
    indeterminate: true,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in indeterminate state, useful for partial selection.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled checkbox',
    checked: false,
    indeterminate: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in disabled state.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked checkbox',
    checked: true,
    indeterminate: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checked checkbox in disabled state.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    label: 'Small checkbox',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in small size.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    label: 'Large checkbox',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox in large size.',
      },
    },
  },
};

export const WithoutLabel: Story = {
  args: {
    label: '',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Checkbox without text label.',
      },
    },
  },
};

export const LongLabel: Story = {
  args: {
    label:
      'I have read and accept the terms and conditions, privacy policy and the processing of my personal data',
    checked: false,
    indeterminate: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Checkbox with long label that adjusts to available width.',
      },
    },
  },
};
