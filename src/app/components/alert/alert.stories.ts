import type { Meta, StoryObj } from '@storybook/angular';
import { AlertComponent } from './alert';

const meta: Meta<AlertComponent> = {
  title: 'Cashly/Alert',
  component: AlertComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Alert Component

A versatile alert component for displaying important messages with different variants and styles.

## Usage

\`\`\`html
<cashly-alert
  title="Alert Title"
  message="Alert message"
  variant="default"
  [dismissible]="true">
</cashly-alert>
\`\`\`

## Features

- **Variants**: Default, Error, Warning, Success
- **Dismissible**: Optional close button
- **Icons**: Contextual icons for each variant
- **Flexible**: Support for custom content via ng-content

## Design

Clean and minimalist design with contextual colors for different message types.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Alert title',
    },
    message: {
      control: { type: 'text' },
      description: 'Alert message',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'error', 'warning', 'success'],
      description: 'Alert variant',
    },
    dismissible: {
      control: { type: 'boolean' },
      description: 'Show dismiss button',
    },
    icon: {
      control: { type: 'boolean' },
      description: 'Show icon',
    },
  },
};

export default meta;
type Story = StoryObj<AlertComponent>;

export const Default: Story = {
  args: {
    title: 'Information',
    message: 'This is a general informational message.',
    variant: 'default',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert with default style for informational messages.',
      },
    },
  },
};

export const Error: Story = {
  args: {
    title: 'Error',
    message: 'An error has occurred. Please try again.',
    variant: 'error',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Error alert for displaying error messages.',
      },
    },
  },
};

export const Warning: Story = {
  args: {
    title: 'Warning',
    message: 'This action may have consequences. Proceed with caution.',
    variant: 'warning',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Warning alert for cautionary messages.',
      },
    },
  },
};

export const Success: Story = {
  args: {
    title: 'Success',
    message: 'The operation completed successfully.',
    variant: 'success',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Success alert to confirm successful operations.',
      },
    },
  },
};

export const Dismissible: Story = {
  args: {
    title: 'Dismissible Message',
    message: 'This alert can be closed by the user.',
    variant: 'default',
    dismissible: true,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert with close button.',
      },
    },
  },
};

export const WithoutIcon: Story = {
  args: {
    title: 'Without Icon',
    message: 'This alert does not display an icon.',
    variant: 'default',
    dismissible: false,
    icon: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert without icon.',
      },
    },
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Title Only',
    message: '',
    variant: 'default',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert with title only, no message.',
      },
    },
  },
};

export const MessageOnly: Story = {
  args: {
    title: '',
    message: 'Just a message without title.',
    variant: 'default',
    dismissible: false,
    icon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Alert with message only, no title.',
      },
    },
  },
};
