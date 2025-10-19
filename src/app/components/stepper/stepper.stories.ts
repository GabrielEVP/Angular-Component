import type { Meta, StoryObj } from '@storybook/angular';
import { StepperComponent } from './stepper';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';

const meta: Meta<StepperComponent> = {
  title: 'Cashly/Stepper',
  component: StepperComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, StepperComponent],
    }),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Stepper Component

A comprehensive multi-step progress indicator component with support for both horizontal and vertical orientations.

## Usage

\`\`\`html
<cashly-stepper
  [steps]="steps"
  [currentStep]="currentStep"
  orientation="horizontal"
  [clickableSteps]="true"
  (stepChange)="onStepChange($event)">
</cashly-stepper>
\`\`\`

## Features

- **Orientations**: Horizontal and Vertical layouts
- **States**: Pending, Active, Completed, Error
- **Navigation**: Previous/Next navigation with step clicking
- **Customization**: Optional descriptions and custom icons
- **Accessibility**: Full ARIA support with proper roles and labels
- **Responsive**: Adapts to light and dark modes

## Design

Minimalist design using the design system color palette with smooth transitions and clear visual hierarchy.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    steps: {
      control: { type: 'object' },
      description:
        'Array of step objects with title, description, state, and icon',
    },
    currentStep: {
      control: { type: 'number' },
      description: 'Current active step index (0-based)',
    },
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
      description: 'Stepper orientation',
    },
    clickableSteps: {
      control: { type: 'boolean' },
      description: 'Allow clicking on steps to navigate',
    },
  },
};

export default meta;
type Story = StoryObj<StepperComponent>;

export const HorizontalDefault: Story = {
  args: {
    steps: [
      { title: 'Account Setup', description: 'Create your account' },
      { title: 'Personal Info', description: 'Enter your details' },
      { title: 'Verification', description: 'Verify your email' },
      { title: 'Complete', description: 'Finish setup' },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Horizontal stepper with descriptions showing progress through a multi-step process.',
      },
    },
  },
};

export const HorizontalSimple: Story = {
  args: {
    steps: [
      { title: 'Step 1' },
      { title: 'Step 2' },
      { title: 'Step 3' },
      { title: 'Step 4' },
    ],
    currentStep: 2,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Horizontal stepper without descriptions for a cleaner look.',
      },
    },
  },
};

export const VerticalDefault: Story = {
  args: {
    steps: [
      { title: 'Order Placed', description: 'Your order has been received' },
      { title: 'Processing', description: 'We are preparing your order' },
      { title: 'Shipped', description: 'Your order is on the way' },
      { title: 'Delivered', description: 'Package delivered successfully' },
    ],
    currentStep: 1,
    orientation: 'vertical',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical stepper ideal for order tracking or process flows.',
      },
    },
  },
};

export const VerticalSimple: Story = {
  args: {
    steps: [
      { title: 'Basic Information' },
      { title: 'Contact Details' },
      { title: 'Address' },
      { title: 'Review' },
    ],
    currentStep: 0,
    orientation: 'vertical',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical stepper without descriptions.',
      },
    },
  },
};

export const AllStates: Story = {
  args: {
    steps: [
      {
        title: 'Completed Step',
        description: 'This step is done',
        state: 'completed',
      },
      {
        title: 'Active Step',
        description: 'Currently on this step',
        state: 'active',
      },
      {
        title: 'Pending Step',
        description: 'Not yet started',
        state: 'pending',
      },
      {
        title: 'Error Step',
        description: 'Something went wrong',
        state: 'error',
      },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Demonstrating all available step states: completed, active, pending, and error.',
      },
    },
  },
};

export const WithErrorState: Story = {
  args: {
    steps: [
      { title: 'Personal Info', description: 'Enter your details' },
      { title: 'Payment', description: 'Payment failed', state: 'error' },
      { title: 'Confirmation', description: 'Review and confirm' },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Stepper with an error state, typically used when a step fails validation.',
      },
    },
  },
};

export const NonClickableSteps: Story = {
  args: {
    steps: [
      { title: 'Step 1', description: 'First step' },
      { title: 'Step 2', description: 'Second step' },
      { title: 'Step 3', description: 'Third step' },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Stepper with non-clickable steps, useful for linear processes where users must complete steps in order.',
      },
    },
  },
};

export const ManySteps: Story = {
  args: {
    steps: [
      { title: 'Step 1', description: 'Getting started' },
      { title: 'Step 2', description: 'Configuration' },
      { title: 'Step 3', description: 'Customization' },
      { title: 'Step 4', description: 'Integration' },
      { title: 'Step 5', description: 'Testing' },
      { title: 'Step 6', description: 'Deployment' },
    ],
    currentStep: 3,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Horizontal stepper with many steps.',
      },
    },
  },
};

export const VerticalManySteps: Story = {
  args: {
    steps: [
      {
        title: 'Application Received',
        description: 'Your application was submitted',
      },
      {
        title: 'Document Review',
        description: 'We are reviewing your documents',
      },
      {
        title: 'Background Check',
        description: 'Conducting background verification',
      },
      {
        title: 'Interview Scheduled',
        description: 'Interview with hiring manager',
      },
      { title: 'Final Review', description: 'Final decision pending' },
      { title: 'Offer Extended', description: 'Congratulations!' },
    ],
    currentStep: 2,
    orientation: 'vertical',
    clickableSteps: true,
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story:
          'Vertical stepper with multiple steps showing an application process.',
      },
    },
  },
};

export const CustomIcons: Story = {
  args: {
    steps: [
      { title: 'Cart', description: 'Review items', icon: '🛒' },
      { title: 'Shipping', description: 'Enter address', icon: '📦' },
      { title: 'Payment', description: 'Payment details', icon: '💳' },
      { title: 'Done', description: 'Order complete', icon: '✓' },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Stepper with custom icons for each step.',
      },
    },
  },
};

export const ProgressTracker: Story = {
  args: {
    steps: [
      { title: 'Order Placed' },
      { title: 'Processing' },
      { title: 'Shipped' },
      { title: 'Out for Delivery' },
      { title: 'Delivered' },
    ],
    currentStep: 2,
    orientation: 'horizontal',
    clickableSteps: false,
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'Simple progress tracker for order status.',
      },
    },
  },
};

export const ThreeSteps: Story = {
  args: {
    steps: [
      { title: 'Select', description: 'Choose your plan' },
      { title: 'Configure', description: 'Customize settings' },
      { title: 'Deploy', description: 'Launch your application' },
    ],
    currentStep: 0,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Simple three-step process.',
      },
    },
  },
};

export const VerticalThreeSteps: Story = {
  args: {
    steps: [
      { title: 'Upload', description: 'Upload your files' },
      { title: 'Process', description: 'Processing data' },
      { title: 'Download', description: 'Get your results' },
    ],
    currentStep: 1,
    orientation: 'vertical',
    clickableSteps: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Vertical three-step process.',
      },
    },
  },
};

export const LightMode: Story = {
  args: {
    steps: [
      { title: 'Start', description: 'Begin your journey' },
      { title: 'Progress', description: 'Making progress' },
      { title: 'Finish', description: 'Complete the task' },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  parameters: {
    backgrounds: { default: 'light' },
    docs: {
      description: {
        story: 'Stepper in light mode using design system colors.',
      },
    },
  },
};

export const DarkMode: Story = {
  args: {
    steps: [
      { title: 'Start', description: 'Begin your journey' },
      { title: 'Progress', description: 'Making progress' },
      { title: 'Finish', description: 'Complete the task' },
    ],
    currentStep: 1,
    orientation: 'horizontal',
    clickableSteps: true,
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary rounded-lg">${story}</div>`,
    }),
  ],
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Stepper in dark mode with design system dark theme colors.',
      },
    },
  },
};
