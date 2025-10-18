import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { TooltipComponent } from './tooltip';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'tooltip-wrapper',
  standalone: true,
  imports: [CommonModule, TooltipComponent],
  template: `
    <div class="inline-block relative">
      <cashly-tooltip
        [content]="content"
        [position]="position"
        #tooltip>
        <button
          (mouseenter)="tooltip.show()"
          (mouseleave)="tooltip.hide()"
          class="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
          Hover me
        </button>
      </cashly-tooltip>
    </div>
  `,
})
class TooltipWrapperComponent {
  @Input() content: string = '';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';
}

const meta: Meta<TooltipComponent> = {
  title: 'Cashly/Tooltip',
  component: TooltipComponent,
  decorators: [
    moduleMetadata({
      imports: [TooltipWrapperComponent],
    }),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Tooltip Component

A minimalist tooltip component with multiple positions, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-tooltip
  content="This is a tooltip"
  position="top"
  #tooltip>
  <button
    (mouseenter)="tooltip.show()"
    (mouseleave)="tooltip.hide()">
    Hover me
  </button>
</cashly-tooltip>
\`\`\`

## Features

- **Positions**: Top, Bottom, Left, Right
- **Arrow**: Directional arrow indicator
- **Smooth**: Fade in/out transitions
- **Flexible**: Works with any trigger element
- **Styling**: Dark background with white text

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    content: {
      control: { type: 'text' },
      description: 'Tooltip content',
    },
    position: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Tooltip position',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="inline-block relative">
        <cashly-tooltip
          [content]="content"
          [position]="position"
          #tooltip>
          <button
            (mouseenter)="tooltip.show()"
            (mouseleave)="tooltip.hide()"
            class="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
            Hover me
          </button>
        </cashly-tooltip>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<TooltipComponent>;

export const Top: Story = {
  args: {
    content: 'This is a tooltip on top',
    position: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip positioned above the element.',
      },
    },
  },
};

export const Bottom: Story = {
  args: {
    content: 'This is a tooltip on bottom',
    position: 'bottom',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip positioned below the element.',
      },
    },
  },
};

export const Left: Story = {
  args: {
    content: 'This is a tooltip on left',
    position: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip positioned to the left of the element.',
      },
    },
  },
};

export const Right: Story = {
  args: {
    content: 'This is a tooltip on right',
    position: 'right',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip positioned to the right of the element.',
      },
    },
  },
};

export const ShortText: Story = {
  args: {
    content: 'Help',
    position: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip with short text.',
      },
    },
  },
};

export const LongText: Story = {
  args: {
    content: 'This is a much longer tooltip text that demonstrates how the component handles extended content',
    position: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tooltip with longer text content.',
      },
    },
  },
};

export const InfoTooltip: Story = {
  args: {
    content: 'Additional information about this feature',
    position: 'right',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example tooltip for providing additional information.',
      },
    },
  },
};
