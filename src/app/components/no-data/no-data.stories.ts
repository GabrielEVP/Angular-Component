import type { Meta, StoryObj } from '@storybook/angular';
import { NoDataComponent } from './no-data';

const meta: Meta<NoDataComponent> = {
  title: 'Cashly/NoData',
  component: NoDataComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly No Data Component

Minimalist empty state component to display when no data or results are available.

## Usage

\`\`\`html
<cashly-no-data
  title="No results"
  description="No items found matching your search"
  icon="search"
  actionText="Clear filters"
  size="md"
  (actionClick)="handleAction()">
</cashly-no-data>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Icons**: Default, Search, Folder, File
- **Optional action**: Customizable action button
- **Titles and descriptions**: Fully customizable text
- **Events**: Emits event when action button is clicked

## Design

Minimalist centered and elegant design for empty states.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Empty state title',
    },
    description: {
      control: { type: 'text' },
      description: 'Empty state description',
    },
    icon: {
      control: { type: 'select' },
      options: ['default', 'search', 'folder', 'file'],
      description: 'Icon to display',
    },
    actionText: {
      control: { type: 'text' },
      description: 'Action button text (optional)',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Component size',
    },
  },
};

export default meta;
type Story = StoryObj<NoDataComponent>;

export const Default: Story = {
  args: {
    title: 'No data',
    description: 'No results found to display',
    icon: 'default',
    actionText: '',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default empty state without action.',
      },
    },
  },
};

export const WithAction: Story = {
  args: {
    title: 'No data',
    description: 'No results found to display',
    icon: 'default',
    actionText: 'Add new',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state with action button.',
      },
    },
  },
};

export const SearchEmpty: Story = {
  args: {
    title: 'No results found',
    description: 'Try different search terms',
    icon: 'search',
    actionText: 'Clear search',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for search with no results.',
      },
    },
  },
};

export const FolderEmpty: Story = {
  args: {
    title: 'Empty folder',
    description: 'This folder does not contain any files',
    icon: 'folder',
    actionText: 'Upload file',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for folder with no files.',
      },
    },
  },
};

export const FileEmpty: Story = {
  args: {
    title: 'No files',
    description: 'You have not added any documents yet',
    icon: 'file',
    actionText: 'Create document',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for file list.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    title: 'No notifications',
    description: 'You have no new notifications',
    icon: 'default',
    actionText: '',
    size: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state in small size.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    title: 'Welcome',
    description: 'Get started by adding your first project',
    icon: 'default',
    actionText: 'Create project',
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state in large size.',
      },
    },
  },
};

export const NoResults: Story = {
  args: {
    title: 'No results',
    description: 'No items match the applied filters',
    icon: 'search',
    actionText: 'Clear filters',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for filters with no results.',
      },
    },
  },
};

export const EmptyList: Story = {
  args: {
    title: 'Empty list',
    description: 'Add items to get started',
    icon: 'default',
    actionText: 'Add item',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state for lists with no items.',
      },
    },
  },
};

export const ErrorState: Story = {
  args: {
    title: 'Error loading',
    description: 'Could not load data. Please try again',
    icon: 'default',
    actionText: 'Retry',
    size: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Empty state used as error state.',
      },
    },
  },
};
