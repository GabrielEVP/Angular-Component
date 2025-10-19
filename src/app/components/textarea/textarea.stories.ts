import type { Meta, StoryObj } from '@storybook/angular';
import { TextareaComponent } from './textarea';
import { ButtonComponent } from '../button/button';

const meta: Meta<TextareaComponent> = {
  title: 'Cashly/Textarea',
  component: TextareaComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Textarea Component

A multi-line text input component with full form control support and accessibility features.

## Usage

\`\`\`html
<cashly-textarea 
  placeholder="Enter your description"
  [(ngModel)]="value"
  [rows]="6"
></cashly-textarea>

<cashly-textarea 
  [hasError]="errors.description"
  [required]="true"
  resize="none"
></cashly-textarea>
\`\`\`

## Features

- **Form Control**: Full Angular forms integration (Template-driven & Reactive)
- **Resize Control**: Configure resize behavior (none, vertical, horizontal, both)
- **Error States**: Visual error indication with accessible attributes
- **Disabled/Readonly**: Support for disabled and readonly states
- **Max Length**: Character limit with native validation
- **Custom Rows**: Configurable initial height
- **Accessibility**: ARIA attributes for screen readers
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`id\`: Element ID
- \`name\`: Form field name
- \`placeholder\`: Placeholder text
- \`rows\`: Number of visible text rows (default: 4)
- \`resize\`: Resize behavior - 'none', 'vertical', 'horizontal', 'both' (default: 'vertical')
- \`disabled\`: Disabled state (default: false)
- \`readonly\`: Readonly state (default: false)
- \`required\`: Required field (default: false)
- \`hasError\`: Error state (default: false)
- \`maxLength\`: Maximum character length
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
    resize: {
      control: 'select',
      options: ['none', 'vertical', 'horizontal', 'both'],
      description: 'Resize behavior of the textarea',
    },
  },
};

export default meta;
type Story = StoryObj<TextareaComponent>;

export const Default: Story = {
  args: {
    placeholder: 'Enter your text here...',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea [placeholder]="placeholder"></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default textarea with placeholder.',
      },
    },
  },
};

export const WithValue: Story = {
  args: {
    value:
      'This is a multi-line text area component.\nIt supports multiple lines of text.\nPerfect for comments, descriptions, and longer content.',
    rows: 6,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea [value]="value" [rows]="rows"></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Textarea with initial value and custom rows.',
      },
    },
  },
};

export const Required: Story = {
  args: {
    placeholder: 'Description (required)',
    required: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea [placeholder]="placeholder" [required]="required"></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Required textarea field.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    placeholder: 'Enter valid description',
    hasError: true,
    value: 'Invalid input',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [placeholder]="placeholder" 
          [hasError]="hasError"
          [value]="value"
        ></cashly-textarea>
        <p class="mt-2 text-sm text-ds-error">This field contains errors.</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Textarea with error state and error message.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled textarea',
    disabled: true,
    value: 'This textarea is disabled',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [placeholder]="placeholder" 
          [disabled]="disabled"
          [value]="value"
        ></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Disabled textarea cannot be edited.',
      },
    },
  },
};

export const Readonly: Story = {
  args: {
    readonly: true,
    value: 'This is readonly text that cannot be edited.',
    rows: 3,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [readonly]="readonly"
          [value]="value"
          [rows]="rows"
        ></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Readonly textarea displays content without allowing edits.',
      },
    },
  },
};

export const ResizeNone: Story = {
  args: {
    placeholder: 'This textarea cannot be resized',
    resize: 'none',
    rows: 5,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [placeholder]="placeholder" 
          [resize]="resize"
          [rows]="rows"
        ></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Textarea with resize disabled.',
      },
    },
  },
};

export const ResizeBoth: Story = {
  args: {
    placeholder:
      'This textarea can be resized both vertically and horizontally',
    resize: 'both',
    rows: 5,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [placeholder]="placeholder" 
          [resize]="resize"
          [rows]="rows"
        ></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Textarea can be resized in both directions.',
      },
    },
  },
};

export const WithMaxLength: Story = {
  args: {
    placeholder: 'Maximum 200 characters',
    maxLength: 200,
    rows: 5,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [placeholder]="placeholder" 
          [maxLength]="maxLength"
          [rows]="rows"
        ></cashly-textarea>
        <p class="mt-2 text-sm text-ds-text-secondary">Maximum 200 characters</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Textarea with character limit.',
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
      <div class="w-[600px] p-6 bg-ds-bg-elevated rounded-lg border border-ds-border">
        <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Submit Feedback</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Your Message <span class="text-ds-error">*</span>
            </label>
            <cashly-textarea 
              placeholder="Tell us what you think..."
              [required]="true"
              [rows]="6"
            ></cashly-textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Additional Comments
            </label>
            <cashly-textarea 
              placeholder="Any other feedback? (optional)"
              [rows]="4"
            ></cashly-textarea>
          </div>

          <cashly-button text="Submit Feedback" variant="primary" size="md"></cashly-button>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete form example with multiple textareas.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6 w-[500px]">
        <div>
          <p class="text-sm text-ds-text-secondary mb-2">3 Rows</p>
          <cashly-textarea placeholder="Small textarea" [rows]="3"></cashly-textarea>
        </div>
        <div>
          <p class="text-sm text-ds-text-secondary mb-2">6 Rows (Default)</p>
          <cashly-textarea placeholder="Medium textarea" [rows]="6"></cashly-textarea>
        </div>
        <div>
          <p class="text-sm text-ds-text-secondary mb-2">10 Rows</p>
          <cashly-textarea placeholder="Large textarea" [rows]="10"></cashly-textarea>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different row heights.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    placeholder: 'Enter your message...',
    rows: 6,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-[500px]">
        <cashly-textarea 
          [placeholder]="placeholder" 
          [rows]="rows"
        ></cashly-textarea>
      </div>
    `,
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Textarea component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
