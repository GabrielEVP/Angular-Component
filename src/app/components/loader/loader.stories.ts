import type { Meta, StoryObj } from '@storybook/angular';
import { LoaderComponent } from './loader';

const meta: Meta<LoaderComponent> = {
  title: 'Cashly/Loader',
  component: LoaderComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Loader Component

A minimalist loading indicator component with multiple variants, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-loader
  variant="spinner"
  size="md"
  color="black">
</cashly-loader>
\`\`\`

## Features

- **Variants**: Spinner, Dots, Bars
- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Colors**: Black, Gray
- **Animated**: All variants include smooth animations

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['spinner', 'dots', 'bars'],
      description: 'Loader visual variant',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Loader size',
    },
    color: {
      control: { type: 'select' },
      options: ['black', 'gray'],
      description: 'Loader color',
    },
  },
};

export default meta;
type Story = StoryObj<LoaderComponent>;

export const Spinner: Story = {
  args: {
    variant: 'spinner',
    size: 'md',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Spinning circular loader.',
      },
    },
  },
};

export const Dots: Story = {
  args: {
    variant: 'dots',
    size: 'md',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Three animated dots loader.',
      },
    },
  },
};

export const Bars: Story = {
  args: {
    variant: 'bars',
    size: 'md',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Three animated bars loader.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    variant: 'spinner',
    size: 'sm',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized loader.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    variant: 'spinner',
    size: 'lg',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized loader.',
      },
    },
  },
};

export const Gray: Story = {
  args: {
    variant: 'spinner',
    size: 'md',
    color: 'gray',
  },
  parameters: {
    docs: {
      description: {
        story: 'Loader with gray color.',
      },
    },
  },
};

export const DotsSmall: Story = {
  args: {
    variant: 'dots',
    size: 'sm',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Small dots loader.',
      },
    },
  },
};

export const BarsLarge: Story = {
  args: {
    variant: 'bars',
    size: 'lg',
    color: 'black',
  },
  parameters: {
    docs: {
      description: {
        story: 'Large bars loader.',
      },
    },
  },
};
