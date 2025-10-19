import type { Meta, StoryObj } from '@storybook/angular';
import { DataTableComponent } from './data-table';

interface User extends Record<string, unknown> {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const meta: Meta<DataTableComponent<User>> = {
  title: 'Cashly/DataTable',
  component: DataTableComponent,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Cashly DataTable Component

An advanced data table with sorting, filtering, pagination, and selection.

## Usage

\`\`\`html
<cashly-data-table
  [data]="users"
  [columns]="columns"
  [pagination]="true"
  [selectable]="true"
></cashly-data-table>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<DataTableComponent<User>>;

const sampleData: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'User',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'User',
    status: 'Inactive',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'Editor',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    role: 'User',
    status: 'Active',
  },
];

const columns = [
  { key: 'id' as keyof User, label: 'ID', sortable: true, width: '80px' },
  { key: 'name' as keyof User, label: 'Name', sortable: true },
  { key: 'email' as keyof User, label: 'Email', sortable: true },
  { key: 'role' as keyof User, label: 'Role', sortable: true },
  { key: 'status' as keyof User, label: 'Status', sortable: true },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns,
    striped: false,
    hoverable: true,
  },
};

export const WithPagination: Story = {
  args: {
    data: Array.from({ length: 25 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'User', 'Editor'][i % 3],
      status: ['Active', 'Inactive'][i % 2],
    })),
    columns,
    pagination: true,
    pageSize: 10,
  },
};

export const WithSelection: Story = {
  args: {
    data: sampleData,
    columns,
    selectable: true,
    striped: true,
  },
};

export const Loading: Story = {
  args: {
    data: sampleData,
    columns,
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    emptyMessage: 'No users found',
  },
};

export const FullFeatured: Story = {
  args: {
    data: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['Admin', 'User', 'Editor'][i % 3],
      status: ['Active', 'Inactive'][i % 2],
    })),
    columns,
    pagination: true,
    pageSize: 10,
    selectable: true,
    striped: true,
    hoverable: true,
  },
};

export const DarkMode: Story = {
  args: {
    ...FullFeatured.args,
  },
  render: args => ({
    props: args,
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary rounded-lg">
          <cashly-data-table
            [data]="data"
            [columns]="columns"
            [pagination]="pagination"
            [pageSize]="pageSize"
            [selectable]="selectable"
            [striped]="striped"
            [hoverable]="hoverable"
          ></cashly-data-table>
        </div>
      </div>
    `,
  }),
};
