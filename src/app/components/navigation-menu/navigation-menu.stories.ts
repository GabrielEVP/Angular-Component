import type { Meta, StoryObj } from '@storybook/angular';
import { NavigationMenuComponent } from './navigation-menu';

const meta: Meta<NavigationMenuComponent> = {
  title: 'Cashly/NavigationMenu',
  component: NavigationMenuComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly NavigationMenu Component

A multi-level navigation menu with support for nested items.

## Usage

\`\`\`html
<cashly-navigation-menu
  [items]="navItems"
  [(selectedValue)]="currentPage"
  (itemSelected)="onNavigate($event)"
></cashly-navigation-menu>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
  },
};

export default meta;
type Story = StoryObj<NavigationMenuComponent>;

export const Default: Story = {
  args: {
    orientation: 'horizontal',
    selectedValue: 'home',
  },
  render: args => ({
    props: {
      ...args,
      navItems: [
        { label: 'Home', value: 'home', icon: '🏠' },
        { label: 'About', value: 'about', icon: 'ℹ️' },
        { label: 'Services', value: 'services', icon: '💼' },
        { label: 'Contact', value: 'contact', icon: '📧' },
      ],
    },
    template: `
      <div class="bg-ds-bg-secondary p-8 rounded-lg">
        <cashly-navigation-menu
          [items]="navItems"
          [selectedValue]="selectedValue"
          [orientation]="orientation"
        ></cashly-navigation-menu>
      </div>
    `,
  }),
};

export const WithSubmenu: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      navItems: [
        { label: 'Home', value: 'home', icon: '🏠' },
        {
          label: 'Products',
          value: 'products',
          icon: '📦',
          children: [
            { label: 'Product A', value: 'product-a' },
            { label: 'Product B', value: 'product-b' },
            { label: 'Product C', value: 'product-c' },
          ],
        },
        {
          label: 'Services',
          value: 'services',
          icon: '💼',
          children: [
            { label: 'Consulting', value: 'consulting' },
            { label: 'Development', value: 'development' },
            { label: 'Support', value: 'support' },
          ],
        },
        { label: 'Contact', value: 'contact', icon: '📧' },
      ],
    },
    template: `
      <div class="bg-ds-bg-secondary p-8 rounded-lg">
        <cashly-navigation-menu
          [items]="navItems"
          [selectedValue]="selectedValue"
          [orientation]="orientation"
        ></cashly-navigation-menu>
      </div>
    `,
  }),
};

export const VerticalOrientation: Story = {
  args: {
    ...Default.args,
    orientation: 'vertical',
  },
  render: args => ({
    props: {
      ...args,
      navItems: [
        { label: 'Dashboard', value: 'dashboard', icon: '📊' },
        { label: 'Analytics', value: 'analytics', icon: '📈' },
        {
          label: 'Reports',
          value: 'reports',
          icon: '📄',
          children: [
            { label: 'Sales Report', value: 'sales' },
            { label: 'User Report', value: 'users' },
            { label: 'Revenue Report', value: 'revenue' },
          ],
        },
        { label: 'Settings', value: 'settings', icon: '⚙️' },
      ],
    },
    template: `
      <div class="bg-ds-bg-secondary p-8 rounded-lg max-w-xs">
        <cashly-navigation-menu
          [items]="navItems"
          [selectedValue]="selectedValue"
          [orientation]="orientation"
        ></cashly-navigation-menu>
      </div>
    `,
  }),
};

export const WithDisabledItems: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      navItems: [
        { label: 'Home', value: 'home', icon: '🏠' },
        { label: 'Products', value: 'products', icon: '📦', disabled: true },
        { label: 'Services', value: 'services', icon: '💼' },
        { label: 'Contact', value: 'contact', icon: '📧', disabled: true },
      ],
    },
    template: `
      <div class="bg-ds-bg-secondary p-8 rounded-lg">
        <cashly-navigation-menu
          [items]="navItems"
          [selectedValue]="selectedValue"
          [orientation]="orientation"
        ></cashly-navigation-menu>
      </div>
    `,
  }),
};

export const FullExample: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      navItems: [
        { label: 'Home', value: 'home', icon: '🏠' },
        {
          label: 'Products',
          value: 'products',
          icon: '📦',
          children: [
            { label: 'Electronics', value: 'electronics', icon: '💻' },
            { label: 'Clothing', value: 'clothing', icon: '👕' },
            { label: 'Books', value: 'books', icon: '📚' },
            { label: 'Toys', value: 'toys', icon: '🎮' },
          ],
        },
        {
          label: 'Company',
          value: 'company',
          icon: '🏢',
          children: [
            { label: 'About Us', value: 'about' },
            { label: 'Team', value: 'team' },
            { label: 'Careers', value: 'careers' },
            { label: 'Press', value: 'press', disabled: true },
          ],
        },
        { label: 'Blog', value: 'blog', icon: '📝' },
        { label: 'Contact', value: 'contact', icon: '📧' },
      ],
    },
    template: `
      <div class="min-h-screen bg-ds-bg-secondary">
        <header class="bg-ds-bg-primary border-b border-ds-border px-8 py-4">
          <div class="flex items-center justify-between">
            <div class="text-2xl font-bold text-ds-text-primary">Logo</div>
            <cashly-navigation-menu
              [items]="navItems"
              [selectedValue]="selectedValue"
              [orientation]="orientation"
            ></cashly-navigation-menu>
          </div>
        </header>
        <main class="p-8">
          <h1 class="text-3xl font-bold text-ds-text-primary mb-4">Welcome</h1>
          <p class="text-ds-text-secondary">
            This is a full navigation example. Hover over items with children to see submenus.
          </p>
        </main>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      navItems: [
        { label: 'Home', value: 'home', icon: '🏠' },
        {
          label: 'Products',
          value: 'products',
          icon: '📦',
          children: [
            { label: 'Product A', value: 'product-a' },
            { label: 'Product B', value: 'product-b' },
          ],
        },
        { label: 'Services', value: 'services', icon: '💼' },
        { label: 'Contact', value: 'contact', icon: '📧' },
      ],
    },
    template: `
      <div class="dark">
        <div class="bg-ds-bg-secondary p-8 rounded-lg">
          <cashly-navigation-menu
            [items]="navItems"
            [selectedValue]="selectedValue"
            [orientation]="orientation"
          ></cashly-navigation-menu>
        </div>
      </div>
    `,
  }),
};
