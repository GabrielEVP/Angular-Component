import type { Meta, StoryObj } from '@storybook/angular';
import { TabsComponent, TabItem } from './tabs';

const meta: Meta<TabsComponent> = {
  title: 'Cashly/Tabs',
  component: TabsComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Tabs Component

A minimalist tabs component with multiple variants and disabled state support, built with Tailwind CSS.

## Usage

\`\`\`html
<cashly-tabs
  [tabs]="tabItems"
  activeTabId="tab1"
  variant="default"
  (activeTabChange)="onTabChange($event)">
</cashly-tabs>
\`\`\`

## Features

- **Variants**: Default (underline), Pills (rounded background)
- **States**: Active, Inactive, Disabled
- **Content**: Dynamic tab content display
- **Events**: Emits tab change events
- **Flexible**: Support for any number of tabs

## Design

Minimalist design focused on elegance and functionality, using a black and gray color palette.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    tabs: {
      control: { type: 'object' },
      description: 'Array of tab items',
    },
    activeTabId: {
      control: { type: 'text' },
      description: 'ID of the active tab',
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pills'],
      description: 'Tabs visual variant',
    },
  },
};

export default meta;
type Story = StoryObj<TabsComponent>;

const basicTabs: TabItem[] = [
  { id: 'tab1', label: 'Home', content: 'Welcome to the home tab!' },
  {
    id: 'tab2',
    label: 'Profile',
    content: 'This is your profile information.',
  },
  { id: 'tab3', label: 'Settings', content: 'Manage your settings here.' },
];

const tabsWithDisabled: TabItem[] = [
  { id: 'tab1', label: 'Active', content: 'This tab is active.' },
  {
    id: 'tab2',
    label: 'Disabled',
    content: 'This content is not accessible.',
    disabled: true,
  },
  { id: 'tab3', label: 'Another', content: 'Another active tab.' },
];

export const Default: Story = {
  args: {
    tabs: basicTabs,
    activeTabId: 'tab1',
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default tabs with underline style.',
      },
    },
  },
};

export const Pills: Story = {
  args: {
    tabs: basicTabs,
    activeTabId: 'tab1',
    variant: 'pills',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tabs with pill/rounded background style.',
      },
    },
  },
};

export const WithDisabledTab: Story = {
  args: {
    tabs: tabsWithDisabled,
    activeTabId: 'tab1',
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tabs with a disabled tab.',
      },
    },
  },
};

export const ManyTabs: Story = {
  args: {
    tabs: [
      { id: 'tab1', label: 'Dashboard', content: 'Dashboard content' },
      { id: 'tab2', label: 'Analytics', content: 'Analytics content' },
      { id: 'tab3', label: 'Reports', content: 'Reports content' },
      { id: 'tab4', label: 'Users', content: 'Users content' },
      { id: 'tab5', label: 'Settings', content: 'Settings content' },
    ],
    activeTabId: 'tab1',
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tabs with many items.',
      },
    },
  },
};

export const PillsWithDisabled: Story = {
  args: {
    tabs: tabsWithDisabled,
    activeTabId: 'tab1',
    variant: 'pills',
  },
  parameters: {
    docs: {
      description: {
        story: 'Pills variant with disabled tab.',
      },
    },
  },
};

export const TwoTabs: Story = {
  args: {
    tabs: [
      { id: 'tab1', label: 'Overview', content: 'Overview information' },
      { id: 'tab2', label: 'Details', content: 'Detailed information' },
    ],
    activeTabId: 'tab1',
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'Simple two-tab interface.',
      },
    },
  },
};
