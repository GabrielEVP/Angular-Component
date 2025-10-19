import type { Meta, StoryObj } from '@storybook/angular';
import { DividerComponent } from './divider';

const meta: Meta<DividerComponent> = {
  title: 'Cashly/Divider',
  component: DividerComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Divider Component

Minimalist divider component for separating content sections visually or semantically.

## Usage

\`\`\`html
<cashly-divider
  orientation="horizontal"
  label="OR"
  labelPosition="center"
  thickness="thin">
</cashly-divider>
\`\`\`

## Features

- **Orientations**: Horizontal, Vertical
- **Thicknesses**: Thin, Medium, Thick
- **Labels**: Support for optional text
- **Label positions**: Left, Center, Right
- **Versatile**: Useful for separating content and sections

## Design

Minimalist design with subtle gray lines for elegant visual separation.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'Divider orientation',
    },
    label: {
      control: { type: 'text' },
      description: 'Optional text for divider',
    },
    labelPosition: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'Label position',
    },
    thickness: {
      control: { type: 'select' },
      options: ['thin', 'medium', 'thick'],
      description: 'Divider thickness',
    },
  },
};

export default meta;
type Story = StoryObj<DividerComponent>;

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic horizontal divider without label.',
      },
    },
  },
};

export const WithCenteredLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'O',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal divider with centered label.',
      },
    },
  },
};

export const WithLeftLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Section',
    labelPosition: 'left',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal divider with left-aligned label.',
      },
    },
  },
};

export const WithRightLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'End',
    labelPosition: 'right',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal divider with right-aligned label.',
      },
    },
  },
};

export const Thin: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Thin divider (1px).',
      },
    },
  },
};

export const Medium: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Medium thickness divider.',
      },
    },
  },
};

export const Thick: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    labelPosition: 'center',
    thickness: 'thick',
  },
  parameters: {
    docs: {
      description: {
        story: 'Thick divider.',
      },
    },
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Basic vertical divider. Useful for separating elements in horizontal layouts.',
      },
    },
  },
};

export const VerticalMedium: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    labelPosition: 'center',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical divider with medium thickness.',
      },
    },
  },
};

export const SectionSeparator: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Continue with',
    labelPosition: 'center',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Divider used to separate sections with descriptive text.',
      },
    },
  },
};
