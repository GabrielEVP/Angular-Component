import type { Meta, StoryObj } from '@storybook/angular';
import { DropdownComponent } from './dropdown';

const meta: Meta<DropdownComponent> = {
  title: 'Cashly/Dropdown',
  component: DropdownComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Dropdown Component

Minimalist dropdown menu component for displaying contextual options and actions.

## Usage

\`\`\`html
<cashly-dropdown
  [items]="menuItems"
  triggerText="Options"
  position="right"
  (itemClick)="handleItemClick($event)">
</cashly-dropdown>
\`\`\`

\`\`\`typescript
menuItems = [
  { label: 'Edit', value: 'edit', icon: '✏️' },
  { label: 'Delete', value: 'delete', icon: '🗑️', danger: true },
  { separator: true },
  { label: 'Settings', value: 'settings' }
];
\`\`\`

## Features

- **Positions**: Left, Right
- **Items**: Support for icons, disabled states, separators
- **Dangerous actions**: Special styling for destructive actions
- **States**: Normal, Disabled
- **Events**: Emits event on item click

## Design

Minimalist design focused on clarity and ease of use.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: { type: 'object' },
      description: 'Array of menu items',
    },
    triggerText: {
      control: { type: 'text' },
      description: 'Trigger button text',
    },
    position: {
      control: { type: 'select' },
      options: ['left', 'right'],
      description: 'Dropdown menu position',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
  },
};

export default meta;
type Story = StoryObj<DropdownComponent>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Profile', value: 'profile' },
      { label: 'Settings', value: 'settings' },
      { label: 'Logout', value: 'logout' },
    ],
    triggerText: 'Menu',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic dropdown with simple options.',
      },
    },
  },
};

export const WithIcons: Story = {
  args: {
    items: [
      { label: 'Edit', value: 'edit', icon: '✏️' },
      { label: 'Duplicate', value: 'duplicate', icon: '📋' },
      { label: 'Share', value: 'share', icon: '🔗' },
      { label: 'Delete', value: 'delete', icon: '🗑️' },
    ],
    triggerText: 'Actions',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with icons on each option.',
      },
    },
  },
};

export const WithSeparators: Story = {
  args: {
    items: [
      { label: 'New file', value: 'new-file' },
      { label: 'New folder', value: 'new-folder' },
      { separator: true },
      { label: 'Open', value: 'open' },
      { label: 'Save', value: 'save' },
      { separator: true },
      { label: 'Exit', value: 'exit' },
    ],
    triggerText: 'File',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with separators to group related options.',
      },
    },
  },
};

export const WithDisabledItems: Story = {
  args: {
    items: [
      { label: 'Cut', value: 'cut', disabled: true },
      { label: 'Copy', value: 'copy' },
      { label: 'Paste', value: 'paste', disabled: true },
      { separator: true },
      { label: 'Select all', value: 'select-all' },
    ],
    triggerText: 'Edit',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with some disabled options.',
      },
    },
  },
};

export const WithDangerAction: Story = {
  args: {
    items: [
      { label: 'View details', value: 'view' },
      { label: 'Edit', value: 'edit' },
      { separator: true },
      {
        label: 'Delete permanently',
        value: 'delete',
        icon: '⚠️',
        danger: true,
      },
    ],
    triggerText: 'Options',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with dangerous action highlighted in red.',
      },
    },
  },
};

export const PositionLeft: Story = {
  args: {
    items: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
      { label: 'Option 3', value: '3' },
    ],
    triggerText: 'Menu',
    position: 'left',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown aligned to the left.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    items: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
    triggerText: 'Disabled',
    position: 'right',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown in disabled state.',
      },
    },
  },
};

export const UserMenu: Story = {
  args: {
    items: [
      { label: 'My account', value: 'account', icon: '👤' },
      { label: 'Settings', value: 'settings', icon: '⚙️' },
      { separator: true },
      { label: 'Help', value: 'help', icon: '❓' },
      { label: 'Logout', value: 'logout', icon: '🚪' },
    ],
    triggerText: 'User',
    position: 'right',
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete user menu example.',
      },
    },
  },
};
