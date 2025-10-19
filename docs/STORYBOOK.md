# 📖 Storybook Guide

## Overview

Storybook is used for developing, documenting, and testing UI components in isolation.

## Running Storybook

### Development Mode

```bash
npm run storybook
```

Storybook will be available at `http://localhost:6006/`

### Build for Production

```bash
npm run build-storybook
```

Output will be in `storybook-static/` directory.

## Writing Stories

### Basic Story

**`button.stories.ts`**

```typescript
import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button';

const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: {
    label: 'Button',
    variant: 'primary',
  },
};
```

### Story with Args

```typescript
export const Primary: Story = {
  args: {
    label: 'Primary Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
};

export const Secondary: Story = {
  args: {
    ...Primary.args,
    variant: 'secondary',
    label: 'Secondary Button',
  },
};

export const Large: Story = {
  args: {
    ...Primary.args,
    size: 'lg',
    label: 'Large Button',
  },
};

export const Disabled: Story = {
  args: {
    ...Primary.args,
    disabled: true,
    label: 'Disabled Button',
  },
};
```

### Story with Actions

```typescript
const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    clicked: { action: 'clicked' },
    hovered: { action: 'hovered' },
  },
};
```

### Story with Controls

```typescript
const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'danger'],
      description: 'Button style variant',
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button',
    },
    label: {
      control: 'text',
      description: 'Button text',
    },
  },
};
```

### Story with Custom Template

```typescript
export const WithIcon: Story = {
  args: {
    label: 'Button with Icon',
  },
  render: args => ({
    props: args,
    template: `
      <app-button [label]="label" [variant]="variant">
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
        </svg>
      </app-button>
    `,
  }),
};
```

### Story with Content Projection

```typescript
export const WithContent: Story = {
  render: args => ({
    props: args,
    template: `
      <app-card [title]="title" [variant]="variant">
        <div header>
          <h3 class="text-xl font-bold">Custom Header</h3>
        </div>

        <p>This is the main content of the card.</p>
        <p>You can add any content here.</p>

        <div footer>
          <button class="px-4 py-2 bg-blue-500 text-white rounded">
            Action
          </button>
        </div>
      </app-card>
    `,
  }),
};
```

### Story with Multiple Components

```typescript
export const FormExample: Story = {
  render: args => ({
    props: args,
    template: `
      <div class="space-y-4">
        <app-input
          [label]="'Email'"
          [type]="'email'"
          [placeholder]="'Enter your email'"
        />
        <app-input
          [label]="'Password'"
          [type]="'password'"
          [placeholder]="'Enter your password'"
        />
        <app-button
          [label]="'Sign In'"
          [variant]="'primary'"
          [fullWidth]="true"
        />
      </div>
    `,
  }),
};
```

## Documentation

### Component Documentation

```typescript
const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A versatile button component with multiple variants and sizes.',
      },
    },
  },
  argTypes: {
    variant: {
      description: 'The visual style of the button',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'primary' },
      },
    },
  },
};
```

### Story-specific Documentation

```typescript
export const Primary: Story = {
  args: {
    label: 'Primary Button',
    variant: 'primary',
  },
  parameters: {
    docs: {
      description: {
        story: 'Use the primary variant for main actions.',
      },
    },
  },
};
```

### MDX Documentation

Create `Button.mdx` alongside your stories:

````mdx
import { Meta, Canvas, Story, Controls } from '@storybook/blocks';
import * as ButtonStories from './button.stories';

<Meta of={ButtonStories} />

# Button Component

A versatile button component built with Angular and Tailwind CSS.

## Usage

```tsx
<app-button
  label="Click me"
  variant="primary"
  (clicked)="handleClick()"
/>
```
````

## Variants

<Canvas of={ButtonStories.Primary} />
<Canvas of={ButtonStories.Secondary} />
<Canvas of={ButtonStories.Success} />
<Canvas of={ButtonStories.Danger} />

## Sizes

<Canvas of={ButtonStories.Small} />
<Canvas of={ButtonStories.Medium} />
<Canvas of={ButtonStories.Large} />

## Props

<Controls of={ButtonStories.Primary} />
```

## Storybook Configuration

### Main Configuration

**`.storybook/main.ts`**

```typescript
import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-docs',
  ],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
};

export default config;
```

### Preview Configuration

**`.storybook/preview.ts`**

```typescript
import type { Preview } from '@storybook/angular';
import '../src/styles.css'; // Import Tailwind styles

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#1a202c' },
      ],
    },
  },
};

export default preview;
```

## Organizing Stories

### Folder Structure

```
src/app/components/
├── button/
│   ├── button.ts
│   ├── button.html
│   ├── button.spec.ts
│   └── button.stories.ts
├── forms/
│   ├── input/
│   │   ├── input.ts
│   │   └── input.stories.ts
│   └── checkbox/
│       ├── checkbox.ts
│       └── checkbox.stories.ts
└── layout/
    ├── card/
    │   ├── card.ts
    │   └── card.stories.ts
    └── container/
        ├── container.ts
        └── container.stories.ts
```

### Story Naming Convention

```typescript
// Components/Button - Basic components
title: 'Components/Button';

// Forms/Input - Form-related components
title: 'Forms/Input';

// Layout/Card - Layout components
title: 'Layout/Card';

// Examples/LoginForm - Complex examples
title: 'Examples/LoginForm';
```

## Interactive Stories

### Play Function

```typescript
import { userEvent, within } from '@storybook/testing-library';
import { expect } from '@storybook/jest';

export const Filled: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter email',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Enter email');

    await userEvent.type(input, 'test@example.com');
    await expect(input).toHaveValue('test@example.com');
  },
};
```

### Interaction Testing

```typescript
export const ButtonClick: Story = {
  args: {
    label: 'Click Me',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await userEvent.click(button);
    await expect(args.clicked).toHaveBeenCalled();
  },
};
```

## Theming in Storybook

### Dark Mode Support

```typescript
// .storybook/preview.ts
const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (story, context) => {
      const theme = context.globals.theme || 'light';
      return {
        template: `
          <div class="${theme === 'dark' ? 'dark' : ''}">
            <div class="bg-white dark:bg-gray-900 min-h-screen p-8">
              <story />
            </div>
          </div>
        `,
      };
    },
  ],
};
```

## Viewport Testing

```typescript
export const Responsive: Story = {
  parameters: {
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: { width: '375px', height: '667px' },
        },
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '1024px' },
        },
        desktop: {
          name: 'Desktop',
          styles: { width: '1440px', height: '900px' },
        },
      },
      defaultViewport: 'mobile',
    },
  },
};
```

## Accessibility Testing

```typescript
export const AccessibleButton: Story = {
  args: {
    label: 'Accessible Button',
  },
  parameters: {
    a11y: {
      element: '#root',
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
};
```

## Best Practices

### 1. Use Tags

```typescript
const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  tags: ['autodocs', 'stable'],
};
```

### 2. Provide Realistic Data

```typescript
export const UserCard: Story = {
  args: {
    user: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatar: 'https://i.pravatar.cc/150?img=1',
      role: 'Developer',
    },
  },
};
```

### 3. Document Edge Cases

```typescript
export const LongText: Story = {
  args: {
    label: 'This is a very long button label that might cause layout issues',
  },
};

export const NoData: Story = {
  args: {
    items: [],
  },
};

export const LoadingState: Story = {
  args: {
    isLoading: true,
  },
};
```

### 4. Use Decorators for Context

```typescript
const meta: Meta<DialogComponent> = {
  title: 'Components/Dialog',
  component: DialogComponent,
  decorators: [
    story => ({
      template: `
        <div class="p-8 bg-gray-100 min-h-screen flex items-center justify-center">
          <story />
        </div>
      `,
    }),
  ],
};
```

## Deploying Storybook

### Build Static Storybook

```bash
npm run build-storybook
```

### Deploy to GitHub Pages

```bash
# Build
npm run build-storybook

# Deploy (example with gh-pages)
npx gh-pages -d storybook-static
```

## Next Steps

- Read [Component Development Guide](COMPONENTS.md)
- Check [Testing Guide](TESTING.md)
- Explore existing stories in `src/app/components/`
