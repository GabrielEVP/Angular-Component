import type { Meta, StoryObj } from '@storybook/angular';
import { DatePickerComponent } from './date-picker';

const meta: Meta<DatePickerComponent> = {
  title: 'Cashly/DatePicker',
  component: DatePickerComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly DatePicker Component

A date picker with calendar dropdown integration.

## Usage

\`\`\`html
<cashly-date-picker
  [(ngModel)]="selectedDate"
  placeholder="Select date"
></cashly-date-picker>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<DatePickerComponent>;

export const Default: Story = {
  args: {
    size: 'md',
    disabled: false,
    hasError: false,
    placeholder: 'Select date',
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-64">
        <cashly-date-picker
          [size]="size"
          [disabled]="disabled"
          [hasError]="hasError"
          [placeholder]="placeholder"
        ></cashly-date-picker>
      </div>
    `,
  }),
};

export const WithValue: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      selectedDate: new Date(2024, 5, 15),
    },
    template: `
      <div class="w-64">
        <cashly-date-picker
          [value]="selectedDate"
          [size]="size"
          [placeholder]="placeholder"
        ></cashly-date-picker>
      </div>
    `,
  }),
};

export const WithMinMax: Story = {
  args: {
    ...Default.args,
  },
  render: args => ({
    props: {
      ...args,
      minDate: new Date(2024, 0, 1),
      maxDate: new Date(2024, 11, 31),
    },
    template: `
      <div class="w-64">
        <cashly-date-picker
          [size]="size"
          [minDate]="minDate"
          [maxDate]="maxDate"
          placeholder="Select date (2024 only)"
        ></cashly-date-picker>
        <p class="text-sm text-ds-text-secondary mt-2">
          Only 2024 dates are selectable
        </p>
      </div>
    `,
  }),
};

export const WithError: Story = {
  args: {
    ...Default.args,
    hasError: true,
  },
  render: args => ({
    props: args,
    template: `
      <div class="w-64">
        <cashly-date-picker
          [size]="size"
          [hasError]="hasError"
          [placeholder]="placeholder"
        ></cashly-date-picker>
        <p class="text-sm text-ds-error mt-1">Invalid date</p>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
  render: Default.render,
};

export const Small: Story = {
  args: {
    ...Default.args,
    size: 'sm',
  },
  render: Default.render,
};

export const Large: Story = {
  args: {
    ...Default.args,
    size: 'lg',
  },
  render: Default.render,
};

export const AllSizes: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <div class="space-y-4">
        <div class="w-64">
          <label class="block text-sm font-medium text-ds-text-primary mb-1">Small</label>
          <cashly-date-picker size="sm" placeholder="Small date picker"></cashly-date-picker>
        </div>
        <div class="w-64">
          <label class="block text-sm font-medium text-ds-text-primary mb-1">Medium</label>
          <cashly-date-picker size="md" placeholder="Medium date picker"></cashly-date-picker>
        </div>
        <div class="w-64">
          <label class="block text-sm font-medium text-ds-text-primary mb-1">Large</label>
          <cashly-date-picker size="lg" placeholder="Large date picker"></cashly-date-picker>
        </div>
      </div>
    `,
  }),
};

export const InForm: Story = {
  args: Default.args,
  render: args => ({
    props: {
      ...args,
      birthDate: null,
      startDate: new Date(2024, 0, 1),
      endDate: new Date(2024, 11, 31),
    },
    template: `
      <form class="w-80 space-y-4 p-6 bg-ds-bg-secondary rounded-lg">
        <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Personal Information</h3>

        <div>
          <label class="block text-sm font-medium text-ds-text-primary mb-1">
            Birth Date
          </label>
          <cashly-date-picker
            [(value)]="birthDate"
            placeholder="Select your birth date"
            ariaLabel="Birth date"
          ></cashly-date-picker>
        </div>

        <div>
          <label class="block text-sm font-medium text-ds-text-primary mb-1">
            Employment Period
          </label>
          <div class="space-y-2">
            <cashly-date-picker
              [(value)]="startDate"
              placeholder="Start date"
              ariaLabel="Employment start date"
            ></cashly-date-picker>
            <cashly-date-picker
              [(value)]="endDate"
              placeholder="End date"
              ariaLabel="Employment end date"
            ></cashly-date-picker>
          </div>
        </div>

        <button
          type="submit"
          class="w-full px-4 py-2 bg-ds-primary text-white rounded-lg hover:bg-ds-hover transition-colors"
        >
          Submit
        </button>
      </form>
    `,
  }),
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary rounded-lg">
          <div class="w-64">
            <label class="block text-sm font-medium text-ds-text-primary mb-1">
              Select Date
            </label>
            <cashly-date-picker
              [size]="size"
              placeholder="Pick a date"
            ></cashly-date-picker>
          </div>
        </div>
      </div>
    `,
  }),
};
