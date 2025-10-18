import type { Meta, StoryObj } from '@storybook/angular';
import { BreadcrumbComponent } from './breadcrumb';

const meta: Meta<BreadcrumbComponent> = {
  title: 'Cashly/Breadcrumb',
  component: BreadcrumbComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Breadcrumb Component

Minimalist breadcrumb navigation component to display current location hierarchy.

## Usage

\`\`\`html
<cashly-breadcrumb
  [items]="breadcrumbItems"
  separator="chevron">
</cashly-breadcrumb>
\`\`\`

\`\`\`typescript
breadcrumbItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Details', active: true }
];
\`\`\`

## Features

- **Separators**: Chevron (›), Slash (/), Dot (•)
- **Items**: Support for links and active element
- **Navigation**: Easy navigation through site hierarchy
- **Accessibility**: Semantic structure for screen readers

## Design

Minimalist design focused on clarity and ease of navigation.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      control: { type: 'object' },
      description: 'Array of breadcrumb items',
    },
    separator: {
      control: { type: 'select' },
      options: ['slash', 'chevron', 'dot'],
      description: 'Type of separator between items',
    },
  },
};

export default meta;
type Story = StoryObj<BreadcrumbComponent>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Details', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default breadcrumb with chevron separator.',
      },
    },
  },
};

export const WithSlashSeparator: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Categories', href: '/categories' },
      { label: 'Electronics', href: '/categories/electronics' },
      { label: 'Computers', active: true },
    ],
    separator: 'slash',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with slash separator (/).',
      },
    },
  },
};

export const WithDotSeparator: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Settings', href: '/dashboard/settings' },
      { label: 'Profile', active: true },
    ],
    separator: 'dot',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with dot separator (•).',
      },
    },
  },
};

export const TwoLevels: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'About', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Simple breadcrumb with two levels.',
      },
    },
  },
};

export const DeepNavigation: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Shop', href: '/shop' },
      { label: 'Categories', href: '/shop/categories' },
      { label: 'Clothing', href: '/shop/categories/clothing' },
      { label: 'Men', href: '/shop/categories/clothing/men' },
      { label: 'T-Shirts', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb with deep multi-level navigation.',
      },
    },
  },
};

export const WithoutLinks: Story = {
  args: {
    items: [
      { label: 'Step 1' },
      { label: 'Step 2' },
      { label: 'Step 3', active: true },
    ],
    separator: 'chevron',
  },
  parameters: {
    docs: {
      description: {
        story: 'Breadcrumb without links, useful for process indicators.',
      },
    },
  },
};
