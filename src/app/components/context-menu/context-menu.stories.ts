import type { Meta, StoryObj } from '@storybook/angular';
import { ContextMenuComponent } from './context-menu';

const meta: Meta<ContextMenuComponent> = {
  title: 'Cashly/ContextMenu',
  component: ContextMenuComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly ContextMenu Component

A context menu component triggered by right-click.

## Usage

\`\`\`html
<cashly-context-menu [(open)]="menuOpen" [x]="menuX" [y]="menuY">
  <button role="menuitem">Copy</button>
  <button role="menuitem">Paste</button>
  <button role="menuitem">Delete</button>
</cashly-context-menu>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ContextMenuComponent>;

export const Default: Story = {
  args: {
    open: true,
    x: 100,
    y: 100,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-context-menu [open]="open" [x]="x" [y]="y">
        <button role="menuitem" class="w-full px-4 py-2 text-left hover:bg-ds-hover text-ds-text-primary">
          Copy
        </button>
        <button role="menuitem" class="w-full px-4 py-2 text-left hover:bg-ds-hover text-ds-text-primary">
          Paste
        </button>
        <button role="menuitem" class="w-full px-4 py-2 text-left hover:bg-ds-hover text-ds-text-primary">
          Delete
        </button>
      </cashly-context-menu>
    `,
  }),
};
