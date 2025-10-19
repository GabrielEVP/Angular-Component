import type { Meta, StoryObj } from '@storybook/angular';
import { ItemComponent } from './item';

const meta: Meta<ItemComponent> = {
  title: 'Cashly/Item',
  component: ItemComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Item Component

A generic list item component for menus, dropdowns, and lists.

## Usage

\`\`\`html
<cashly-item>Item Content</cashly-item>
<cashly-item variant="primary">Primary Item</cashly-item>
<cashly-item [active]="true">Active Item</cashly-item>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ItemComponent>;

export const Default: Story = {
  args: {
    variant: 'default',
    disabled: false,
    active: false,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-64 space-y-2">
        <cashly-item [variant]="variant" [disabled]="disabled" [active]="active">
          Default Item
        </cashly-item>
        <cashly-item [variant]="variant">
          Another Item
        </cashly-item>
        <cashly-item [variant]="variant">
          Third Item
        </cashly-item>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    template: `
      <div class="w-64 space-y-4">
        <div class="space-y-2">
          <p class="text-sm font-medium text-ds-text-secondary mb-2">Default</p>
          <cashly-item variant="default">Default Item</cashly-item>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium text-ds-text-secondary mb-2">Primary</p>
          <cashly-item variant="primary">Primary Item</cashly-item>
        </div>
        <div class="space-y-2">
          <p class="text-sm font-medium text-ds-text-secondary mb-2">Ghost</p>
          <cashly-item variant="ghost">Ghost Item</cashly-item>
        </div>
      </div>
    `,
  }),
};

export const ActiveState: Story = {
  render: () => ({
    template: `
      <div class="w-64 space-y-2">
        <cashly-item>Regular Item</cashly-item>
        <cashly-item [active]="true">Active Item</cashly-item>
        <cashly-item>Another Item</cashly-item>
      </div>
    `,
  }),
};

export const DisabledState: Story = {
  render: () => ({
    template: `
      <div class="w-64 space-y-2">
        <cashly-item>Enabled Item</cashly-item>
        <cashly-item [disabled]="true">Disabled Item</cashly-item>
        <cashly-item>Another Enabled Item</cashly-item>
      </div>
    `,
  }),
};

export const WithIcons: Story = {
  render: () => ({
    template: `
      <div class="w-64 space-y-2">
        <cashly-item>
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            <span>Home</span>
          </div>
        </cashly-item>
        <cashly-item [active]="true">
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
            <span>Profile</span>
          </div>
        </cashly-item>
        <cashly-item>
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <span>Settings</span>
          </div>
        </cashly-item>
      </div>
    `,
  }),
};

export const InList: Story = {
  render: () => ({
    template: `
      <div class="w-80 bg-ds-bg-elevated rounded-lg border border-ds-border p-2">
        <div class="space-y-1">
          <cashly-item>
            <div class="flex items-center justify-between">
              <span>Inbox</span>
              <span class="text-xs bg-ds-primary text-white px-2 py-0.5 rounded-full">5</span>
            </div>
          </cashly-item>
          <cashly-item [active]="true">
            <div class="flex items-center justify-between">
              <span>Starred</span>
              <span class="text-xs bg-ds-primary text-white px-2 py-0.5 rounded-full">2</span>
            </div>
          </cashly-item>
          <cashly-item>
            <div class="flex items-center justify-between">
              <span>Sent</span>
            </div>
          </cashly-item>
          <cashly-item>
            <div class="flex items-center justify-between">
              <span>Drafts</span>
              <span class="text-xs text-ds-text-secondary">3</span>
            </div>
          </cashly-item>
          <cashly-item [disabled]="true">
            <div class="flex items-center justify-between">
              <span>Spam</span>
            </div>
          </cashly-item>
        </div>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  render: () => ({
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary">
          <div class="w-64 space-y-2">
            <cashly-item>Regular Item</cashly-item>
            <cashly-item [active]="true">Active Item</cashly-item>
            <cashly-item>Another Item</cashly-item>
            <cashly-item [disabled]="true">Disabled Item</cashly-item>
          </div>
        </div>
      </div>
    `,
  }),
};
