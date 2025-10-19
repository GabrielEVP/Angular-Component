import type { Meta, StoryObj } from '@storybook/angular';
import { TableComponent } from './table';

const meta: Meta<TableComponent> = {
  title: 'Cashly/Table',
  component: TableComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly Table Component

A responsive table component for displaying tabular data.

## Usage

\`\`\`html
<cashly-table [caption]="'Users List'">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>John Doe</td>
      <td>john@example.com</td>
      <td>Admin</td>
    </tr>
  </tbody>
</cashly-table>
\`\`\`

## Features

- **Size Variants**: Small, medium, and large sizes
- **Table Variants**: Default, striped, and bordered styles
- **Hover Effect**: Optional row hover highlighting
- **Sticky Header**: Keep header visible while scrolling
- **Compact Mode**: Reduced padding for dense data
- **Full Width**: Control table width behavior
- **Caption Support**: Optional table caption
- **Responsive**: Horizontal scroll on overflow
- **Accessibility**: ARIA attributes and semantic HTML
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')
- \`variant\`: Visual variant - 'default', 'striped', 'bordered' (default: 'default')
- \`hoverable\`: Enable hover effect on rows (default: false)
- \`stickyHeader\`: Make header sticky (default: false)
- \`compact\`: Use compact padding (default: false)
- \`fullWidth\`: Use full container width (default: true)
- \`caption\`: Table caption text
- \`ariaLabel\`: Accessibility label
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the table',
    },
    variant: {
      control: 'select',
      options: ['default', 'striped', 'bordered'],
      description: 'Visual variant of the table',
    },
  },
};

export default meta;
type Story = StoryObj<TableComponent>;

export const Default: Story = {
  render: args => ({
    props: args,
    template: `
      <cashly-table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john@example.com</td>
            <td>Admin</td>
          </tr>
          <tr>
            <td>Jane Smith</td>
            <td>jane@example.com</td>
            <td>Editor</td>
          </tr>
          <tr>
            <td>Bob Johnson</td>
            <td>bob@example.com</td>
            <td>Viewer</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Default table with basic styling.',
      },
    },
  },
};

export const WithCaption: Story = {
  args: {
    caption: 'User Directory',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [caption]="caption">
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Alice Williams</td>
            <td>Engineering</td>
            <td>Active</td>
          </tr>
          <tr>
            <td>Charlie Brown</td>
            <td>Marketing</td>
            <td>Active</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Table with caption text.',
      },
    },
  },
};

export const Striped: Story = {
  args: {
    variant: 'striped',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [variant]="variant">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Laptop</td>
            <td>$999.99</td>
            <td>25</td>
          </tr>
          <tr>
            <td>Mouse</td>
            <td>$29.99</td>
            <td>150</td>
          </tr>
          <tr>
            <td>Keyboard</td>
            <td>$79.99</td>
            <td>80</td>
          </tr>
          <tr>
            <td>Monitor</td>
            <td>$299.99</td>
            <td>45</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Table with alternating row colors.',
      },
    },
  },
};

export const Bordered: Story = {
  args: {
    variant: 'bordered',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [variant]="variant">
        <thead>
          <tr>
            <th>ID</th>
            <th>Task</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Design homepage</td>
            <td>High</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Write documentation</td>
            <td>Medium</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Fix bugs</td>
            <td>Low</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Table with borders on all cells.',
      },
    },
  },
};

export const Hoverable: Story = {
  args: {
    hoverable: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [hoverable]="hoverable">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>#12345</td>
            <td>John Doe</td>
            <td>$250.00</td>
            <td>Completed</td>
          </tr>
          <tr>
            <td>#12346</td>
            <td>Jane Smith</td>
            <td>$180.50</td>
            <td>Pending</td>
          </tr>
          <tr>
            <td>#12347</td>
            <td>Bob Johnson</td>
            <td>$420.75</td>
            <td>Completed</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Table with hover effect on rows.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [size]="size">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>A01</td>
            <td>Alpha</td>
            <td>100</td>
          </tr>
          <tr>
            <td>B02</td>
            <td>Beta</td>
            <td>200</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Small size table with compact text.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [size]="size">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Introduction</td>
            <td>Overview of the project and its goals</td>
          </tr>
          <tr>
            <td>Implementation</td>
            <td>Technical details and architecture</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Large size table with more spacious layout.',
      },
    },
  },
};

export const Compact: Story = {
  args: {
    compact: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table [compact]="compact">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Alice</td>
            <td>28</td>
            <td>NYC</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Bob</td>
            <td>34</td>
            <td>LA</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Charlie</td>
            <td>22</td>
            <td>SF</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Compact table with reduced padding.',
      },
    },
  },
};

export const StickyHeader: Story = {
  args: {
    stickyHeader: true,
  },
  render: args => ({
    props: args,
    template: `
      <div style="max-height: 300px; overflow-y: auto;">
        <cashly-table [stickyHeader]="stickyHeader">
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let i of [1,2,3,4,5,6,7,8,9,10]">
              <td>Item {{i}}</td>
              <td>{{i * 10}}</td>
              <td>\${{i * 9.99}}</td>
            </tr>
          </tbody>
        </cashly-table>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Table with sticky header that stays visible while scrolling.',
      },
    },
  },
};

export const ComplexTable: Story = {
  args: {
    variant: 'striped',
    hoverable: true,
    caption: 'Employee Performance Report Q4 2024',
  },
  render: args => ({
    props: args,
    template: `
      <cashly-table
        [variant]="variant"
        [hoverable]="hoverable"
        [caption]="caption"
      >
        <thead>
          <tr>
            <th>Employee</th>
            <th>Department</th>
            <th>Sales</th>
            <th>Target</th>
            <th>Achievement</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="font-medium">Sarah Connor</td>
            <td>Sales</td>
            <td>$125,000</td>
            <td>$100,000</td>
            <td><span class="text-green-600">125%</span></td>
          </tr>
          <tr>
            <td class="font-medium">John McClane</td>
            <td>Marketing</td>
            <td>$85,000</td>
            <td>$90,000</td>
            <td><span class="text-yellow-600">94%</span></td>
          </tr>
          <tr>
            <td class="font-medium">Ellen Ripley</td>
            <td>Engineering</td>
            <td>$110,000</td>
            <td>$95,000</td>
            <td><span class="text-green-600">116%</span></td>
          </tr>
          <tr>
            <td class="font-medium">Neo Anderson</td>
            <td>IT</td>
            <td>$75,000</td>
            <td>$80,000</td>
            <td><span class="text-red-600">94%</span></td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="font-semibold bg-ds-bg-secondary">
            <td colspan="2">Total</td>
            <td>$395,000</td>
            <td>$365,000</td>
            <td>108%</td>
          </tr>
        </tfoot>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Complex table with caption, striped rows, hover effect, and footer.',
      },
    },
  },
};

export const ResponsiveTable: Story = {
  render: args => ({
    props: args,
    template: `
      <cashly-table [hoverable]="true">
        <thead>
          <tr>
            <th>Date</th>
            <th>Transaction</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Category</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>2024-10-15</td>
            <td>Office Supplies</td>
            <td>$250.00</td>
            <td>Approved</td>
            <td>Expenses</td>
            <td>Paper, pens, folders</td>
          </tr>
          <tr>
            <td>2024-10-16</td>
            <td>Client Dinner</td>
            <td>$450.00</td>
            <td>Pending</td>
            <td>Entertainment</td>
            <td>Meeting with ABC Corp</td>
          </tr>
          <tr>
            <td>2024-10-17</td>
            <td>Software License</td>
            <td>$1,200.00</td>
            <td>Approved</td>
            <td>Software</td>
            <td>Annual renewal</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Responsive table with horizontal scroll on small screens.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: args => ({
    props: args,
    template: `
      <cashly-table [variant]="'striped'" [hoverable]="true">
        <thead>
          <tr>
            <th>Name</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Admin User</td>
            <td>Administrator</td>
            <td>Active</td>
          </tr>
          <tr>
            <td>Regular User</td>
            <td>Member</td>
            <td>Active</td>
          </tr>
          <tr>
            <td>Guest User</td>
            <td>Guest</td>
            <td>Inactive</td>
          </tr>
        </tbody>
      </cashly-table>
    `,
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Table component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
