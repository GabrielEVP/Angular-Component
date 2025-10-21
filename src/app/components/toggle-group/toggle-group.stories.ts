import type { Meta, StoryObj } from '@storybook/angular';
import { ToggleGroupComponent } from './toggle-group';

const meta: Meta<ToggleGroupComponent> = {
  title: 'Cashly/ToggleGroup',
  component: ToggleGroupComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly ToggleGroup Component

A group of toggle buttons for single or multiple selection.

## Usage

\`\`\`html
<cashly-toggle-group [(ngModel)]="alignment">
  <button (click)="group.toggle('left')">Left</button>
  <button (click)="group.toggle('center')">Center</button>
  <button (click)="group.toggle('right')">Right</button>
</cashly-toggle-group>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<ToggleGroupComponent>;

export const Default: Story = {
  args: {
    size: 'md',
    disabled: false,
    multiple: false,
  },
  render: args => ({
    props: {
      ...args,
      alignment: 'left',
    },
    template: `
      <cashly-toggle-group
        #group
        [(value)]="alignment"
        [size]="size"
        [disabled]="disabled"
        [multiple]="multiple"
        ariaLabel="Text alignment"
      >
        <button
          type="button"
          [class]="group.isSelected('left') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="px-3 py-2 rounded hover:bg-ds-hover transition-colors"
          (click)="group.toggle('left')"
        >
          Left
        </button>
        <button
          type="button"
          [class]="group.isSelected('center') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="px-3 py-2 rounded hover:bg-ds-hover transition-colors"
          (click)="group.toggle('center')"
        >
          Center
        </button>
        <button
          type="button"
          [class]="group.isSelected('right') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="px-3 py-2 rounded hover:bg-ds-hover transition-colors"
          (click)="group.toggle('right')"
        >
          Right
        </button>
      </cashly-toggle-group>

      <div class="mt-4 text-sm text-ds-text-secondary">
        Selected: {{ alignment || 'none' }}
      </div>
    `,
  }),
};

export const Multiple: Story = {
  args: {
    ...Default.args,
    multiple: true,
  },
  render: args => ({
    props: {
      ...args,
      formats: ['bold'],
    },
    template: `
      <cashly-toggle-group
        #group
        [(value)]="formats"
        [size]="size"
        [disabled]="disabled"
        [multiple]="multiple"
        ariaLabel="Text formatting"
      >
        <button
          type="button"
          [class]="group.isSelected('bold') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="px-3 py-2 rounded hover:bg-ds-hover transition-colors font-bold"
          (click)="group.toggle('bold')"
        >
          B
        </button>
        <button
          type="button"
          [class]="group.isSelected('italic') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="px-3 py-2 rounded hover:bg-ds-hover transition-colors italic"
          (click)="group.toggle('italic')"
        >
          I
        </button>
        <button
          type="button"
          [class]="group.isSelected('underline') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="px-3 py-2 rounded hover:bg-ds-hover transition-colors underline"
          (click)="group.toggle('underline')"
        >
          U
        </button>
      </cashly-toggle-group>

      <div class="mt-4 text-sm text-ds-text-secondary">
        Selected: {{ formats.length > 0 ? formats.join(', ') : 'none' }}
      </div>
    `,
  }),
};

export const WithIcons: Story = {
  args: Default.args,
  render: args => ({
    props: {
      ...args,
      view: 'grid',
    },
    template: `
      <cashly-toggle-group
        #group
        [(value)]="view"
        [size]="size"
        [disabled]="disabled"
        ariaLabel="View mode"
      >
        <button
          type="button"
          [class]="group.isSelected('list') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="p-2 rounded hover:bg-ds-hover transition-colors"
          (click)="group.toggle('list')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
        </button>
        <button
          type="button"
          [class]="group.isSelected('grid') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
          class="p-2 rounded hover:bg-ds-hover transition-colors"
          (click)="group.toggle('grid')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
        </button>
      </cashly-toggle-group>
    `,
  }),
};

export const Small: Story = {
  args: {
    ...Default.args,
    size: 'sm',
  },
  render: Default.render,
};

export const Large: Story = {
  args: {
    ...Default.args,
    size: 'lg',
  },
  render: Default.render,
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  render: Default.render,
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: {
      ...args,
      alignment: 'center',
    },
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary">
          <cashly-toggle-group
            #group
            [(value)]="alignment"
            [size]="size"
            ariaLabel="Text alignment"
          >
            <button
              type="button"
              [class]="group.isSelected('left') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
              class="px-3 py-2 rounded hover:bg-ds-hover transition-colors"
              (click)="group.toggle('left')"
            >
              Left
            </button>
            <button
              type="button"
              [class]="group.isSelected('center') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
              class="px-3 py-2 rounded hover:bg-ds-hover transition-colors"
              (click)="group.toggle('center')"
            >
              Center
            </button>
            <button
              type="button"
              [class]="group.isSelected('right') ? 'bg-ds-primary text-ds-primary-text' : 'bg-transparent text-ds-text-primary'"
              class="px-3 py-2 rounded hover:bg-ds-hover transition-colors"
              (click)="group.toggle('right')"
            >
              Right
            </button>
          </cashly-toggle-group>
        </div>
      </div>
    `,
  }),
};
