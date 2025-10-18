import type { Meta, StoryObj } from '@storybook/angular';
import { SwitchComponent } from './switch';

const meta: Meta<SwitchComponent> = {
  title: 'Cashly/Switch',
  component: SwitchComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Switch Component

A minimalist toggle switch component with label support, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-switch
  label="Enable notifications"
  [checked]="true"
  size="md">
</cashly-switch>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **States**: On, Off, Disabled
- **Label**: Built-in label support
- **Form Integration**: ControlValueAccessor support
- **Events**: Emits change events
- **Smooth**: Animated transitions

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Switch label',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    checked: {
      control: { type: 'boolean' },
      description: 'Checked state',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Switch size',
    },
  },
};

export default meta;
type Story = StoryObj<SwitchComponent>;

export const Default: Story = {
  args: {
    label: 'Enable feature',
    checked: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default switch in off state.',
      },
    },
  },
};

export const Checked: Story = {
  args: {
    label: 'Enabled feature',
    checked: true,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Switch in on state.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled feature',
    checked: false,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Switch in disabled state.',
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled enabled',
    checked: true,
    disabled: true,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Switch in disabled and checked state.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    label: 'Small switch',
    checked: false,
    disabled: false,
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized switch.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    label: 'Large switch',
    checked: false,
    disabled: false,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized switch.',
      },
    },
  },
};

export const WithoutLabel: Story = {
  args: {
    label: '',
    checked: false,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Switch without label.',
      },
    },
  },
};

export const Notifications: Story = {
  args: {
    label: 'Enable notifications',
    checked: true,
    disabled: false,
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example switch for enabling notifications.',
      },
    },
  },
};
