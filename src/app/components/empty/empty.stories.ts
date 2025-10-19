import type { Meta, StoryObj } from '@storybook/angular';
import { EmptyComponent } from './empty';

const meta: Meta<EmptyComponent> = {
  title: 'Cashly/Empty',
  component: EmptyComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Empty Component

Minimalist and elegant empty state component for displaying placeholder content when no data is available.

## Usage

\`\`\`html
<cashly-empty
  title="No results found"
  description="Try adjusting your search or filter criteria"
  actionText="Clear filters"
  size="md"
  [showIcon]="true"
  (actionClick)="handleAction()">
</cashly-empty>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Custom Icon**: Support for custom icon content via projection
- **Action Button**: Optional action button with click event
- **Semantic HTML**: Uses proper semantic elements (section, figure, h3, p, button)
- **Design System**: Fully integrated with design system color variables

## Design

Minimalist design focused on clarity and user guidance during empty states.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Title text for the empty state',
    },
    description: {
      control: { type: 'text' },
      description: 'Description text providing additional context',
    },
    actionText: {
      control: { type: 'text' },
      description: 'Text for the optional action button',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the empty state component',
    },
    showIcon: {
      control: { type: 'boolean' },
      description: 'Show or hide the icon',
    },
    actionClick: {
      action: 'actionClick',
      description: 'Event emitted when action button is clicked',
    },
  },
};

export default meta;
type Story = StoryObj<EmptyComponent>;

export const Default: Story = {
  args: {
    title: 'No data available',
    description: 'There are no items to display at this time.',
    actionText: '',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default empty state with title, description, and default icon.',
      },
    },
  },
};

export const WithAction: Story = {
  args: {
    title: 'No results found',
    description:
      'Try adjusting your search or filter criteria to find what you are looking for.',
    actionText: 'Clear filters',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Empty state with an action button to help users take next steps.',
      },
    },
  },
};

export const NoIcon: Story = {
  args: {
    title: 'Nothing here yet',
    description: 'Start by adding your first item.',
    actionText: 'Add item',
    size: 'md',
    showIcon: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state without an icon for simpler layouts.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    title: 'No messages',
    description: 'Your inbox is empty.',
    actionText: '',
    size: 'sm',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small size variant for compact spaces.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    title: 'Welcome to your dashboard',
    description:
      "You haven't created any projects yet. Get started by creating your first project to see it appear here.",
    actionText: 'Create project',
    size: 'lg',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large size variant for prominent empty states.',
      },
    },
  },
};

export const SearchNoResults: Story = {
  args: {
    title: 'No results found',
    description:
      "We couldn't find any matches for your search. Try different keywords.",
    actionText: 'Clear search',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for search results scenarios.',
      },
    },
  },
};

export const EmptyList: Story = {
  args: {
    title: 'Your list is empty',
    description: 'Add items to your list to get started.',
    actionText: 'Add first item',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for list views.',
      },
    },
  },
};

export const NoPermissions: Story = {
  args: {
    title: 'Access restricted',
    description:
      "You don't have permission to view this content. Contact your administrator if you need access.",
    actionText: 'Go back',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for permission-related scenarios.',
      },
    },
  },
};

export const MinimalText: Story = {
  args: {
    title: 'No notifications',
    description: '',
    actionText: '',
    size: 'sm',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimal empty state with only a title.',
      },
    },
  },
};

export const LightMode: Story = {
  args: {
    title: 'No data available',
    description: 'There are no items to display at this time.',
    actionText: 'Refresh',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state in light mode using design system variables.',
      },
    },
    backgrounds: {
      default: 'light',
    },
  },
};

export const DarkMode: Story = {
  args: {
    title: 'No data available',
    description: 'There are no items to display at this time.',
    actionText: 'Refresh',
    size: 'md',
    showIcon: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state in dark mode using design system variables.',
      },
    },
    backgrounds: {
      default: 'dark',
    },
  },
};
