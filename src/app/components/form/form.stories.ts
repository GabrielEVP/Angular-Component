import type { Meta, StoryObj } from '@storybook/angular';
import { FormFieldComponent } from './form';

const meta: Meta<FormFieldComponent> = {
  title: 'Cashly/FormField',
  component: FormFieldComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Form Field Component

Minimalist form field container component with support for labels, errors and contextual help.

## Usage

\`\`\`html
<cashly-form-field
  label="Email"
  error="Email is required"
  hint="Enter your email address"
  [required]="true"
  labelPosition="top">
  <input type="email" class="form-control" />
</cashly-form-field>
\`\`\`

## Features

- **Labels**: Support for labels with required field indicator
- **Positions**: Top, Left
- **Errors**: Validation messages in red
- **Help**: Contextual help text
- **Flexible**: Accepts any form control as content

## Design

Minimalist design focused on clarity and form usability.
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
    error: {
      control: { type: 'text' },
      description: 'Validation error message',
    },
    hint: {
      control: { type: 'text' },
      description: 'Contextual help text',
    },
    required: {
      control: { type: 'boolean' },
      description: 'Indicates if field is required',
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['top', 'left'],
      description: 'Label position',
    },
  },
};

export default meta;
type Story = StoryObj<FormFieldComponent>;

export const Default: Story = {
  args: {
    label: 'Name',
    error: '',
    hint: '',
    required: false,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic form field with top label.',
      },
    },
  },
};

export const Required: Story = {
  args: {
    label: 'Email',
    error: '',
    hint: '',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form field marked as required with asterisk.',
      },
    },
  },
};

export const WithHint: Story = {
  args: {
    label: 'Password',
    error: '',
    hint: 'Must be at least 8 characters',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form field with contextual help text.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    error: 'Email is required',
    hint: '',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form field showing validation error message.',
      },
    },
  },
};

export const WithErrorAndHint: Story = {
  args: {
    label: 'Username',
    error: 'Username is already taken',
    hint: 'Only letters, numbers and underscores',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form field with error and help text.',
      },
    },
  },
};

export const LabelLeft: Story = {
  args: {
    label: 'Full name',
    error: '',
    hint: '',
    required: false,
    labelPosition: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form field with label on the left.',
      },
    },
  },
};

export const LabelLeftWithError: Story = {
  args: {
    label: 'Phone',
    error: 'Invalid phone format',
    hint: 'Format: +1 123 456 7890',
    required: true,
    labelPosition: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'Field with left label, error and help text.',
      },
    },
  },
};

export const LongLabel: Story = {
  args: {
    label: 'Do you want to receive email notifications?',
    error: '',
    hint: 'You can change this preference at any time',
    required: false,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Form field with long label.',
      },
    },
  },
};

export const MultipleErrors: Story = {
  args: {
    label: 'Password',
    error:
      'Password must be at least 8 characters, include one uppercase letter and one number',
    hint: 'Create a secure password',
    required: true,
    labelPosition: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Field showing error message with multiple validations.',
      },
    },
  },
};
