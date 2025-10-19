import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { PopoverComponent } from './popover';
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'popover-wrapper',
  standalone: true,
  imports: [CommonModule, PopoverComponent],
  template: `
    <div class="flex items-center justify-center min-h-[400px]">
      <cashly-popover [content]="content" [position]="position">
        <button
          class="px-4 py-2 text-sm font-medium text-ds-primary-text bg-ds-primary rounded-md hover:bg-ds-primary/90 transition-colors"
        >
          Click me
        </button>
      </cashly-popover>
    </div>
  `,
})
class PopoverWrapperComponent {
  @Input() content: string = '';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';
}

@Component({
  selector: 'popover-custom-content-wrapper',
  standalone: true,
  imports: [CommonModule, PopoverComponent],
  template: `
    <div class="flex items-center justify-center min-h-[400px]">
      <cashly-popover position="top">
        <button
          class="px-4 py-2 text-sm font-medium text-ds-primary-text bg-ds-primary rounded-md hover:bg-ds-primary/90 transition-colors"
        >
          Custom Content
        </button>
        <div popover-content class="min-w-[250px]">
          <header class="mb-2">
            <h3 class="text-base font-semibold text-ds-text-primary m-0">
              Popover Title
            </h3>
          </header>
          <section class="mb-3">
            <p class="text-sm text-ds-text-secondary m-0">
              This is a custom popover with structured content including header,
              body sections, and footer actions.
            </p>
          </section>
          <footer class="flex gap-2 pt-2 border-t border-ds-border">
            <button
              class="px-3 py-1.5 text-xs font-medium text-ds-primary-text bg-ds-primary rounded-md hover:bg-ds-primary/90 transition-colors"
            >
              Confirm
            </button>
            <button
              class="px-3 py-1.5 text-xs font-medium text-ds-text-primary border border-ds-border rounded-md hover:bg-ds-bg-secondary transition-colors"
            >
              Cancel
            </button>
          </footer>
        </div>
      </cashly-popover>
    </div>
  `,
})
class PopoverCustomContentWrapperComponent {}

const meta: Meta<PopoverComponent> = {
  title: 'Cashly/Popover',
  component: PopoverComponent,
  decorators: [
    moduleMetadata({
      imports: [PopoverWrapperComponent, PopoverCustomContentWrapperComponent],
    }),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Popover Component

A floating content container that appears on click with support for multiple positions.

## Usage

\`\`\`html
<cashly-popover
  content="Popover content"
  position="top">
  <button>Click me</button>
</cashly-popover>
\`\`\`

## Features

- **Positions**: Top, Bottom, Left, Right
- **Arrow**: Directional arrow indicator
- **Click trigger**: Opens on click
- **Outside click**: Closes when clicking outside
- **ESC key**: Closes when pressing ESC
- **Custom content**: Support for complex content via ng-content
- **Accessible**: Proper ARIA attributes

## Design

Uses design system variables for consistent theming across light and dark modes.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    content: {
      control: { type: 'text' },
      description: 'Popover content',
    },
    position: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Popover position',
    },
  },
  render: args => ({
    props: args,
    template: `
      <div class="flex items-center justify-center min-h-[400px]">
        <cashly-popover [content]="content" [position]="position">
          <button
            class="px-4 py-2 text-sm font-medium text-ds-primary-text bg-ds-primary rounded-md hover:bg-ds-primary/90 transition-colors">
            Click me
          </button>
        </cashly-popover>
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<PopoverComponent>;

export const Top: Story = {
  args: {
    content: 'This is a popover on top',
    position: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Popover positioned above the trigger element.',
      },
    },
  },
};

export const Bottom: Story = {
  args: {
    content: 'This is a popover on bottom',
    position: 'bottom',
  },
  parameters: {
    docs: {
      description: {
        story: 'Popover positioned below the trigger element.',
      },
    },
  },
};

export const Left: Story = {
  args: {
    content: 'This is a popover on left',
    position: 'left',
  },
  parameters: {
    docs: {
      description: {
        story: 'Popover positioned to the left of the trigger element.',
      },
    },
  },
};

export const Right: Story = {
  args: {
    content: 'This is a popover on right',
    position: 'right',
  },
  parameters: {
    docs: {
      description: {
        story: 'Popover positioned to the right of the trigger element.',
      },
    },
  },
};

export const WithCustomContent: Story = {
  render: () => ({
    template: `
      <div class="flex items-center justify-center min-h-[400px]">
        <cashly-popover position="top">
          <button
            class="px-4 py-2 text-sm font-medium text-ds-primary-text bg-ds-primary rounded-md hover:bg-ds-primary/90 transition-colors">
            Custom Content
          </button>
          <div popover-content class="min-w-[250px]">
            <header class="mb-2">
              <h3 class="text-base font-semibold text-ds-text-primary m-0">
                Popover Title
              </h3>
            </header>
            <section class="mb-3">
              <p class="text-sm text-ds-text-secondary m-0">
                This is a custom popover with structured content including header,
                body sections, and footer actions.
              </p>
            </section>
            <footer class="flex gap-2 pt-2 border-t border-ds-border">
              <button
                class="px-3 py-1.5 text-xs font-medium text-ds-primary-text bg-ds-primary rounded-md hover:bg-ds-primary/90 transition-colors">
                Confirm
              </button>
              <button
                class="px-3 py-1.5 text-xs font-medium text-ds-text-primary border border-ds-border rounded-md hover:bg-ds-bg-secondary transition-colors">
                Cancel
              </button>
            </footer>
          </div>
        </cashly-popover>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Popover with custom structured content using semantic HTML elements.',
      },
    },
  },
};

export const LightMode: Story = {
  args: {
    content: 'Popover in light mode',
    position: 'top',
  },
  parameters: {
    backgrounds: { default: 'light' },
    docs: {
      description: {
        story: 'Popover appearance in light mode theme.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    content: 'Popover in dark mode',
    position: 'top',
  },
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Popover appearance in dark mode theme.',
      },
    },
  },
};

export const InfoPopover: Story = {
  args: {
    content: 'Additional information about this feature',
    position: 'right',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example popover for providing additional information.',
      },
    },
  },
};

export const HelpPopover: Story = {
  render: () => ({
    template: `
      <div class="flex items-center justify-center min-h-[400px]">
        <cashly-popover position="bottom">
          <button
            class="w-6 h-6 flex items-center justify-center text-xs font-bold text-white bg-blue-500 rounded-full hover:bg-blue-600 transition-colors">
            ?
          </button>
          <div popover-content class="min-w-[200px]">
            <header class="mb-2">
              <h4 class="text-sm font-semibold text-ds-text-primary m-0">
                Need help?
              </h4>
            </header>
            <section>
              <p class="text-xs text-ds-text-secondary m-0">
                Click here to learn more about this feature and how to use it
                effectively.
              </p>
            </section>
          </div>
        </cashly-popover>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Help popover with icon trigger and structured content.',
      },
    },
  },
};
