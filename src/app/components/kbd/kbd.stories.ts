import type { Meta, StoryObj } from '@storybook/angular';
import { KbdComponent } from './kbd';

const meta: Meta<KbdComponent> = {
  title: 'Cashly/Kbd',
  component: KbdComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Kbd Component

A component for displaying keyboard keys and shortcuts with semantic HTML.

## Usage

\`\`\`html
<cashly-kbd keys="Ctrl+K"></cashly-kbd>
<cashly-kbd keys="⌘+Shift+P"></cashly-kbd>
<cashly-kbd>Esc</cashly-kbd>
\`\`\`

## Features

- **Semantic HTML**: Uses proper kbd element
- **Multiple Keys**: Display key combinations with separators
- **Size Variants**: Small, medium, and large sizes
- **Visual Variants**: Default, outline, and solid styles
- **Custom Separators**: Configure key separator character
- **Monospace Font**: Uses monospace font for better readability
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`keys\`: String of keys separated by separator (e.g., "Ctrl+K")
- \`separator\`: Character to split keys (default: "+")
- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')
- \`variant\`: Visual variant - 'default', 'outline', 'solid' (default: 'default')
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the kbd element',
    },
    variant: {
      control: 'select',
      options: ['default', 'outline', 'solid'],
      description: 'Visual style variant',
    },
  },
};

export default meta;
type Story = StoryObj<KbdComponent>;

export const Default: Story = {
  args: {
    keys: 'K',
  },
  parameters: {
    docs: {
      description: {
        story: 'Single keyboard key display.',
      },
    },
  },
};

export const Combination: Story = {
  args: {
    keys: 'Ctrl+K',
  },
  parameters: {
    docs: {
      description: {
        story: 'Keyboard shortcut combination with multiple keys.',
      },
    },
  },
};

export const CommandPalette: Story = {
  args: {
    keys: '⌘+K',
  },
  parameters: {
    docs: {
      description: {
        story: 'Mac command palette shortcut.',
      },
    },
  },
};

export const ComplexShortcut: Story = {
  args: {
    keys: 'Ctrl+Shift+P',
  },
  parameters: {
    docs: {
      description: {
        story: 'Complex keyboard shortcut with three keys.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    keys: 'Ctrl+K',
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small size variant.',
      },
    },
  },
};

export const Medium: Story = {
  args: {
    keys: 'Ctrl+K',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Medium size variant (default).',
      },
    },
  },
};

export const Large: Story = {
  args: {
    keys: 'Ctrl+K',
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large size variant.',
      },
    },
  },
};

export const DefaultVariant: Story = {
  args: {
    keys: 'Enter',
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default variant with subtle background.',
      },
    },
  },
};

export const OutlineVariant: Story = {
  args: {
    keys: 'Esc',
    variant: 'outline',
  },
  parameters: {
    docs: {
      description: {
        story: 'Outline variant with border only.',
      },
    },
  },
};

export const SolidVariant: Story = {
  args: {
    keys: 'Tab',
    variant: 'solid',
  },
  parameters: {
    docs: {
      description: {
        story: 'Solid variant with primary background.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Small</span>
          <cashly-kbd keys="Ctrl+K" size="sm"></cashly-kbd>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Medium</span>
          <cashly-kbd keys="Ctrl+K" size="md"></cashly-kbd>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Large</span>
          <cashly-kbd keys="Ctrl+K" size="lg"></cashly-kbd>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all size variants.',
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div class="flex items-center gap-6">
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Default</span>
          <cashly-kbd keys="Enter" variant="default"></cashly-kbd>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Outline</span>
          <cashly-kbd keys="Esc" variant="outline"></cashly-kbd>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Solid</span>
          <cashly-kbd keys="Tab" variant="solid"></cashly-kbd>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all visual variants.',
      },
    },
  },
};

export const CommonShortcuts: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 p-6 bg-ds-bg-elevated rounded-lg border border-ds-border">
        <div class="flex items-center justify-between gap-8">
          <span class="text-sm text-ds-text-secondary">Copy</span>
          <cashly-kbd keys="Ctrl+C"></cashly-kbd>
        </div>
        <div class="flex items-center justify-between gap-8">
          <span class="text-sm text-ds-text-secondary">Paste</span>
          <cashly-kbd keys="Ctrl+V"></cashly-kbd>
        </div>
        <div class="flex items-center justify-between gap-8">
          <span class="text-sm text-ds-text-secondary">Save</span>
          <cashly-kbd keys="Ctrl+S"></cashly-kbd>
        </div>
        <div class="flex items-center justify-between gap-8">
          <span class="text-sm text-ds-text-secondary">Undo</span>
          <cashly-kbd keys="Ctrl+Z"></cashly-kbd>
        </div>
        <div class="flex items-center justify-between gap-8">
          <span class="text-sm text-ds-text-secondary">Search</span>
          <cashly-kbd keys="Ctrl+K"></cashly-kbd>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Example of common keyboard shortcuts in a menu.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    keys: 'Ctrl+Shift+P',
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Kbd component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
