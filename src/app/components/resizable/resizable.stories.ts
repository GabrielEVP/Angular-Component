import type { Meta, StoryObj } from '@storybook/angular';
import { ResizableComponent } from './resizable';

const meta: Meta<ResizableComponent> = {
  title: 'Cashly/Resizable',
  component: ResizableComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Cashly Resizable Component

Resizable panel layout with drag handles.

## Usage

\`\`\`html
<cashly-resizable [panels]="panels" orientation="horizontal">
  <div panel-0>Panel 1</div>
  <div panel-1>Panel 2</div>
</cashly-resizable>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ResizableComponent>;

export const Default: Story = {
  args: {
    panels: [{ size: 50 }, { size: 50 }],
    orientation: 'horizontal',
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen">
        <cashly-resizable [panels]="panels" [orientation]="orientation">
          <div panel-0 class="p-8 bg-ds-bg-primary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Panel 1</h2>
            <p class="text-ds-text-secondary">Drag the handle to resize</p>
          </div>
          <div panel-1 class="p-8 bg-ds-bg-secondary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Panel 2</h2>
            <p class="text-ds-text-secondary">Resize me</p>
          </div>
        </cashly-resizable>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  args: {
    panels: [{ size: 50 }, { size: 50 }],
    orientation: 'vertical',
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen">
        <cashly-resizable [panels]="panels" [orientation]="orientation">
          <div panel-0 class="p-8 bg-ds-bg-primary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Top Panel</h2>
            <p class="text-ds-text-secondary">Drag the handle to resize</p>
          </div>
          <div panel-1 class="p-8 bg-ds-bg-secondary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Bottom Panel</h2>
            <p class="text-ds-text-secondary">Resize me</p>
          </div>
        </cashly-resizable>
      </div>
    `,
  }),
};

export const ThreePanels: Story = {
  args: {
    panels: [{ size: 33.33 }, { size: 33.33 }, { size: 33.34 }],
    orientation: 'horizontal',
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen">
        <cashly-resizable [panels]="panels" [orientation]="orientation">
          <div panel-0 class="p-8 bg-ds-bg-primary">
            <h2 class="text-xl font-bold mb-2 text-ds-text-primary">Panel 1</h2>
            <p class="text-ds-text-secondary text-sm">First panel</p>
          </div>
          <div panel-1 class="p-8 bg-ds-bg-secondary">
            <h2 class="text-xl font-bold mb-2 text-ds-text-primary">Panel 2</h2>
            <p class="text-ds-text-secondary text-sm">Middle panel</p>
          </div>
          <div panel-2 class="p-8 bg-ds-bg-elevated">
            <h2 class="text-xl font-bold mb-2 text-ds-text-primary">Panel 3</h2>
            <p class="text-ds-text-secondary text-sm">Last panel</p>
          </div>
        </cashly-resizable>
      </div>
    `,
  }),
};

export const WithMinMax: Story = {
  args: {
    panels: [
      { size: 30, minSize: 20, maxSize: 60 },
      { size: 70, minSize: 40 },
    ],
    orientation: 'horizontal',
  },
  render: args => ({
    props: args,
    template: `
      <div class="h-screen">
        <cashly-resizable [panels]="panels" [orientation]="orientation">
          <div panel-0 class="p-8 bg-ds-bg-primary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Sidebar</h2>
            <p class="text-ds-text-secondary text-sm mb-2">Min: 20%, Max: 60%</p>
            <p class="text-ds-text-secondary text-sm">Can't be resized beyond these limits</p>
          </div>
          <div panel-1 class="p-8 bg-ds-bg-secondary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Main Content</h2>
            <p class="text-ds-text-secondary text-sm mb-2">Min: 40%</p>
            <p class="text-ds-text-secondary text-sm">Must always be at least 40% wide</p>
          </div>
        </cashly-resizable>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  args: Default.args,
  render: args => ({
    props: args,
    template: `
      <div class="dark h-screen">
        <cashly-resizable [panels]="panels" [orientation]="orientation">
          <div panel-0 class="p-8 bg-ds-bg-primary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Panel 1</h2>
            <p class="text-ds-text-secondary">Dark mode support</p>
          </div>
          <div panel-1 class="p-8 bg-ds-bg-secondary">
            <h2 class="text-2xl font-bold mb-4 text-ds-text-primary">Panel 2</h2>
            <p class="text-ds-text-secondary">Resize me</p>
          </div>
        </cashly-resizable>
      </div>
    `,
  }),
};
