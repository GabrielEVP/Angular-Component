import type { Meta, StoryObj } from '@storybook/angular';
import { LabelComponent } from './label';

const meta: Meta<LabelComponent> = {
  title: 'Cashly/Label',
  component: LabelComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Label Component

A semantic label component for form inputs with support for required indicators, optional text, and various sizes.

## Usage

\`\`\`html
<cashly-label label="Username" htmlFor="username-input" [required]="true"></cashly-label>
<cashly-label label="Phone" [showOptional]="true"></cashly-label>
<cashly-label htmlFor="email-input">Custom <strong>Label</strong></cashly-label>
\`\`\`

## Features

- **Semantic HTML**: Uses proper label element
- **Required Indicator**: Displays asterisk for required fields
- **Optional Text**: Shows "(optional)" for non-required fields
- **Size Variants**: Small, medium, and large sizes
- **Disabled State**: Visual feedback for disabled inputs
- **Accessible**: Proper label association via htmlFor
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`label\`: Text to display (optional, can use content projection)
- \`htmlFor\`: ID of the associated input element
- \`required\`: Show required asterisk (default: false)
- \`disabled\`: Apply disabled styling (default: false)
- \`showOptional\`: Show optional text (default: false)
- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')

## Outputs

- \`labelClick\`: Emitted when label is clicked
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the label text',
    },
    required: {
      control: 'boolean',
      description: 'Show required asterisk',
    },
    disabled: {
      control: 'boolean',
      description: 'Apply disabled styling',
    },
    showOptional: {
      control: 'boolean',
      description: 'Show optional text',
    },
  },
};

export default meta;
type Story = StoryObj<LabelComponent>;

export const Default: Story = {
  args: {
    label: 'Email Address',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default label with medium size.',
      },
    },
  },
};

export const Required: Story = {
  args: {
    label: 'Username',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label with required asterisk indicator.',
      },
    },
  },
};

export const Optional: Story = {
  args: {
    label: 'Phone Number',
    showOptional: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label with optional text indicator.',
      },
    },
  },
};

export const WithHtmlFor: Story = {
  args: {
    label: 'Email',
    htmlFor: 'email-input',
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label associated with an input via htmlFor attribute.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    label: 'Small Label',
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small size label variant.',
      },
    },
  },
};

export const Medium: Story = {
  args: {
    label: 'Medium Label',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Medium size label variant (default).',
      },
    },
  },
};

export const Large: Story = {
  args: {
    label: 'Large Label',
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large size label variant.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Label',
    disabled: true,
    required: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled label with reduced opacity.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-4">
        <cashly-label label="Small Label" size="sm" [required]="true"></cashly-label>
        <cashly-label label="Medium Label" size="md" [required]="true"></cashly-label>
        <cashly-label label="Large Label" size="lg" [required]="true"></cashly-label>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all label sizes.',
      },
    },
  },
};

export const FormExample: Story = {
  render: () => ({
    template: `
      <form class="flex flex-col gap-4 w-80">
        <div class="flex flex-col gap-1">
          <cashly-label label="Username" htmlFor="username" [required]="true"></cashly-label>
          <input id="username" type="text" class="px-3 py-2 border border-ds-border rounded-lg bg-ds-bg-primary text-ds-text-primary focus:outline-none focus:ring-2 focus:ring-ds-primary" placeholder="Enter username" />
        </div>
        
        <div class="flex flex-col gap-1">
          <cashly-label label="Email" htmlFor="email" [required]="true"></cashly-label>
          <input id="email" type="email" class="px-3 py-2 border border-ds-border rounded-lg bg-ds-bg-primary text-ds-text-primary focus:outline-none focus:ring-2 focus:ring-ds-primary" placeholder="Enter email" />
        </div>
        
        <div class="flex flex-col gap-1">
          <cashly-label label="Phone Number" htmlFor="phone" [showOptional]="true"></cashly-label>
          <input id="phone" type="tel" class="px-3 py-2 border border-ds-border rounded-lg bg-ds-bg-primary text-ds-text-primary focus:outline-none focus:ring-2 focus:ring-ds-primary" placeholder="Enter phone" />
        </div>
      </form>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of labels used in a form with inputs.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    label: 'Dark Mode Label',
    required: true,
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Label in dark mode with design system tokens.',
      },
    },
  },
  decorators: [
    (story) => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
