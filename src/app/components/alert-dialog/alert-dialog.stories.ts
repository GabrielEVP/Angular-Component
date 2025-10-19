import type { Meta, StoryObj } from '@storybook/angular';
import { AlertDialogComponent } from './alert-dialog';

const meta: Meta<AlertDialogComponent> = {
  title: 'Cashly/AlertDialog',
  component: AlertDialogComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Alert Dialog Component

A modal dialog component for confirmations and important alerts.

## Usage

\`\`\`html
<cashly-alert-dialog
  [(isOpen)]="isOpen"
  title="Confirm action"
  description="Are you sure you want to continue?"
  (onConfirm)="handleConfirm()"
  (onCancel)="handleCancel()">
</cashly-alert-dialog>
\`\`\`

## Features

- **Variants**: Default, Destructive
- **Customizable**: Customizable titles, descriptions and button texts
- **Events**: Callbacks for confirm and cancel
- **Backdrop**: Click outside dialog to close

## Design

Clean modal design with backdrop and smooth animations.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: { type: 'boolean' },
      description: 'Dialog open state',
    },
    title: {
      control: { type: 'text' },
      description: 'Dialog title',
    },
    description: {
      control: { type: 'text' },
      description: 'Dialog description',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'destructive'],
      description: 'Dialog variant',
    },
    cancelText: {
      control: { type: 'text' },
      description: 'Cancel button text',
    },
    confirmText: {
      control: { type: 'text' },
      description: 'Confirm button text',
    },
  },
};

export default meta;
type Story = StoryObj<AlertDialogComponent>;

export const Default: Story = {
  args: {
    isOpen: true,
    title: 'Confirm action',
    description: 'Are you sure you want to continue with this action?',
    variant: 'default',
    cancelText: 'Cancel',
    confirmText: 'Confirm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Standard confirmation dialog.',
      },
    },
  },
};

export const Destructive: Story = {
  args: {
    isOpen: true,
    title: 'Delete item',
    description:
      'This action cannot be undone. Are you sure you want to delete this item?',
    variant: 'destructive',
    cancelText: 'Cancel',
    confirmText: 'Delete',
  },
  parameters: {
    docs: {
      description: {
        story: 'Dialog for destructive actions with red button.',
      },
    },
  },
};

export const WithoutDescription: Story = {
  args: {
    isOpen: true,
    title: 'Continue?',
    description: '',
    variant: 'default',
    cancelText: 'No',
    confirmText: 'Yes',
  },
  parameters: {
    docs: {
      description: {
        story: 'Dialog with only title, no description.',
      },
    },
  },
};

export const CustomButtons: Story = {
  args: {
    isOpen: true,
    title: 'Save changes',
    description: 'Do you want to save changes before leaving?',
    variant: 'default',
    cancelText: "Don't save",
    confirmText: 'Save',
  },
  parameters: {
    docs: {
      description: {
        story: 'Dialog with custom button texts.',
      },
    },
  },
};
