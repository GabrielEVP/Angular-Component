import type { Meta, StoryObj } from '@storybook/angular';
import { CommandComponent } from './command';

const meta: Meta<CommandComponent> = {
  title: 'Cashly/Command',
  component: CommandComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Command Component

A command palette for quick actions and navigation (Cmd+K style).

## Usage

\`\`\`html
<cashly-command
  [(open)]="commandOpen"
  [items]="commands"
  (itemSelected)="onCommand($event)"
></cashly-command>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<CommandComponent>;

export const Default: Story = {
  args: {
    open: false,
  },
  render: args => ({
    props: {
      ...args,
      commands: [
        { label: 'Copy', value: 'copy', icon: '📋' },
        { label: 'Paste', value: 'paste', icon: '📄' },
        { label: 'Cut', value: 'cut', icon: '✂️' },
        { label: 'Delete', value: 'delete', icon: '🗑️' },
        { label: 'Select All', value: 'select-all', icon: '✅' },
      ],
    },
    template: `
      <div class="relative min-h-screen bg-ds-bg-secondary p-8">
        <button
          class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
          (click)="open = !open"
        >
          Open Command (⌘K)
        </button>

        <cashly-command
          [(open)]="open"
          [items]="commands"
          (itemSelected)="open = false"
        ></cashly-command>
      </div>
    `,
  }),
};

export const WithGroups: Story = {
  args: {
    open: false,
  },
  render: args => ({
    props: {
      ...args,
      commandGroups: [
        {
          label: 'Edit',
          items: [
            { label: 'Copy', value: 'copy', icon: '📋' },
            { label: 'Paste', value: 'paste', icon: '📄' },
            { label: 'Cut', value: 'cut', icon: '✂️' },
          ],
        },
        {
          label: 'View',
          items: [
            { label: 'Zoom In', value: 'zoom-in', icon: '🔍' },
            { label: 'Zoom Out', value: 'zoom-out', icon: '🔎' },
            { label: 'Full Screen', value: 'fullscreen', icon: '⛶' },
          ],
        },
        {
          label: 'File',
          items: [
            { label: 'New File', value: 'new', icon: '📄' },
            { label: 'Open File', value: 'open', icon: '📂' },
            { label: 'Save', value: 'save', icon: '💾' },
          ],
        },
      ],
    },
    template: `
      <div class="relative min-h-screen bg-ds-bg-secondary p-8">
        <button
          class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
          (click)="open = !open"
        >
          Open Command Palette
        </button>

        <cashly-command
          [(open)]="open"
          [groups]="commandGroups"
          (itemSelected)="open = false"
        ></cashly-command>
      </div>
    `,
  }),
};

export const WithDisabledItems: Story = {
  args: {
    open: false,
  },
  render: args => ({
    props: {
      ...args,
      commands: [
        { label: 'Copy', value: 'copy', icon: '📋' },
        { label: 'Paste', value: 'paste', icon: '📄', disabled: true },
        { label: 'Cut', value: 'cut', icon: '✂️' },
        { label: 'Delete', value: 'delete', icon: '🗑️', disabled: true },
      ],
    },
    template: `
      <div class="relative min-h-screen bg-ds-bg-secondary p-8">
        <button
          class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
          (click)="open = !open"
        >
          Open Command
        </button>

        <cashly-command
          [(open)]="open"
          [items]="commands"
          placeholder="Some items are disabled..."
        ></cashly-command>
      </div>
    `,
  }),
};

export const CustomPlaceholder: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      commands: [
        { label: 'Dashboard', value: 'dashboard', icon: '📊' },
        { label: 'Analytics', value: 'analytics', icon: '📈' },
        { label: 'Settings', value: 'settings', icon: '⚙️' },
        { label: 'Profile', value: 'profile', icon: '👤' },
      ],
    },
    template: `
      <div class="relative min-h-screen bg-ds-bg-secondary p-8">
        <button
          class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
          (click)="open = !open"
        >
          Quick Navigation
        </button>

        <cashly-command
          [(open)]="open"
          [items]="commands"
          placeholder="Where do you want to go?"
          emptyMessage="No pages found"
        ></cashly-command>
      </div>
    `,
  }),
};

export const DontCloseOnSelect: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      commands: [
        { label: 'Bold', value: 'bold', icon: '𝐁' },
        { label: 'Italic', value: 'italic', icon: '𝐼' },
        { label: 'Underline', value: 'underline', icon: '𝐔' },
        { label: 'Strikethrough', value: 'strike', icon: 'S̶' },
      ],
    },
    template: `
      <div class="relative min-h-screen bg-ds-bg-secondary p-8">
        <button
          class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
          (click)="open = !open"
        >
          Text Formatting
        </button>

        <cashly-command
          [(open)]="open"
          [items]="commands"
          [closeOnSelect]="false"
          placeholder="Select multiple formats..."
        ></cashly-command>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: {
      ...args,
      commands: [
        { label: 'Copy', value: 'copy', icon: '📋' },
        { label: 'Paste', value: 'paste', icon: '📄' },
        { label: 'Cut', value: 'cut', icon: '✂️' },
        { label: 'Delete', value: 'delete', icon: '🗑️' },
      ],
    },
    template: `
      <div class="dark">
        <div class="relative min-h-screen bg-ds-bg-secondary p-8">
          <button
            class="px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover"
            (click)="open = !open"
          >
            Open Command
          </button>

          <cashly-command
            [(open)]="open"
            [items]="commands"
          ></cashly-command>
        </div>
      </div>
    `,
  }),
};
