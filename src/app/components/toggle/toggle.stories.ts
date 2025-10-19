import type { Meta, StoryObj } from '@storybook/angular';
import { ToggleComponent } from './toggle';

const meta: Meta<ToggleComponent> = {
  title: 'Cashly/Toggle',
  component: ToggleComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Toggle Component

A button component that toggles between pressed and unpressed states.

## Usage

\`\`\`html
<cashly-toggle label="Bold" [(pressed)]="isBold"></cashly-toggle>

<cashly-toggle 
  label="Italic" 
  icon="I"
  variant="outline"
></cashly-toggle>
\`\`\`

## Features

- **Toggle State**: Binary pressed/unpressed state management
- **Form Control**: Full Angular forms integration
- **Size Variants**: Small, medium, and large sizes
- **Visual Variants**: Default and outline styles
- **Icon Support**: Optional icon display
- **Disabled State**: Prevent interaction when disabled
- **Accessibility**: Proper ARIA role and attributes
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`label\`: Text label for the toggle
- \`icon\`: Icon or symbol to display
- \`pressed\`: Pressed state (default: false)
- \`disabled\`: Disabled state (default: false)
- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')
- \`variant\`: Visual variant - 'default', 'outline' (default: 'default')
- \`ariaLabel\`: Accessibility label
- \`ariaDescribedBy\`: ID of describing element

## Outputs

- \`pressedChange\`: Emitted when pressed state changes
- \`toggleEvent\`: Emitted when toggle is clicked
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the toggle button',
    },
    variant: {
      control: 'select',
      options: ['default', 'outline'],
      description: 'Visual style variant',
    },
  },
};

export default meta;
type Story = StoryObj<ToggleComponent>;

export const Default: Story = {
  args: {
    label: 'Toggle',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default toggle button.',
      },
    },
  },
};

export const Pressed: Story = {
  args: {
    label: 'Bold',
    pressed: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Toggle in pressed state.',
      },
    },
  },
};

export const WithIcon: Story = {
  args: {
    label: 'Bold',
    icon: 'B',
  },
  parameters: {
    docs: {
      description: {
        story: 'Toggle with icon and label.',
      },
    },
  },
};

export const IconOnly: Story = {
  args: {
    icon: 'I',
    ariaLabel: 'Italic',
  },
  parameters: {
    docs: {
      description: {
        story: 'Icon-only toggle with aria-label for accessibility.',
      },
    },
  },
};

export const Outline: Story = {
  args: {
    label: 'Outline',
    variant: 'outline',
  },
  parameters: {
    docs: {
      description: {
        story: 'Toggle with outline variant.',
      },
    },
  },
};

export const OutlinePressed: Story = {
  args: {
    label: 'Active',
    variant: 'outline',
    pressed: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Outline toggle in pressed state.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    label: 'Small',
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small size toggle.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    label: 'Large',
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large size toggle.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled toggle cannot be clicked.',
      },
    },
  },
};

export const DisabledPressed: Story = {
  args: {
    label: 'Disabled Active',
    disabled: true,
    pressed: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled toggle in pressed state.',
      },
    },
  },
};

export const FormattingToolbar: Story = {
  render: () => ({
    template: `
      <div class="flex gap-2 p-4 bg-ds-bg-elevated rounded-lg border border-ds-border">
        <cashly-toggle icon="B" ariaLabel="Bold" size="sm"></cashly-toggle>
        <cashly-toggle icon="I" ariaLabel="Italic" size="sm"></cashly-toggle>
        <cashly-toggle icon="U" ariaLabel="Underline" size="sm"></cashly-toggle>
        <div class="w-px bg-ds-border"></div>
        <cashly-toggle label="Code" size="sm"></cashly-toggle>
        <cashly-toggle label="Link" size="sm"></cashly-toggle>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Text formatting toolbar with multiple toggles.',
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
          <cashly-toggle label="Toggle" size="sm"></cashly-toggle>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Medium</span>
          <cashly-toggle label="Toggle" size="md"></cashly-toggle>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Large</span>
          <cashly-toggle label="Toggle" size="lg"></cashly-toggle>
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
          <cashly-toggle label="Toggle" variant="default"></cashly-toggle>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Default Pressed</span>
          <cashly-toggle label="Toggle" variant="default" [pressed]="true"></cashly-toggle>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Outline</span>
          <cashly-toggle label="Toggle" variant="outline"></cashly-toggle>
        </div>
        <div class="flex flex-col items-center gap-2">
          <span class="text-xs text-ds-text-secondary">Outline Pressed</span>
          <cashly-toggle label="Toggle" variant="outline" [pressed]="true"></cashly-toggle>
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

export const DarkMode: Story = {
  args: {
    label: 'Toggle',
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Toggle component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
