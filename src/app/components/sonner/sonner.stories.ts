import type { Meta, StoryObj } from '@storybook/angular';
import { SonnerComponent } from './sonner';
import { SonnerService } from './sonner.service';
import { applicationConfig } from '@storybook/angular';
import { provideAnimations } from '@angular/platform-browser/animations';

const meta: Meta<SonnerComponent> = {
  title: 'Cashly/Sonner',
  component: SonnerComponent,
  decorators: [
    applicationConfig({
      providers: [SonnerService, provideAnimations()],
    }),
  ],
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: { type: 'select' },
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
      description: 'Position of toast notifications on screen',
    },
  },
};

export default meta;
type Story = StoryObj<SonnerComponent>;

export const Success: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.success('Operation completed successfully!');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-success text-white rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Success Toast
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const Error: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.error('An error occurred. Please try again.');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-error text-white rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Error Toast
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const Warning: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.warning('Warning: This action cannot be undone.');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-warning text-white rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Warning Toast
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const Info: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.info('Here is some useful information for you.');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-info text-white rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Info Toast
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const MultipleToasts: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showMultiple: (sonnerService: SonnerService) => {
        sonnerService.success('First notification');
        setTimeout(() => sonnerService.error('Second notification'), 300);
        setTimeout(() => sonnerService.warning('Third notification'), 600);
        setTimeout(() => sonnerService.info('Fourth notification'), 900);
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showMultiple(sonnerService)"
        >
          Show Multiple Toasts
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const TopLeft: Story = {
  args: {
    position: 'top-left',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.success('Toast positioned at top-left');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Toast (Top Left)
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const BottomRight: Story = {
  args: {
    position: 'bottom-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.info('Toast positioned at bottom-right');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Toast (Bottom Right)
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const BottomLeft: Story = {
  args: {
    position: 'bottom-left',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.warning('Toast positioned at bottom-left');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Toast (Bottom Left)
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const DarkMode: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.success('Dark mode toast notification');
      },
    },
    template: `
      <div class="dark min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Toast (Dark Mode)
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const LightMode: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.info('Light mode toast notification');
      },
    },
    template: `
      <div class="light min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Toast (Light Mode)
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const LongMessage: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showToast: (sonnerService: SonnerService) => {
        sonnerService.info(
          'This is a very long toast message that demonstrates how the component handles extended text content. The message should wrap properly and maintain readability while fitting within the toast container dimensions.'
        );
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <button
          class="px-6 py-3 bg-ds-primary text-ds-primary-text rounded-lg hover:opacity-90 transition-opacity"
          (click)="showToast(sonnerService)"
        >
          Show Long Message Toast
        </button>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) {
      setTimeout(() => {
        (button as HTMLButtonElement).click();
      }, 500);
    }
  },
};

export const CustomDuration: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showShort: (sonnerService: SonnerService) => {
        sonnerService.success('Short duration (2s)', 2000);
      },
      showLong: (sonnerService: SonnerService) => {
        sonnerService.info('Long duration (8s)', 8000);
      },
      showPersistent: (sonnerService: SonnerService) => {
        sonnerService.warning('Persistent (no auto-dismiss)', 0);
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <div class="flex gap-4">
          <button
            class="px-6 py-3 bg-ds-success text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showShort(sonnerService)"
          >
            Short (2s)
          </button>
          <button
            class="px-6 py-3 bg-ds-info text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showLong(sonnerService)"
          >
            Long (8s)
          </button>
          <button
            class="px-6 py-3 bg-ds-warning text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showPersistent(sonnerService)"
          >
            Persistent
          </button>
        </div>
      </div>
    `,
  }),
};

export const AllTypes: Story = {
  args: {
    position: 'top-right',
  },
  render: args => ({
    props: {
      ...args,
      showSuccess: (sonnerService: SonnerService) => {
        sonnerService.success('Success message');
      },
      showError: (sonnerService: SonnerService) => {
        sonnerService.error('Error message');
      },
      showWarning: (sonnerService: SonnerService) => {
        sonnerService.warning('Warning message');
      },
      showInfo: (sonnerService: SonnerService) => {
        sonnerService.info('Info message');
      },
    },
    template: `
      <div class="min-h-screen bg-ds-bg-primary p-8">
        <cashly-sonner [position]="position"></cashly-sonner>
        <div class="flex flex-wrap gap-4">
          <button
            class="px-6 py-3 bg-ds-success text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showSuccess(sonnerService)"
          >
            Success
          </button>
          <button
            class="px-6 py-3 bg-ds-error text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showError(sonnerService)"
          >
            Error
          </button>
          <button
            class="px-6 py-3 bg-ds-warning text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showWarning(sonnerService)"
          >
            Warning
          </button>
          <button
            class="px-6 py-3 bg-ds-info text-white rounded-lg hover:opacity-90 transition-opacity"
            (click)="showInfo(sonnerService)"
          >
            Info
          </button>
        </div>
      </div>
    `,
  }),
};
