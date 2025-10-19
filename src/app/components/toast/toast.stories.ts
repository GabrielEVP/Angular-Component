import type { Meta, StoryObj } from '@storybook/angular';
import { ToastComponent } from './toast';

const meta: Meta<ToastComponent> = {
  title: 'Cashly/Toast',
  component: ToastComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Toast Component

A minimalist toast notification component with multiple variants and positions, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-toast
  title="Success"
  message="Your changes have been saved"
  variant="success"
  position="top-right"
  [autoDismiss]="true"
  [duration]="3000"
  (dismiss)="onDismiss()">
</cashly-toast>
\`\`\`

## Features

- **Variants**: Default, Success, Error, Warning
- **Positions**: Top-right, Top-left, Bottom-right, Bottom-left
- **Auto Dismiss**: Configurable auto-dismiss with custom duration
- **Icons**: Variant-specific icons
- **Events**: Emits dismiss events
- **Closable**: Manual close button

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: { type: 'text' },
      description: 'Toast message',
    },
    title: {
      control: { type: 'text' },
      description: 'Toast title',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'success', 'error', 'warning'],
      description: 'Toast variant',
    },
    position: {
      control: { type: 'select' },
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
      description: 'Toast position',
    },
    autoDismiss: {
      control: { type: 'boolean' },
      description: 'Auto dismiss toast',
    },
    duration: {
      control: { type: 'number' },
      description: 'Auto dismiss duration in ms',
    },
    visible: {
      control: { type: 'boolean' },
      description: 'Toast visibility',
    },
  },
};

export default meta;
type Story = StoryObj<ToastComponent>;

export const Default: Story = {
  args: {
    title: 'Notification',
    message: 'This is a default notification message',
    variant: 'default',
    position: 'top-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default toast notification.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    title: 'Success',
    message: 'Your changes have been saved successfully',
    variant: 'success',
    position: 'top-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Success toast notification.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    title: 'Error',
    message: 'An error occurred while processing your request',
    variant: 'error',
    position: 'top-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Error toast notification.',
      },
    },
  },
};

export const Warning: Story = {
  args: {
    title: 'Warning',
    message: 'Please review your information before proceeding',
    variant: 'warning',
    position: 'top-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Warning toast notification.',
      },
    },
  },
};

export const TopLeft: Story = {
  args: {
    title: 'Top Left',
    message: 'Toast positioned at top left',
    variant: 'default',
    position: 'top-left',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned at top left corner.',
      },
    },
  },
};

export const BottomRight: Story = {
  args: {
    title: 'Bottom Right',
    message: 'Toast positioned at bottom right',
    variant: 'default',
    position: 'bottom-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned at bottom right corner.',
      },
    },
  },
};

export const BottomLeft: Story = {
  args: {
    title: 'Bottom Left',
    message: 'Toast positioned at bottom left',
    variant: 'default',
    position: 'bottom-left',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned at bottom left corner.',
      },
    },
  },
};

export const WithoutTitle: Story = {
  args: {
    title: '',
    message: 'This toast has no title',
    variant: 'default',
    position: 'top-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Toast without title.',
      },
    },
  },
};

export const LongMessage: Story = {
  args: {
    title: 'Information',
    message:
      'This is a much longer message that demonstrates how the toast component handles extended content. It should wrap properly and maintain readability.',
    variant: 'default',
    position: 'top-right',
    autoDismiss: false,
    duration: 3000,
    visible: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Toast with long message content.',
      },
    },
  },
};
