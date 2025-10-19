import type { Meta, StoryObj } from '@storybook/angular';
import { FieldComponent } from './field';

const meta: Meta<FieldComponent> = {
  title: 'Cashly/Field',
  component: FieldComponent,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
      description: 'Field label text',
    },
    helperText: {
      control: { type: 'text' },
      description: 'Helper text displayed below the field',
    },
    errorMessage: {
      control: { type: 'text' },
      description: 'Error message displayed below the field',
    },
    required: {
      control: { type: 'boolean' },
      description: 'Shows required indicator',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disabled state styling',
    },
  },
  decorators: [
    story => {
      const storyObj = typeof story === 'function' ? story() : story;
      return {
        ...storyObj,
        template: `<div class="w-full max-w-md">${storyObj.template}</div>`,
      };
    },
  ],
};

export default meta;
type Story = StoryObj<FieldComponent>;

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    helperText: '',
    errorMessage: '',
    required: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-field
        [label]="label"
        [helperText]="helperText"
        [errorMessage]="errorMessage"
        [required]="required"
        [disabled]="disabled"
      >
        <input
          type="email"
          placeholder="Enter your email"
          class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
        />
      </cashly-field>
    `,
  }),
};

export const WithHelperText: Story = {
  args: {
    label: 'Username',
    helperText: 'Choose a unique username for your account',
    errorMessage: '',
    required: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-field
        [label]="label"
        [helperText]="helperText"
        [errorMessage]="errorMessage"
        [required]="required"
        [disabled]="disabled"
      >
        <input
          type="text"
          placeholder="Enter username"
          class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
        />
      </cashly-field>
    `,
  }),
};

export const WithErrorMessage: Story = {
  args: {
    label: 'Email Address',
    helperText: 'We will never share your email',
    errorMessage: 'Please enter a valid email address',
    required: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-field
        [label]="label"
        [helperText]="helperText"
        [errorMessage]="errorMessage"
        [required]="required"
        [disabled]="disabled"
      >
        <input
          type="email"
          placeholder="Enter your email"
          class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-error focus:ring-ds-error focus:border-ds-error"
        />
      </cashly-field>
    `,
  }),
};

export const RequiredField: Story = {
  args: {
    label: 'Password',
    helperText: 'Must be at least 8 characters',
    errorMessage: '',
    required: true,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-field
        [label]="label"
        [helperText]="helperText"
        [errorMessage]="errorMessage"
        [required]="required"
        [disabled]="disabled"
      >
        <input
          type="password"
          placeholder="Enter password"
          class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
        />
      </cashly-field>
    `,
  }),
};

export const DisabledField: Story = {
  args: {
    label: 'Disabled Field',
    helperText: 'This field is currently disabled',
    errorMessage: '',
    required: false,
    disabled: true,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-field
        [label]="label"
        [helperText]="helperText"
        [errorMessage]="errorMessage"
        [required]="required"
        [disabled]="disabled"
      >
        <input
          type="text"
          placeholder="Cannot edit"
          disabled
          class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-tertiary cursor-not-allowed opacity-50 text-ds-text-tertiary placeholder:text-ds-text-tertiary border-ds-border"
        />
      </cashly-field>
    `,
  }),
};

export const LightMode: Story = {
  args: {
    label: 'Full Name',
    helperText: 'Enter your first and last name',
    errorMessage: '',
    required: true,
    disabled: false,
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: args => ({
    props: args,
    template: `
      <div class="light">
        <cashly-field
          [label]="label"
          [helperText]="helperText"
          [errorMessage]="errorMessage"
          [required]="required"
          [disabled]="disabled"
        >
          <input
            type="text"
            placeholder="John Doe"
            class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
          />
        </cashly-field>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  args: {
    label: 'Full Name',
    helperText: 'Enter your first and last name',
    errorMessage: '',
    required: true,
    disabled: false,
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: args => ({
    props: args,
    template: `
      <div class="dark">
        <cashly-field
          [label]="label"
          [helperText]="helperText"
          [errorMessage]="errorMessage"
          [required]="required"
          [disabled]="disabled"
        >
          <input
            type="text"
            placeholder="John Doe"
            class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
          />
        </cashly-field>
      </div>
    `,
  }),
};

export const WithTextarea: Story = {
  args: {
    label: 'Description',
    helperText: 'Provide a detailed description',
    errorMessage: '',
    required: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <cashly-field
        [label]="label"
        [helperText]="helperText"
        [errorMessage]="errorMessage"
        [required]="required"
        [disabled]="disabled"
      >
        <textarea
          rows="4"
          placeholder="Enter description"
          class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
        ></textarea>
      </cashly-field>
    `,
  }),
};

export const MultipleFields: Story = {
  render: () => ({
    template: `
      <div class="space-y-6">
        <cashly-field
          label="First Name"
          helperText="Enter your first name"
          [required]="true"
        >
          <input
            type="text"
            placeholder="John"
            class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
          />
        </cashly-field>

        <cashly-field
          label="Last Name"
          helperText="Enter your last name"
          [required]="true"
        >
          <input
            type="text"
            placeholder="Doe"
            class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-border focus:ring-ds-text-primary focus:border-ds-text-primary hover:border-ds-border-hover"
          />
        </cashly-field>

        <cashly-field
          label="Email"
          errorMessage="Please enter a valid email address"
          [required]="true"
        >
          <input
            type="email"
            placeholder="john.doe@example.com"
            class="w-full border rounded-md px-3 py-2 text-sm transition-all duration-150 focus:outline-none focus:ring-2 bg-ds-bg-primary text-ds-text-primary placeholder:text-ds-text-tertiary border-ds-error focus:ring-ds-error focus:border-ds-error"
          />
        </cashly-field>
      </div>
    `,
  }),
};
