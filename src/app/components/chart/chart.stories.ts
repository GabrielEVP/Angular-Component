import type { Meta, StoryObj } from '@storybook/angular';
import { ChartComponent } from './chart';

const meta: Meta<ChartComponent> = {
  title: 'Cashly/Chart',
  component: ChartComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Chart Component

A professional, Chart.js-inspired chart component with stunning visual effects and smooth animations, built with SVG and design system integration.

## Features

- **5 Chart Types**: Line, Bar, Pie, Doughnut, Area
- **4 Sizes**: sm (200px), md (300px), lg (400px), xl (500px)
- **Responsive**: SVG-based with automatic scaling
- **Accessible**: Semantic HTML with ARIA attributes
- **Interactive**: Tooltips on hover with smooth animations
- **Professional Effects**: Gradients, shadows, rounded corners, smooth transitions
- **Customizable**: Colors, legends, grid lines
- **Loading & Empty States**: Built-in loading skeleton and empty state
- **Animated**: Draw-in animations for lines, fade-in for charts, grow animations for bars

## Usage

\`\`\`html
<!-- Pie Chart -->
<cashly-chart
  type="pie"
  [data]="[
    { label: 'Sales', value: 100 },
    { label: 'Marketing', value: 50 }
  ]"
  title="Revenue Breakdown"
  size="md"
></cashly-chart>

<!-- Line Chart -->
<cashly-chart
  type="line"
  [datasets]="[
    { label: 'Revenue', data: [10, 20, 30, 40] }
  ]"
  [labels]="['Q1', 'Q2', 'Q3', 'Q4']"
  title="Quarterly Revenue"
></cashly-chart>
\`\`\`

## Chart Types

- **Line**: Best for trends over time
- **Bar**: Best for comparing values
- **Pie**: Best for showing proportions
- **Doughnut**: Like pie, with a hole in the center
- **Area**: Like line, with filled area under the curve
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['line', 'bar', 'pie', 'doughnut', 'area'],
      description: 'Chart type',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Chart size',
    },
    showLegend: {
      control: { type: 'boolean' },
      description: 'Show/hide legend',
    },
    showGrid: {
      control: { type: 'boolean' },
      description: 'Show/hide grid lines',
    },
    showTooltip: {
      control: { type: 'boolean' },
      description: 'Enable/disable tooltips',
    },
    loading: {
      control: { type: 'boolean' },
      description: 'Loading state',
    },
  },
};

export default meta;
type Story = StoryObj<ChartComponent>;

export const LineChart: Story = {
  args: {
    type: 'line',
    size: 'md',
    datasets: [
      {
        label: 'Income',
        data: [3000, 4500, 3800, 5200, 4800, 6000],
        color: '#10B981',
      },
      {
        label: 'Expenses',
        data: [2000, 2500, 3000, 2800, 3500, 4000],
        color: '#EF4444',
      },
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    title: 'Income vs Expenses',
    showLegend: true,
    showGrid: true,
    showTooltip: true,
  },
};

export const BarChart: Story = {
  args: {
    type: 'bar',
    size: 'md',
    datasets: [
      {
        label: 'Revenue',
        data: [6500, 5900, 8000, 8100, 5600, 5500],
        color: '#374151',
      },
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    title: 'Monthly Revenue',
    showLegend: true,
    showGrid: true,
    showTooltip: true,
  },
};

export const PieChart: Story = {
  args: {
    type: 'pie',
    size: 'md',
    data: [
      { label: 'Rent', value: 1200, color: '#374151' },
      { label: 'Food', value: 800, color: '#6B7280' },
      { label: 'Transport', value: 400, color: '#9CA3AF' },
      { label: 'Utilities', value: 300, color: '#D1D5DB' },
      { label: 'Entertainment', value: 200, color: '#E5E7EB' },
    ],
    title: 'Monthly Expenses Breakdown',
    showLegend: true,
    showTooltip: true,
  },
};

export const DoughnutChart: Story = {
  args: {
    type: 'doughnut',
    size: 'md',
    data: [
      { label: 'Savings', value: 4500, color: '#10B981' },
      { label: 'Investments', value: 3500, color: '#374151' },
      { label: 'Cash', value: 2000, color: '#6B7280' },
    ],
    title: 'Assets Distribution',
    showLegend: true,
    showTooltip: true,
  },
};

export const AreaChart: Story = {
  args: {
    type: 'area',
    size: 'md',
    datasets: [
      {
        label: 'Balance',
        data: [10000, 11500, 11800, 13200, 12500, 15000],
        color: '#374151',
      },
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    title: 'Account Balance Growth',
    showLegend: true,
    showGrid: true,
    showTooltip: true,
  },
};

export const MultipleDatasets: Story = {
  args: {
    type: 'bar',
    size: 'lg',
    datasets: [
      {
        label: 'Product A',
        data: [65, 59, 80, 81],
      },
      {
        label: 'Product B',
        data: [45, 69, 60, 71],
      },
      {
        label: 'Product C',
        data: [55, 49, 70, 61],
      },
    ],
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    title: 'Product Comparison',
    showLegend: true,
    showGrid: true,
    showTooltip: true,
  },
};

export const CustomColors: Story = {
  args: {
    type: 'pie',
    size: 'md',
    data: [
      { label: 'Success', value: 400, color: 'var(--ds-success)' },
      { label: 'Warning', value: 200, color: 'var(--ds-warning)' },
      { label: 'Error', value: 100, color: 'var(--ds-error)' },
      { label: 'Info', value: 150, color: 'var(--ds-info)' },
    ],
    title: 'Status Distribution',
    showLegend: true,
    showTooltip: true,
  },
};

export const SmallSize: Story = {
  args: {
    type: 'line',
    size: 'sm',
    datasets: [
      {
        label: 'Trend',
        data: [10, 20, 15, 25, 30],
      },
    ],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    title: 'Weekly Trend (Small)',
    showLegend: false,
    showGrid: true,
    showTooltip: true,
  },
};

export const ExtraLargeSize: Story = {
  args: {
    type: 'area',
    size: 'xl',
    datasets: [
      {
        label: 'Revenue',
        data: [1000, 1500, 1200, 1800, 2000, 2500, 2200, 2800, 3000],
      },
    ],
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    title: 'Monthly Revenue (Extra Large)',
    showLegend: true,
    showGrid: true,
    showTooltip: true,
  },
};

export const NoLegend: Story = {
  args: {
    type: 'bar',
    size: 'md',
    datasets: [
      {
        label: 'Values',
        data: [40, 60, 50, 70, 65],
      },
    ],
    labels: ['A', 'B', 'C', 'D', 'E'],
    title: 'Chart without Legend',
    showLegend: false,
    showGrid: true,
    showTooltip: true,
  },
};

export const NoGrid: Story = {
  args: {
    type: 'line',
    size: 'md',
    datasets: [
      {
        label: 'Clean View',
        data: [30, 40, 35, 50, 45, 55],
      },
    ],
    labels: ['1', '2', '3', '4', '5', '6'],
    title: 'Chart without Grid',
    showLegend: true,
    showGrid: false,
    showTooltip: true,
  },
};

export const LoadingState: Story = {
  args: {
    type: 'bar',
    size: 'md',
    datasets: [
      {
        label: 'Data',
        data: [10, 20, 30],
      },
    ],
    labels: ['A', 'B', 'C'],
    title: 'Loading Chart',
    loading: true,
    showLegend: true,
    showGrid: true,
  },
};

export const EmptyState: Story = {
  args: {
    type: 'line',
    size: 'md',
    datasets: [],
    labels: [],
    title: 'No Data Available',
    loading: false,
    showLegend: true,
    showGrid: true,
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <section class="space-y-8 p-8 bg-ds-bg-secondary w-full max-w-6xl">
        <h2 class="text-2xl font-bold text-ds-text-primary mb-6">All Chart Sizes</h2>

        <article>
          <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Small (200px)</h3>
          <cashly-chart
            type="line"
            size="sm"
            [datasets]="[{ label: 'Data', data: [10, 20, 15, 25] }]"
            [labels]="['A', 'B', 'C', 'D']"
            title="Small Chart"
          ></cashly-chart>
        </article>

        <article>
          <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Medium (300px)</h3>
          <cashly-chart
            type="bar"
            size="md"
            [datasets]="[{ label: 'Data', data: [30, 40, 35, 45] }]"
            [labels]="['A', 'B', 'C', 'D']"
            title="Medium Chart"
          ></cashly-chart>
        </article>

        <article>
          <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Large (400px)</h3>
          <cashly-chart
            type="area"
            size="lg"
            [datasets]="[{ label: 'Data', data: [50, 60, 55, 65] }]"
            [labels]="['A', 'B', 'C', 'D']"
            title="Large Chart"
          ></cashly-chart>
        </article>

        <article>
          <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Extra Large (500px)</h3>
          <cashly-chart
            type="line"
            size="xl"
            [datasets]="[{ label: 'Data', data: [70, 80, 75, 85] }]"
            [labels]="['A', 'B', 'C', 'D']"
            title="Extra Large Chart"
          ></cashly-chart>
        </article>
      </section>
    `,
  }),
};

export const AllChartTypes: Story = {
  render: () => ({
    template: `
      <section class="p-8 bg-ds-bg-secondary w-full max-w-6xl">
        <h2 class="text-2xl font-bold text-ds-text-primary mb-6">All Chart Types</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <article>
            <cashly-chart
              type="line"
              size="md"
              [datasets]="[
                { label: 'Series A', data: [30, 45, 38, 52, 48, 60] },
                { label: 'Series B', data: [20, 25, 30, 28, 35, 40] }
              ]"
              [labels]="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
              title="Line Chart"
            ></cashly-chart>
          </article>

          <article>
            <cashly-chart
              type="bar"
              size="md"
              [datasets]="[{ label: 'Sales', data: [65, 59, 80, 81, 56, 55] }]"
              [labels]="['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6']"
              title="Bar Chart"
            ></cashly-chart>
          </article>

          <article>
            <cashly-chart
              type="pie"
              size="md"
              [data]="[
                { label: 'A', value: 300 },
                { label: 'B', value: 200 },
                { label: 'C', value: 150 },
                { label: 'D', value: 100 }
              ]"
              title="Pie Chart"
            ></cashly-chart>
          </article>

          <article>
            <cashly-chart
              type="doughnut"
              size="md"
              [data]="[
                { label: 'Desktop', value: 450 },
                { label: 'Mobile', value: 350 },
                { label: 'Tablet', value: 200 }
              ]"
              title="Doughnut Chart"
            ></cashly-chart>
          </article>

          <article class="md:col-span-2">
            <cashly-chart
              type="area"
              size="md"
              [datasets]="[{ label: 'Growth', data: [100, 150, 180, 220, 250, 300] }]"
              [labels]="['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6']"
              title="Area Chart"
            ></cashly-chart>
          </article>
        </div>
      </section>
    `,
  }),
};

export const RealWorldDashboard: Story = {
  render: () => ({
    template: `
      <section class="p-8 bg-ds-bg-secondary w-full max-w-6xl">
        <header class="mb-8">
          <h2 class="text-3xl font-bold text-ds-text-primary">Analytics Dashboard</h2>
          <p class="text-ds-text-secondary mt-2">Real-world chart usage example</p>
        </header>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article>
            <cashly-chart
              type="line"
              size="lg"
              [datasets]="[
                { label: 'Revenue', data: [12000, 15000, 13500, 18000, 16500, 21000] },
                { label: 'Profit', data: [8000, 10000, 9500, 12000, 11500, 14000] }
              ]"
              [labels]="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
              title="Revenue & Profit Trends"
              ariaLabel="Line chart showing revenue and profit trends from January to June"
            ></cashly-chart>
          </article>

          <article>
            <cashly-chart
              type="doughnut"
              size="lg"
              [data]="[
                { label: 'Organic', value: 4500, color: 'var(--ds-success)' },
                { label: 'Paid Ads', value: 3200, color: 'var(--ds-primary)' },
                { label: 'Social', value: 2100, color: 'var(--ds-info)' },
                { label: 'Referral', value: 1200, color: 'var(--ds-warning)' }
              ]"
              title="Traffic Sources"
              ariaLabel="Doughnut chart showing traffic distribution across different sources"
            ></cashly-chart>
          </article>

          <article>
            <cashly-chart
              type="bar"
              size="lg"
              [datasets]="[
                { label: 'Desktop', data: [450, 520, 480, 560, 530] },
                { label: 'Mobile', data: [350, 380, 420, 410, 450] },
                { label: 'Tablet', data: [150, 160, 140, 170, 180] }
              ]"
              [labels]="['Mon', 'Tue', 'Wed', 'Thu', 'Fri']"
              title="Device Analytics"
              ariaLabel="Bar chart comparing device usage across weekdays"
            ></cashly-chart>
          </article>

          <article>
            <cashly-chart
              type="area"
              size="lg"
              [datasets]="[{ label: 'Active Users', data: [1200, 1450, 1680, 2020, 2350, 2800] }]"
              [labels]="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
              title="User Growth"
              ariaLabel="Area chart showing user growth over six months"
            ></cashly-chart>
          </article>
        </div>
      </section>
    `,
  }),
};
