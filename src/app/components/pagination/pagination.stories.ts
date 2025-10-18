import type { Meta, StoryObj } from '@storybook/angular';
import { PaginationComponent } from './pagination';

const meta: Meta<PaginationComponent> = {
  title: 'Cashly/Pagination',
  component: PaginationComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Pagination Component

A minimalist pagination component with ellipsis support for large page counts, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-pagination
  [currentPage]="1"
  [totalPages]="10"
  size="md"
  (pageChange)="onPageChange($event)">
</cashly-pagination>
\`\`\`

## Features

- **Sizes**: Small (sm), Medium (md), Large (lg)
- **Navigation**: Previous and Next buttons
- **Smart Display**: Shows ellipsis for large page counts
- **Total Display**: Optional total page indicator
- **Events**: Emits page change events

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    currentPage: {
      control: { type: 'number' },
      description: 'Current active page',
    },
    totalPages: {
      control: { type: 'number' },
      description: 'Total number of pages',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Pagination size',
    },
    showTotal: {
      control: { type: 'boolean' },
      description: 'Show total page count',
    },
  },
};

export default meta;
type Story = StoryObj<PaginationComponent>;

export const Default: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
    size: 'md',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default pagination with 10 pages.',
      },
    },
  },
};

export const FewPages: Story = {
  args: {
    currentPage: 2,
    totalPages: 5,
    size: 'md',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination with few pages (no ellipsis).',
      },
    },
  },
};

export const ManyPages: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    size: 'md',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination with many pages (shows ellipsis).',
      },
    },
  },
};

export const FirstPage: Story = {
  args: {
    currentPage: 1,
    totalPages: 10,
    size: 'md',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination on first page (Previous disabled).',
      },
    },
  },
};

export const LastPage: Story = {
  args: {
    currentPage: 10,
    totalPages: 10,
    size: 'md',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination on last page (Next disabled).',
      },
    },
  },
};

export const Small: Story = {
  args: {
    currentPage: 3,
    totalPages: 10,
    size: 'sm',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Small sized pagination.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    currentPage: 3,
    totalPages: 10,
    size: 'lg',
    showTotal: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Large sized pagination.',
      },
    },
  },
};

export const WithoutTotal: Story = {
  args: {
    currentPage: 3,
    totalPages: 10,
    size: 'md',
    showTotal: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Pagination without total page count.',
      },
    },
  },
};
