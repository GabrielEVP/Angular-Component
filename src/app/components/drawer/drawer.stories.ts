import type { Meta, StoryObj } from '@storybook/angular';
import { DrawerComponent } from './drawer';

const meta: Meta<DrawerComponent> = {
  title: 'Cashly/Drawer',
  component: DrawerComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Drawer Component

A slide-out panel component that appears from screen edges.

## Usage

\`\`\`html
<cashly-drawer
  [(isOpen)]="isOpen"
  position="right"
  title="Drawer Title"
  (onClose)="handleClose()">
  <p>Drawer content goes here</p>
</cashly-drawer>
\`\`\`

## Features

- **Positions**: Left, Right, Top, Bottom
- **Backdrop**: Overlay with blur effect
- **Close Options**: Close button, backdrop click, ESC key
- **Animations**: Smooth slide-in transitions
- **Accessibility**: Proper ARIA attributes and keyboard support

## Design

Elevated panel with smooth animations and semantic HTML structure.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: { type: 'boolean' },
      description: 'Drawer open state',
    },
    position: {
      control: { type: 'select' },
      options: ['left', 'right', 'top', 'bottom'],
      description: 'Drawer position',
    },
    title: {
      control: { type: 'text' },
      description: 'Drawer title',
    },
    showCloseButton: {
      control: { type: 'boolean' },
      description: 'Show close button',
    },
    closeOnBackdrop: {
      control: { type: 'boolean' },
      description: 'Close on backdrop click',
    },
    closeOnEsc: {
      control: { type: 'boolean' },
      description: 'Close on ESC key',
    },
  },
};

export default meta;
type Story = StoryObj<DrawerComponent>;

export const FromRight: Story = {
  args: {
    isOpen: true,
    position: 'right',
    title: 'Drawer from Right',
    showCloseButton: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-4">
          <p class="text-ds-text-primary">This drawer slides in from the right side of the screen.</p>
          <p class="text-ds-text-secondary">You can close it by clicking the X button, clicking outside, or pressing ESC.</p>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer sliding from the right side of the screen.',
      },
    },
  },
};

export const FromLeft: Story = {
  args: {
    isOpen: true,
    position: 'left',
    title: 'Drawer from Left',
    showCloseButton: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-4">
          <p class="text-ds-text-primary">This drawer slides in from the left side of the screen.</p>
          <p class="text-ds-text-secondary">Perfect for navigation menus or sidebars.</p>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer sliding from the left side of the screen.',
      },
    },
  },
};

export const FromTop: Story = {
  args: {
    isOpen: true,
    position: 'top',
    title: 'Drawer from Top',
    showCloseButton: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-4">
          <p class="text-ds-text-primary">This drawer slides in from the top of the screen.</p>
          <p class="text-ds-text-secondary">Useful for notifications or announcements.</p>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer sliding from the top of the screen.',
      },
    },
  },
};

export const FromBottom: Story = {
  args: {
    isOpen: true,
    position: 'bottom',
    title: 'Drawer from Bottom',
    showCloseButton: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-4">
          <p class="text-ds-text-primary">This drawer slides in from the bottom of the screen.</p>
          <p class="text-ds-text-secondary">Great for mobile sheets or action panels.</p>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer sliding from the bottom of the screen.',
      },
    },
  },
};

export const WithCustomContent: Story = {
  args: {
    isOpen: true,
    position: 'right',
    title: 'User Profile',
    showCloseButton: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-6">
          <div class="flex items-center space-x-4">
            <div class="w-16 h-16 rounded-full bg-ds-bg-secondary flex items-center justify-center">
              <span class="text-2xl text-ds-text-primary">JD</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-ds-text-primary">John Doe</h3>
              <p class="text-sm text-ds-text-secondary">john.doe@example.com</p>
            </div>
          </div>

          <div class="border-t border-ds-border pt-4">
            <h4 class="text-sm font-semibold text-ds-text-primary mb-3">Account Settings</h4>
            <nav class="space-y-2">
              <a href="#" class="block px-3 py-2 rounded-md text-ds-text-primary hover:bg-ds-bg-secondary transition-colors">Profile</a>
              <a href="#" class="block px-3 py-2 rounded-md text-ds-text-primary hover:bg-ds-bg-secondary transition-colors">Security</a>
              <a href="#" class="block px-3 py-2 rounded-md text-ds-text-primary hover:bg-ds-bg-secondary transition-colors">Notifications</a>
              <a href="#" class="block px-3 py-2 rounded-md text-ds-text-primary hover:bg-ds-bg-secondary transition-colors">Preferences</a>
            </nav>
          </div>

          <div class="border-t border-ds-border pt-4">
            <button class="w-full px-4 py-2 text-sm font-medium text-ds-error bg-ds-bg-secondary rounded-md hover:bg-red-50 transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Drawer with custom content including user profile and navigation.',
      },
    },
  },
};

export const WithoutHeader: Story = {
  args: {
    isOpen: true,
    position: 'right',
    title: '',
    showCloseButton: false,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-4">
          <h3 class="text-xl font-bold text-ds-text-primary">Custom Header</h3>
          <p class="text-ds-text-primary">This drawer has no built-in header.</p>
          <p class="text-ds-text-secondary">You can close it by clicking outside or pressing ESC.</p>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer without header section for full content control.',
      },
    },
  },
};

export const NoBackdropClose: Story = {
  args: {
    isOpen: true,
    position: 'right',
    title: 'Persistent Drawer',
    showCloseButton: true,
    closeOnBackdrop: false,
    closeOnEsc: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <div class="space-y-4">
          <p class="text-ds-text-primary">This drawer cannot be closed by clicking outside or pressing ESC.</p>
          <p class="text-ds-text-secondary">You must use the close button to dismiss it.</p>
          <p class="text-ds-text-secondary">Useful for important forms or critical actions.</p>
        </div>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer that can only be closed using the close button.',
      },
    },
  },
};

export const WithForm: Story = {
  args: {
    isOpen: true,
    position: 'right',
    title: 'Create New Task',
    showCloseButton: true,
    closeOnBackdrop: true,
    closeOnEsc: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-drawer
        [isOpen]="isOpen"
        [position]="position"
        [title]="title"
        [showCloseButton]="showCloseButton"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEsc]="closeOnEsc">
        <form class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">Task Name</label>
            <input
              type="text"
              class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary focus:outline-none focus:ring-2 focus:ring-ds-focus"
              placeholder="Enter task name"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">Description</label>
            <textarea
              class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary focus:outline-none focus:ring-2 focus:ring-ds-focus resize-none"
              rows="4"
              placeholder="Enter task description"
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">Priority</label>
            <select class="w-full px-3 py-2 border border-ds-border rounded-md bg-ds-bg-primary text-ds-text-primary focus:outline-none focus:ring-2 focus:ring-ds-focus">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div class="flex gap-3 pt-4">
            <button type="button" class="flex-1 px-4 py-2 text-sm font-medium text-ds-text-primary bg-ds-bg-secondary rounded-md hover:bg-ds-bg-tertiary transition-colors">
              Cancel
            </button>
            <button type="submit" class="flex-1 px-4 py-2 text-sm font-medium text-ds-bg-primary bg-ds-text-primary rounded-md hover:opacity-90 transition-opacity">
              Create Task
            </button>
          </div>
        </form>
      </cashly-drawer>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Drawer with form content for creating new items.',
      },
    },
  },
};
