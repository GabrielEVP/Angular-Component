import type { Meta, StoryObj } from '@storybook/angular';
import { DialogComponent } from './dialog';

const meta: Meta<DialogComponent> = {
  title: 'Cashly/Dialog',
  component: DialogComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Dialog Component

A modal dialog component for displaying content in an overlay.

## Usage

\`\`\`html
<cashly-dialog
  [(open)]="isOpen"
  [size]="'md'"
  [showClose]="true"
>
  <div class="p-6">
    <h2 id="dialog-title" class="text-xl font-semibold mb-4">Dialog Title</h2>
    <p id="dialog-content">Dialog content goes here.</p>
  </div>
</cashly-dialog>
\`\`\`

## Features

- **Modal Overlay**: Full-screen backdrop with customizable opacity
- **Size Variants**: Small, medium, large, extra large, and full
- **Position Control**: Center, top, or bottom alignment
- **Close Options**: Close button, backdrop click, and Escape key
- **Body Scroll Lock**: Prevents body scrolling when open
- **Accessibility**: ARIA attributes and focus management
- **Animations**: Smooth transitions for open/close
- **Content Projection**: Flexible content structure
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`open\`: Dialog open state (default: false)
- \`size\`: Size variant - 'sm', 'md', 'lg', 'xl', 'full' (default: 'md')
- \`position\`: Position - 'center', 'top', 'bottom' (default: 'center')
- \`showClose\`: Show close button (default: true)
- \`closeOnBackdropClick\`: Close on backdrop click (default: true)
- \`closeOnEscape\`: Close on Escape key (default: true)
- \`preventBodyScroll\`: Lock body scroll when open (default: true)
- \`backdropOpacity\`: Backdrop opacity 0-100 (default: 50)
- \`ariaLabelledBy\`: ID of title element
- \`ariaDescribedBy\`: ID of description element

## Outputs

- \`openChange\`: Emitted when open state changes
- \`closed\`: Emitted when dialog closes
- \`backdropClick\`: Emitted when backdrop is clicked
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
      description: 'Size of the dialog',
    },
    position: {
      control: 'select',
      options: ['center', 'top', 'bottom'],
      description: 'Position of the dialog',
    },
  },
};

export default meta;
type Story = StoryObj<DialogComponent>;

export const Default: Story = {
  args: {
    open: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">Dialog Title</h2>
          <p class="text-ds-text-secondary">This is a simple dialog with default settings.</p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default dialog with medium size and center position.',
      },
    },
  },
};

export const WithContent: Story = {
  args: {
    open: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open">
        <div class="p-6">
          <h2 id="dialog-title" class="text-2xl font-bold text-ds-text-primary mb-4">
            Welcome to Cashly
          </h2>
          <p id="dialog-description" class="text-ds-text-secondary mb-6">
            This is a more detailed dialog with a title, description, and action buttons.
            You can customize the content as needed.
          </p>
          <div class="flex gap-3 justify-end">
            <button class="px-4 py-2 rounded-md border border-ds-border text-ds-text-primary hover:bg-ds-hover transition-colors">
              Cancel
            </button>
            <button class="px-4 py-2 rounded-md bg-ds-primary text-ds-bg-primary hover:opacity-90 transition-opacity">
              Confirm
            </button>
          </div>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog with title, description, and action buttons.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    open: true,
    size: 'sm',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [size]="size">
        <div class="p-6">
          <h2 class="text-lg font-semibold text-ds-text-primary mb-2">Small Dialog</h2>
          <p class="text-sm text-ds-text-secondary">This is a small dialog.</p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Small size dialog.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    open: true,
    size: 'lg',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [size]="size">
        <div class="p-6">
          <h2 class="text-2xl font-bold text-ds-text-primary mb-4">Large Dialog</h2>
          <p class="text-ds-text-secondary mb-4">
            This is a large dialog with more space for content. Perfect for forms or detailed information.
          </p>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-2">Name</label>
              <input type="text" class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary" />
            </div>
            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-2">Email</label>
              <input type="email" class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary" />
            </div>
          </div>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Large size dialog with form content.',
      },
    },
  },
};

export const ExtraLarge: Story = {
  args: {
    open: true,
    size: 'xl',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [size]="size">
        <div class="p-8">
          <h2 class="text-3xl font-bold text-ds-text-primary mb-6">Extra Large Dialog</h2>
          <p class="text-ds-text-secondary mb-6">
            This extra large dialog provides maximum space for complex content.
          </p>
          <div class="grid grid-cols-2 gap-6">
            <div>
              <h3 class="font-semibold text-ds-text-primary mb-3">Column 1</h3>
              <p class="text-sm text-ds-text-secondary">Content for the first column.</p>
            </div>
            <div>
              <h3 class="font-semibold text-ds-text-primary mb-3">Column 2</h3>
              <p class="text-sm text-ds-text-secondary">Content for the second column.</p>
            </div>
          </div>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Extra large size dialog with two-column layout.',
      },
    },
  },
};

export const FullSize: Story = {
  args: {
    open: true,
    size: 'full',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [size]="size">
        <div class="p-8">
          <h2 class="text-3xl font-bold text-ds-text-primary mb-6">Full Size Dialog</h2>
          <p class="text-ds-text-secondary mb-6">
            This dialog uses almost the full viewport width for maximum content space.
          </p>
          <div class="h-96 border border-ds-border rounded-lg flex items-center justify-center text-ds-text-secondary">
            Large content area
          </div>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Full size dialog for maximum content space.',
      },
    },
  },
};

export const TopPosition: Story = {
  args: {
    open: true,
    position: 'top',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [position]="position">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">Top Position</h2>
          <p class="text-ds-text-secondary">This dialog is aligned to the top of the viewport.</p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog positioned at the top of the viewport.',
      },
    },
  },
};

export const BottomPosition: Story = {
  args: {
    open: true,
    position: 'bottom',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [position]="position">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">Bottom Position</h2>
          <p class="text-ds-text-secondary">This dialog is aligned to the bottom of the viewport.</p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog positioned at the bottom of the viewport.',
      },
    },
  },
};

export const NoCloseButton: Story = {
  args: {
    open: true,
    showClose: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [showClose]="showClose">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">No Close Button</h2>
          <p class="text-ds-text-secondary mb-4">
            This dialog has no close button. User must use Escape or backdrop click.
          </p>
          <button class="px-4 py-2 rounded-md bg-ds-primary text-ds-bg-primary hover:opacity-90">
            Custom Close Action
          </button>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog without close button.',
      },
    },
  },
};

export const NoBackdropClose: Story = {
  args: {
    open: true,
    closeOnBackdropClick: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [closeOnBackdropClick]="closeOnBackdropClick">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">No Backdrop Close</h2>
          <p class="text-ds-text-secondary">
            Clicking the backdrop will not close this dialog. Use the close button or Escape key.
          </p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog that does not close on backdrop click.',
      },
    },
  },
};

export const CustomBackdrop: Story = {
  args: {
    open: true,
    backdropOpacity: 75,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [backdropOpacity]="backdropOpacity">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">Custom Backdrop</h2>
          <p class="text-ds-text-secondary">This dialog has a darker backdrop with 75% opacity.</p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog with custom backdrop opacity.',
      },
    },
  },
};

export const FormDialog: Story = {
  args: {
    open: true,
    size: 'lg',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open" [size]="size">
        <div class="p-6">
          <h2 class="text-2xl font-bold text-ds-text-primary mb-6">Create Account</h2>
          
          <form class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-2">
                Full Name <span class="text-ds-error">*</span>
              </label>
              <input
                type="text"
                required
                class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary focus:ring-2 focus:ring-ds-primary focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-2">
                Email <span class="text-ds-error">*</span>
              </label>
              <input
                type="email"
                required
                class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary focus:ring-2 focus:ring-ds-primary focus:outline-none"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-2">
                Password <span class="text-ds-error">*</span>
              </label>
              <input
                type="password"
                required
                class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary focus:ring-2 focus:ring-ds-primary focus:outline-none"
              />
            </div>

            <div class="flex gap-3 justify-end pt-4">
              <button
                type="button"
                class="px-4 py-2 rounded-md border border-ds-border text-ds-text-primary hover:bg-ds-hover transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 rounded-md bg-ds-primary text-ds-bg-primary hover:opacity-90 transition-opacity"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Dialog with form for user registration.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    open: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-dialog [open]="open">
        <div class="p-6">
          <h2 class="text-xl font-semibold text-ds-text-primary mb-4">Dark Mode Dialog</h2>
          <p class="text-ds-text-secondary">This dialog adapts to dark mode automatically.</p>
        </div>
      </cashly-dialog>
    `,
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Dialog component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark">${story}</div>`,
    }),
  ],
};
