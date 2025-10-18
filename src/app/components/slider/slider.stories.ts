import type { Meta, StoryObj } from '@storybook/angular';
import { SliderComponent } from './slider';

const meta: Meta<SliderComponent> = {
  title: 'Cashly/Slider',
  component: SliderComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Slider Component

A minimalist range slider component with value display and label support, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-slider
  [min]="0"
  [max]="100"
  [step]="1"
  [value]="50"
  [showValue]="true"
  label="Volume">
</cashly-slider>
\`\`\`

## Features

- **Range**: Customizable min, max, and step values
- **Value Display**: Optional current value display
- **Label**: Optional label support
- **States**: Normal, Disabled
- **Form Integration**: ControlValueAccessor support
- **Events**: Emits value change events

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    min: {
      control: { type: 'number' },
      description: 'Minimum value',
    },
    max: {
      control: { type: 'number' },
      description: 'Maximum value',
    },
    step: {
      control: { type: 'number' },
      description: 'Step increment',
    },
    value: {
      control: { type: 'number' },
      description: 'Current value',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state',
    },
    showValue: {
      control: { type: 'boolean' },
      description: 'Show current value',
    },
    label: {
      control: { type: 'text' },
      description: 'Slider label',
    },
  },
};

export default meta;
type Story = StoryObj<SliderComponent>;

export const Default: Story = {
  args: {
    min: 0,
    max: 100,
    step: 1,
    value: 50,
    disabled: false,
    showValue: true,
    label: '',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default slider with value display.',
      },
    },
  },
};

export const WithLabel: Story = {
  args: {
    min: 0,
    max: 100,
    step: 1,
    value: 75,
    disabled: false,
    showValue: true,
    label: 'Volume',
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider with label.',
      },
    },
  },
};

export const WithoutValue: Story = {
  args: {
    min: 0,
    max: 100,
    step: 1,
    value: 50,
    disabled: false,
    showValue: false,
    label: '',
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider without value display.',
      },
    },
  },
};

export const CustomRange: Story = {
  args: {
    min: 0,
    max: 500,
    step: 10,
    value: 250,
    disabled: false,
    showValue: true,
    label: 'Price',
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider with custom range and step.',
      },
    },
  },
};

export const Temperature: Story = {
  args: {
    min: -20,
    max: 40,
    step: 0.5,
    value: 20,
    disabled: false,
    showValue: true,
    label: 'Temperature (°C)',
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider for temperature with negative values and decimal steps.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    min: 0,
    max: 100,
    step: 1,
    value: 50,
    disabled: true,
    showValue: true,
    label: 'Disabled',
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider in disabled state.',
      },
    },
  },
};

export const Percentage: Story = {
  args: {
    min: 0,
    max: 100,
    step: 5,
    value: 60,
    disabled: false,
    showValue: true,
    label: 'Completion',
  },
  parameters: {
    docs: {
      description: {
        story: 'Slider for percentage with 5% steps.',
      },
    },
  },
};
