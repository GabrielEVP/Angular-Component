import type { Meta, StoryObj } from '@storybook/angular';
import { CollapsibleComponent } from './collapsible';

const meta: Meta<CollapsibleComponent> = {
  title: 'Cashly/Collapsible',
  component: CollapsibleComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'Title displayed in the trigger button',
    },
    isOpen: {
      control: { type: 'boolean' },
      description: 'Controls the open/closed state',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disables the collapsible interaction',
    },
    openChange: {
      description: 'Event emitted when the open state changes',
    },
  },
};

export default meta;
type Story = StoryObj<CollapsibleComponent>;

export const Default: Story = {
  args: {
    title: 'Can I use this component in my project?',
    isOpen: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <p>Yes! This collapsible component is part of the Cashly component library. It follows modern Angular practices with standalone components, semantic HTML, and full accessibility support. You can freely use it in your projects.</p>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const Open: Story = {
  args: {
    title: 'What features does this component include?',
    isOpen: true,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <p>The collapsible component includes smooth transitions, icon rotation, keyboard accessibility, ARIA attributes, disabled state support, and seamless integration with the design system variables for both light and dark modes.</p>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    title: 'This collapsible is disabled',
    isOpen: false,
    disabled: true,
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <p>This content cannot be toggled because the collapsible is in a disabled state.</p>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const WithCustomContent: Story = {
  args: {
    title: 'Advanced Content Example',
    isOpen: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <h3 style="font-weight: 600; margin: 0;">Rich Content Support</h3>
            <p style="margin: 0;">You can include any content inside the collapsible component:</p>
            <ul style="margin: 0; padding-left: 20px;">
              <li>Lists and structured data</li>
              <li>Images and media</li>
              <li>Forms and interactive elements</li>
              <li>Nested components</li>
            </ul>
            <p style="margin: 0; font-style: italic;">The component handles content projection seamlessly.</p>
          </div>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const LightMode: Story = {
  args: {
    title: 'Light Mode Collapsible',
    isOpen: false,
    disabled: false,
  },
  parameters: {
    backgrounds: { default: 'light' },
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;" class="light">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <p>This collapsible uses the light mode design tokens with clean borders, subtle backgrounds, and optimal contrast for readability in bright environments.</p>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  args: {
    title: 'Dark Mode Collapsible',
    isOpen: false,
    disabled: false,
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;" class="dark">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <p>This collapsible automatically adapts to dark mode using the design system variables, providing excellent visibility and reduced eye strain in low-light conditions.</p>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const MultipleCollapsibles: Story = {
  args: {
    isOpen: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px; display: flex; flex-direction: column; gap: 16px;">
        <cashly-collapsible title="What is Angular?" [isOpen]="false" [disabled]="false">
          <p>Angular is a platform and framework for building single-page client applications using HTML and TypeScript. It implements core and optional functionality as a set of TypeScript libraries that you import into your applications.</p>
        </cashly-collapsible>

        <cashly-collapsible title="Why use standalone components?" [isOpen]="false" [disabled]="false">
          <p>Standalone components simplify Angular applications by eliminating the need for NgModules in many cases. They are self-contained, easier to test, and promote better code organization with explicit dependencies.</p>
        </cashly-collapsible>

        <cashly-collapsible title="How does accessibility work?" [isOpen]="false" [disabled]="false">
          <p>This component uses semantic HTML elements like section, header, and article, along with proper ARIA attributes including aria-expanded, aria-controls, and aria-labelledby to ensure screen reader compatibility and keyboard navigation support.</p>
        </cashly-collapsible>
      </div>
    `,
  }),
};

export const LongContent: Story = {
  args: {
    title: 'Collapsible with extensive content',
    isOpen: false,
    disabled: false,
  },
  render: args => ({
    props: args,
    template: `
      <div style="width: 600px;">
        <cashly-collapsible [title]="title" [isOpen]="isOpen" [disabled]="disabled">
          <div style="display: flex; flex-direction: column; gap: 12px;">
            <p>This collapsible demonstrates how the component handles longer content with smooth transitions. The animation adapts to any content height automatically.</p>

            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>

            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>

            <p>The design system ensures consistent spacing, typography, and colors throughout the content area, maintaining visual harmony regardless of content length.</p>
          </div>
        </cashly-collapsible>
      </div>
    `,
  }),
};
