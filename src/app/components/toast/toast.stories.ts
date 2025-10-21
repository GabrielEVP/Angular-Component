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

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-4 bg-ds-bg-secondary min-h-screen">
        <h2 class="text-2xl font-bold text-ds-text-primary mb-6">Toast Variants</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Default</h3>
            <cashly-toast
              title="Notification"
              message="This is a default notification message"
              variant="default"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Success</h3>
            <cashly-toast
              title="Success"
              message="Your changes have been saved successfully"
              variant="success"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Error</h3>
            <cashly-toast
              title="Error"
              message="An error occurred while processing your request"
              variant="error"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Warning</h3>
            <cashly-toast
              title="Warning"
              message="Please review your information before proceeding"
              variant="warning"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>
        </div>
      </div>
    `,
  }),
};

export const AllPositions: Story = {
  render: () => ({
    template: `
      <div class="relative w-full h-screen bg-ds-bg-secondary">
        <div class="absolute inset-0 flex items-center justify-center">
          <p class="text-ds-text-secondary">Toasts positioned at all corners</p>
        </div>

        <cashly-toast
          title="Top Right"
          message="Positioned at top right"
          variant="default"
          position="top-right"
          [autoDismiss]="false"
          [visible]="true">
        </cashly-toast>

        <cashly-toast
          title="Top Left"
          message="Positioned at top left"
          variant="success"
          position="top-left"
          [autoDismiss]="false"
          [visible]="true">
        </cashly-toast>

        <cashly-toast
          title="Bottom Right"
          message="Positioned at bottom right"
          variant="warning"
          position="bottom-right"
          [autoDismiss]="false"
          [visible]="true">
        </cashly-toast>

        <cashly-toast
          title="Bottom Left"
          message="Positioned at bottom left"
          variant="error"
          position="bottom-left"
          [autoDismiss]="false"
          [visible]="true">
        </cashly-toast>
      </div>
    `,
  }),
};

export const WithoutTitleShowcase: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-4 bg-ds-bg-secondary">
        <h2 class="text-2xl font-bold text-ds-text-primary mb-6">Toasts Without Titles</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <cashly-toast
            message="Changes saved successfully"
            variant="success"
            position="top-right"
            [autoDismiss]="false"
            [visible]="true">
          </cashly-toast>

          <cashly-toast
            message="Failed to save changes"
            variant="error"
            position="top-right"
            [autoDismiss]="false"
            [visible]="true">
          </cashly-toast>

          <cashly-toast
            message="Connection will be lost in 30 seconds"
            variant="warning"
            position="top-right"
            [autoDismiss]="false"
            [visible]="true">
          </cashly-toast>

          <cashly-toast
            message="You have 3 new messages"
            variant="default"
            position="top-right"
            [autoDismiss]="false"
            [visible]="true">
          </cashly-toast>
        </div>
      </div>
    `,
  }),
};

export const RealWorldExamples: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-6 bg-ds-bg-secondary min-h-screen">
        <h2 class="text-2xl font-bold text-ds-text-primary mb-6">Real-World Examples</h2>

        <div class="space-y-4">
          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">File Upload Success</h3>
            <cashly-toast
              title="Upload Complete"
              message="document.pdf (2.4 MB) has been uploaded successfully"
              variant="success"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Authentication Error</h3>
            <cashly-toast
              title="Authentication Failed"
              message="Invalid credentials. Please check your username and password."
              variant="error"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Session Warning</h3>
            <cashly-toast
              title="Session Expiring"
              message="Your session will expire in 5 minutes. Save your work."
              variant="warning"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">New Message</h3>
            <cashly-toast
              title="New Message from John Doe"
              message="Hey! Are you available for a quick call?"
              variant="default"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>

          <div>
            <h3 class="text-sm font-semibold text-ds-text-secondary mb-2">Payment Successful</h3>
            <cashly-toast
              title="Payment Processed"
              message="$249.99 has been charged to your card ending in 4242"
              variant="success"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>
        </div>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  render: () => ({
    template: `
      <div class="dark">
        <div class="p-8 space-y-4 bg-ds-bg-primary min-h-screen">
          <h2 class="text-2xl font-bold text-ds-text-primary mb-6">Dark Mode Toasts</h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <cashly-toast
              title="Notification"
              message="This is a default notification in dark mode"
              variant="default"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>

            <cashly-toast
              title="Success"
              message="Operation completed successfully"
              variant="success"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>

            <cashly-toast
              title="Error"
              message="Something went wrong"
              variant="error"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>

            <cashly-toast
              title="Warning"
              message="Please be careful"
              variant="warning"
              position="top-right"
              [autoDismiss]="false"
              [visible]="true">
            </cashly-toast>
          </div>
        </div>
      </div>
    `,
  }),
};
