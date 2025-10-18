import type { Meta, StoryObj } from '@storybook/angular';
import { MenuComponent, MenuItem } from './menu';

const meta: Meta<MenuComponent> = {
  title: 'Cashly/Menu',
  component: MenuComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Menu Component

A minimalist menu component with support for icons, disabled items, and separators, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-menu
  [items]="menuItems"
  activeItemId="item1">
</cashly-menu>
\`\`\`

## Features

- **Items**: Dynamic menu items with labels
- **Icons**: Optional icon support for items
- **States**: Active, Disabled
- **Separators**: Visual separators between items
- **Click Events**: Emits events on item selection

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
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
    activeItemId: {
      control: { type: 'text' },
      description: 'ID of the active menu item',
    },
  },
};

export default meta;
type Story = StoryObj<MenuComponent>;

const defaultItems: MenuItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'profile', label: 'Profile', icon: 'user' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const Default: Story = {
  args: {
    items: defaultItems,
    activeItemId: 'home',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default menu with active item.',
      },
    },
  },
};

export const WithSeparator: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home', icon: 'home' },
      { id: 'profile', label: 'Profile', icon: 'user' },
      { id: 'sep1', label: '', separator: true },
      { id: 'settings', label: 'Settings', icon: 'settings' },
      { id: 'logout', label: 'Logout', icon: 'logout' },
    ],
    activeItemId: 'home',
  },
  parameters: {
    docs: {
      description: {
        story: 'Menu with separator dividing items.',
      },
    },
  },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home', icon: 'home' },
      { id: 'profile', label: 'Profile', icon: 'user', disabled: true },
      { id: 'settings', label: 'Settings', icon: 'settings' },
    ],
    activeItemId: 'home',
  },
  parameters: {
    docs: {
      description: {
        story: 'Menu with disabled item.',
      },
    },
  },
};

export const WithoutIcons: Story = {
  args: {
    items: [
      { id: 'home', label: 'Home' },
      { id: 'profile', label: 'Profile' },
      { id: 'settings', label: 'Settings' },
    ],
    activeItemId: 'home',
  },
  parameters: {
    docs: {
      description: {
        story: 'Menu without icons.',
      },
    },
  },
};

export const LongMenu: Story = {
  args: {
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { id: 'analytics', label: 'Analytics', icon: 'chart' },
      { id: 'reports', label: 'Reports', icon: 'document' },
      { id: 'sep1', label: '', separator: true },
      { id: 'users', label: 'Users', icon: 'users' },
      { id: 'teams', label: 'Teams', icon: 'team' },
      { id: 'sep2', label: '', separator: true },
      { id: 'settings', label: 'Settings', icon: 'settings' },
      { id: 'help', label: 'Help', icon: 'help' },
    ],
    activeItemId: 'dashboard',
  },
  parameters: {
    docs: {
      description: {
        story: 'Menu with multiple items and separators.',
      },
    },
  },
};
