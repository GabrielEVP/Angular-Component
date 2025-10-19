import type { Meta, StoryObj } from '@storybook/angular';
import { SheetComponent } from './sheet';

const meta: Meta<SheetComponent> = {
  title: 'Cashly/Sheet',
  component: SheetComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Sheet Component

A side panel overlay for displaying content without leaving the current page.

## Usage

\`\`\`html
<cashly-sheet [(open)]="sheetOpen" side="right">
  <h2 class="text-2xl font-bold mb-4">Settings</h2>
  <p>Sheet content here</p>
</cashly-sheet>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    side: {
      control: 'select',
      options: ['left', 'right', 'top', 'bottom'],
    },
  },
};

export default meta;
type Story = StoryObj<SheetComponent>;

export const Default: Story = {
  args: {
    open: false,
    side: 'right',
    showClose: true,
    closeOnBackdropClick: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="relative min-h-screen bg-ds-bg-secondary p-8">
        <button
          class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
          (click)="open = !open"
        >
          Open Sheet
        </button>

        <cashly-sheet
          [(open)]="open"
          [side]="side"
          [showClose]="showClose"
          [closeOnBackdropClick]="closeOnBackdropClick"
        >
          <h2 class="text-2xl font-bold text-ds-text-primary mb-4">Sheet Title</h2>
          <p class="text-ds-text-secondary mb-4">
            This is a sheet component. You can put any content here.
          </p>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-1">Name</label>
              <input type="text" class="w-full px-3 py-2 border border-ds-border rounded-lg" />
            </div>
            <div>
              <label class="block text-sm font-medium text-ds-text-primary mb-1">Email</label>
              <input type="email" class="w-full px-3 py-2 border border-ds-border rounded-lg" />
            </div>
            <button class="w-full px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover">
              Save
            </button>
          </div>
        </cashly-sheet>
      </div>
    `,
  }),
};

export const LeftSide: Story = {
  args: {
    ...Default.args,
    side: 'left',
  },
  render: Default.render,
};

export const TopSide: Story = {
  args: {
    ...Default.args,
    side: 'top',
  },
  render: Default.render,
};

export const BottomSide: Story = {
  args: {
    ...Default.args,
    side: 'bottom',
  },
  render: Default.render,
};

export const CustomSize: Story = {
  args: {
    ...Default.args,
    size: '600px',
  },
  render: Default.render,
};

export const NoCloseButton: Story = {
  args: {
    ...Default.args,
    showClose: false,
  },
  render: Default.render,
};

export const NoBackdropClose: Story = {
  args: {
    ...Default.args,
    closeOnBackdropClick: false,
  },
  render: Default.render,
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <div class="dark">
        <div class="relative min-h-screen bg-ds-bg-secondary p-8">
          <button
            class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
            (click)="open = !open"
          >
            Open Sheet
          </button>

          <cashly-sheet [(open)]="open" side="right">
            <h2 class="text-2xl font-bold text-ds-text-primary mb-4">Dark Mode Sheet</h2>
            <p class="text-ds-text-secondary">Sheet content in dark mode</p>
          </cashly-sheet>
        </div>
      </div>
    `,
  }),
};
