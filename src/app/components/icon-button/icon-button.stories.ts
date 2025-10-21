import type { Meta, StoryObj } from '@storybook/angular';
import { IconButtonComponent } from './icon-button';

const meta: Meta<IconButtonComponent> = {
  title: 'Cashly/IconButton',
  component: IconButtonComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly IconButton Component

A minimalist icon button component for common actions like close, delete, edit, etc.

## Usage

\`\`\`html
<cashly-icon-button
  icon="close"
  size="md"
  variant="ghost"
  ariaLabel="Close dialog"
  (clicked)="onClose()">
</cashly-icon-button>
\`\`\`

## Features

- **Icons**: close, trash, edit, check, plus, minus, chevrons
- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Variants**: Ghost, Subtle, Outline
- **Accessible**: Proper ARIA labels and keyboard support
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: { type: 'select' },
      options: [
        'close',
        'trash',
        'edit',
        'check',
        'plus',
        'minus',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'chevron-down',
      ],
      description: 'Icon to display',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    variant: {
      control: { type: 'select' },
      options: ['ghost', 'subtle', 'outline'],
      description: 'Visual variant',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
  },
};

export default meta;
type Story = StoryObj<IconButtonComponent>;

export const Close: Story = {
  args: {
    icon: 'close',
    size: 'md',
    variant: 'ghost',
    disabled: false,
    ariaLabel: 'Close',
  },
};

export const Trash: Story = {
  args: {
    icon: 'trash',
    size: 'md',
    variant: 'ghost',
    disabled: false,
    ariaLabel: 'Delete',
  },
};

export const Edit: Story = {
  args: {
    icon: 'edit',
    size: 'md',
    variant: 'ghost',
    disabled: false,
    ariaLabel: 'Edit',
  },
};

export const AllIcons: Story = {
  render: () => ({
    template: `
      <div class="flex flex-wrap gap-4 items-center">
        <div class="text-center">
          <cashly-icon-button icon="close" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">close</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="trash" ariaLabel="Delete"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">trash</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="edit" ariaLabel="Edit"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">edit</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="check" ariaLabel="Check"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">check</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="plus" ariaLabel="Add"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">plus</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="minus" ariaLabel="Remove"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">minus</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="chevron-left" ariaLabel="Previous"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">chevron-left</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="chevron-right" ariaLabel="Next"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">chevron-right</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="chevron-up" ariaLabel="Up"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">chevron-up</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="chevron-down" ariaLabel="Down"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">chevron-down</p>
        </div>
      </div>
    `,
  }),
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex gap-4 items-center">
        <div class="text-center">
          <cashly-icon-button icon="close" size="sm" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">Small</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="close" size="md" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">Medium</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="close" size="lg" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">Large</p>
        </div>
      </div>
    `,
  }),
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div class="flex gap-4 items-center">
        <div class="text-center">
          <cashly-icon-button icon="close" variant="ghost" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">Ghost</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="close" variant="subtle" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">Subtle</p>
        </div>
        <div class="text-center">
          <cashly-icon-button icon="close" variant="outline" ariaLabel="Close"></cashly-icon-button>
          <p class="text-xs text-ds-text-secondary mt-1">Outline</p>
        </div>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    icon: 'close',
    size: 'md',
    variant: 'ghost',
    disabled: true,
    ariaLabel: 'Close',
  },
};

export const InContext: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <!-- Alert with close button -->
        <div class="flex items-start gap-3 p-4 bg-ds-bg-secondary rounded-lg border border-ds-border">
          <div class="flex-1">
            <h3 class="font-semibold text-ds-text-primary">Alert Title</h3>
            <p class="text-sm text-ds-text-secondary mt-1">This is an alert message with a close button.</p>
          </div>
          <cashly-icon-button icon="close" size="sm" variant="ghost" ariaLabel="Close alert"></cashly-icon-button>
        </div>

        <!-- Card with actions -->
        <div class="p-4 bg-ds-bg-primary rounded-lg border border-ds-border">
          <div class="flex items-start justify-between mb-2">
            <h3 class="font-semibold text-ds-text-primary">Card Title</h3>
            <div class="flex gap-1">
              <cashly-icon-button icon="edit" size="sm" variant="ghost" ariaLabel="Edit"></cashly-icon-button>
              <cashly-icon-button icon="trash" size="sm" variant="ghost" ariaLabel="Delete"></cashly-icon-button>
            </div>
          </div>
          <p class="text-sm text-ds-text-secondary">Card content goes here.</p>
        </div>
      </div>
    `,
  }),
};
