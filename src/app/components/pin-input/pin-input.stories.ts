import type { Meta, StoryObj } from '@storybook/angular';
import { PinInputComponent } from './pin-input';

const meta: Meta<PinInputComponent> = {
  title: 'Cashly/PinInput',
  component: PinInputComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly PIN Input Component

A secure and accessible PIN/OTP input component with multiple input boxes for digit entry.

## Usage

\`\`\`html
<cashly-pin-input
  [length]="4"
  [type]="'numeric'"
  [hasError]="false"
  [disabled]="false"
  (complete)="onComplete($event)">
</cashly-pin-input>
\`\`\`

## Features

- **Configurable Length**: Support 4-6 digit PINs
- **Auto-Focus**: Automatically moves to next/previous input
- **Paste Support**: Smart paste distribution across inputs
- **Keyboard Navigation**: Arrow keys, backspace navigation
- **Form Integration**: Implements ControlValueAccessor
- **Types**: Numeric or alphanumeric input
- **Accessibility**: Proper ARIA labels and semantic HTML
- **States**: Normal, disabled, error, filled
- **Theme Support**: Light and dark mode variants

## Design

Clean, minimalist design using the Cashly design system with focus on security and usability.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    length: {
      control: { type: 'number', min: 4, max: 8 },
      description: 'Number of PIN digits',
    },
    type: {
      control: { type: 'select' },
      options: ['numeric', 'alphanumeric'],
      description: 'Input type validation',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    hasError: {
      control: { type: 'boolean' },
      description: 'Error state with red border',
    },
  },
};

export default meta;
type Story = StoryObj<PinInputComponent>;

export const FourDigit: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Standard 4-digit PIN input for common authentication scenarios.',
      },
    },
  },
};

export const SixDigit: Story = {
  args: {
    length: 6,
    type: 'numeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story: '6-digit PIN input for enhanced security requirements.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: true,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled state prevents user interaction.',
      },
    },
  },
};

export const ErrorState: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
    hasError: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Error state with red border indicates validation failure.',
      },
    },
  },
};

export const Alphanumeric: Story = {
  args: {
    length: 4,
    type: 'alphanumeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alphanumeric input accepts both letters and numbers.',
      },
    },
  },
};

export const FiveDigit: Story = {
  args: {
    length: 5,
    type: 'numeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story: '5-digit PIN input configuration.',
      },
    },
  },
};

export const FilledState: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Example of filled PIN input. Note: This is visual only, actual value should be set programmatically.',
      },
    },
  },
  render: args => ({
    props: args,
    template: `
      <cashly-pin-input
        [length]="length"
        [type]="type"
        [disabled]="disabled"
        [hasError]="hasError"
      ></cashly-pin-input>
      <p class="mt-4 text-sm text-ds-text-secondary">Enter: 1234</p>
    `,
  }),
};

export const ErrorWithMessage: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
    hasError: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Error state with accompanying error message.',
      },
    },
  },
  render: args => ({
    props: args,
    template: `
      <div class="flex flex-col gap-2">
        <cashly-pin-input
          [length]="length"
          [type]="type"
          [disabled]="disabled"
          [hasError]="hasError"
        ></cashly-pin-input>
        <span class="text-sm text-ds-error">Invalid PIN. Please try again.</span>
      </div>
    `,
  }),
};

export const WithLabel: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'PIN input with label for better context.',
      },
    },
  },
  render: args => ({
    props: args,
    template: `
      <div class="flex flex-col gap-3">
        <label class="text-sm font-medium text-ds-text-primary">Enter your PIN</label>
        <cashly-pin-input
          [length]="length"
          [type]="type"
          [disabled]="disabled"
          [hasError]="hasError"
        ></cashly-pin-input>
        <p class="text-xs text-ds-text-secondary">Enter the 4-digit code sent to your device</p>
      </div>
    `,
  }),
};

export const InteractiveDemo: Story = {
  args: {
    length: 4,
    type: 'numeric',
    disabled: false,
    hasError: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive demo showing complete event handling.',
      },
    },
  },
  render: args => ({
    props: {
      ...args,
      value: '',
      onComplete: (pin: string) => {
        console.log('PIN Complete:', pin);
      },
    },
    template: `
      <div class="flex flex-col gap-4">
        <cashly-pin-input
          [length]="length"
          [type]="type"
          [disabled]="disabled"
          [hasError]="hasError"
          (complete)="onComplete($event)"
        ></cashly-pin-input>
        <div class="text-sm text-ds-text-secondary">
          <p>Try:</p>
          <ul class="list-disc list-inside mt-1">
            <li>Typing digits</li>
            <li>Using arrow keys to navigate</li>
            <li>Backspace to delete</li>
            <li>Paste a 4-digit code</li>
          </ul>
        </div>
      </div>
    `,
  }),
};
