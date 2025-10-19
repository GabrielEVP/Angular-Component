import type { Meta, StoryObj } from '@storybook/angular';
import { SidebarComponent } from './sidebar';

const meta: Meta<SidebarComponent> = {
  title: 'Cashly/Sidebar',
  component: SidebarComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Sidebar Component

A flexible sidebar navigation component with collapse and overlay modes.

## Usage

\`\`\`html
<cashly-sidebar [open]="true" [position]="'left'">
  <nav class="p-4">
    <ul class="space-y-2">
      <li><a href="#">Dashboard</a></li>
      <li><a href="#">Settings</a></li>
    </ul>
  </nav>
</cashly-sidebar>
\`\`\`

## Features

- **Position Control**: Left or right side placement
- **Collapsible**: Minimize to icon-only mode
- **Overlay Mode**: Modal overlay on mobile
- **Custom Width**: Configurable sidebar width
- **Variants**: Default and elevated styles
- **Fixed/Relative**: Control positioning mode
- **Accessibility**: ARIA attributes
- **Theme Support**: Light/dark mode
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<SidebarComponent>;

export const Default: Story = {
  args: {
    open: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen flex">
        <cashly-sidebar [open]="open">
          <div class="p-6">
            <h2 class="text-lg font-bold text-ds-text-primary mb-6">Navigation</h2>
            <nav>
              <ul class="space-y-2">
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Dashboard</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Projects</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Team</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Settings</a></li>
              </ul>
            </nav>
          </div>
        </cashly-sidebar>
        <main class="flex-1 p-8 bg-ds-bg-secondary">
          <h1 class="text-2xl font-bold text-ds-text-primary">Main Content</h1>
          <p class="text-ds-text-secondary mt-4">Content area next to sidebar.</p>
        </main>
      </div>
    `,
  }),
};

export const RightPosition: Story = {
  args: {
    open: true,
    position: 'right',
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen flex">
        <main class="flex-1 p-8 bg-ds-bg-secondary">
          <h1 class="text-2xl font-bold text-ds-text-primary">Main Content</h1>
          <p class="text-ds-text-secondary mt-4">Sidebar on the right side.</p>
        </main>
        <cashly-sidebar [open]="open" [position]="position">
          <div class="p-6">
            <h2 class="text-lg font-bold text-ds-text-primary mb-6">Right Sidebar</h2>
            <nav>
              <ul class="space-y-2">
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Info</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Help</a></li>
              </ul>
            </nav>
          </div>
        </cashly-sidebar>
      </div>
    `,
  }),
};

export const Collapsed: Story = {
  args: {
    open: true,
    collapsed: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen flex">
        <cashly-sidebar [open]="open" [collapsed]="collapsed">
          <div class="p-2">
            <div class="space-y-4">
              <button class="w-full p-2 rounded hover:bg-ds-hover">
                <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
              </button>
              <button class="w-full p-2 rounded hover:bg-ds-hover">
                <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </button>
            </div>
          </div>
        </cashly-sidebar>
        <main class="flex-1 p-8 bg-ds-bg-secondary">
          <h1 class="text-2xl font-bold text-ds-text-primary">Collapsed Sidebar</h1>
          <p class="text-ds-text-secondary mt-4">Icon-only navigation mode.</p>
        </main>
      </div>
    `,
  }),
};

export const WithOverlay: Story = {
  args: {
    open: true,
    overlay: true,
    fixed: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen">
        <cashly-sidebar [open]="open" [overlay]="overlay" [fixed]="fixed">
          <div class="p-6">
            <h2 class="text-lg font-bold text-ds-text-primary mb-6">Mobile Menu</h2>
            <nav>
              <ul class="space-y-2">
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Home</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">About</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Contact</a></li>
              </ul>
            </nav>
          </div>
        </cashly-sidebar>
        <main class="p-8 bg-ds-bg-secondary">
          <h1 class="text-2xl font-bold text-ds-text-primary">Overlay Mode</h1>
          <p class="text-ds-text-secondary mt-4">Sidebar with dark overlay backdrop.</p>
        </main>
      </div>
    `,
  }),
};

export const Elevated: Story = {
  args: {
    open: true,
    variant: 'elevated',
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen flex bg-ds-bg-secondary">
        <cashly-sidebar [open]="open" [variant]="variant">
          <div class="p-6">
            <h2 class="text-lg font-bold text-ds-text-primary mb-6">Elevated Sidebar</h2>
            <nav>
              <ul class="space-y-2">
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Dashboard</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Analytics</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Reports</a></li>
              </ul>
            </nav>
          </div>
        </cashly-sidebar>
        <main class="flex-1 p-8">
          <h1 class="text-2xl font-bold text-ds-text-primary">Elevated Variant</h1>
          <p class="text-ds-text-secondary mt-4">Sidebar with shadow elevation.</p>
        </main>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  args: {
    open: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen flex">
        <cashly-sidebar [open]="open">
          <div class="p-6">
            <h2 class="text-lg font-bold text-ds-text-primary mb-6">Dark Sidebar</h2>
            <nav>
              <ul class="space-y-2">
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Home</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Profile</a></li>
                <li><a href="#" class="block px-4 py-2 rounded hover:bg-ds-hover text-ds-text-primary">Settings</a></li>
              </ul>
            </nav>
          </div>
        </cashly-sidebar>
        <main class="flex-1 p-8 bg-ds-bg-secondary">
          <h1 class="text-2xl font-bold text-ds-text-primary">Dark Mode</h1>
        </main>
      </div>
    `,
  }),
  parameters: {
    backgrounds: { default: 'dark' },
  },
  decorators: [
    story => ({
      template: `<div class="dark">${story}</div>`,
    }),
  ],
};
