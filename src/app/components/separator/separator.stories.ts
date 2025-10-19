import type { Meta, StoryObj } from '@storybook/angular';
import { SeparatorComponent } from './separator';

const meta: Meta<SeparatorComponent> = {
  title: 'Cashly/Separator',
  component: SeparatorComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Separator Component

Minimalist separator component for creating visual dividers with optional text labels.

## Usage

\`\`\`html
<cashly-separator
  orientation="horizontal"
  label="OR"
  thickness="thin">
</cashly-separator>
\`\`\`

## Features

- **Orientations**: Horizontal, Vertical
- **Thicknesses**: Thin (1px), Medium (2px), Thick (4px)
- **Labels**: Optional text in the middle
- **Semantic HTML**: Uses proper ARIA role and orientation
- **Theme Support**: Adapts to light and dark modes using design system tokens
- **Accessibility**: Full ARIA support with role="separator"

## Design

Minimalist design using design system border colors for consistent visual separation across themes.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'Separator orientation',
    },
    label: {
      control: { type: 'text' },
      description: 'Optional text label displayed in the middle',
    },
    thickness: {
      control: { type: 'select' },
      options: ['thin', 'medium', 'thick'],
      description: 'Separator line thickness',
    },
  },
};

export default meta;
type Story = StoryObj<SeparatorComponent>;

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Basic horizontal separator without label. Ideal for dividing sections vertically.',
      },
    },
  },
};

export const HorizontalWithLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: 'OR',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Horizontal separator with centered text label. Perfect for login forms or section dividers.',
      },
    },
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Basic vertical separator. Useful for separating elements in horizontal layouts.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div style="display: flex; align-items: center; height: 100px;">${story}</div>`,
    }),
  ],
};

export const ThinThickness: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Thin separator with 1px thickness. Default and most subtle option.',
      },
    },
  },
};

export const MediumThickness: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Medium separator with 2px thickness. More prominent visual separation.',
      },
    },
  },
};

export const ThickThickness: Story = {
  args: {
    orientation: 'horizontal',
    label: '',
    thickness: 'thick',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Thick separator with 4px thickness. Most prominent visual separation.',
      },
    },
  },
};

export const VerticalThin: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical separator with thin thickness.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div style="display: flex; align-items: center; height: 100px;">${story}</div>`,
    }),
  ],
};

export const VerticalMedium: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical separator with medium thickness.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div style="display: flex; align-items: center; height: 100px;">${story}</div>`,
    }),
  ],
};

export const VerticalThick: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    thickness: 'thick',
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical separator with thick thickness.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div style="display: flex; align-items: center; height: 100px;">${story}</div>`,
    }),
  ],
};

export const LoginFormDivider: Story = {
  args: {
    orientation: 'horizontal',
    label: 'OR',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Common use case: login form divider between different authentication methods.',
      },
    },
  },
};

export const SectionDivider: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Continue reading',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use case: section divider with descriptive text.',
      },
    },
  },
};

export const ToolbarSeparator: Story = {
  args: {
    orientation: 'vertical',
    label: '',
    thickness: 'thin',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use case: toolbar separator between action groups.',
      },
    },
  },
  decorators: [
    story => ({
      template: `
        <div style="display: flex; align-items: center; gap: 16px; height: 40px;">
          <button style="padding: 8px 16px; border: 1px solid #e8eaed; border-radius: 4px;">Action 1</button>
          ${story}
          <button style="padding: 8px 16px; border: 1px solid #e8eaed; border-radius: 4px;">Action 2</button>
        </div>
      `,
    }),
  ],
};

export const LightMode: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Light Theme',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Separator in light mode using design system tokens.',
      },
    },
    backgrounds: {
      default: 'light',
    },
  },
  decorators: [
    story => ({
      template: `<div class="light" style="padding: 20px;">${story}</div>`,
    }),
  ],
};

export const DarkMode: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Dark Theme',
    thickness: 'medium',
  },
  parameters: {
    docs: {
      description: {
        story: 'Separator in dark mode using design system tokens.',
      },
    },
    backgrounds: {
      default: 'dark',
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark" style="padding: 20px; background-color: #121212;">${story}</div>`,
    }),
  ],
};
