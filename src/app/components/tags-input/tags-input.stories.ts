import type { Meta, StoryObj } from '@storybook/angular';
import { TagsInputComponent } from './tags-input';
import { ButtonComponent } from '../button/button';

const meta: Meta<TagsInputComponent> = {
  title: 'Cashly/TagsInput',
  component: TagsInputComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly TagsInput Component

A multi-value input component for managing tags or keywords.

## Usage

\`\`\`html
<cashly-tags-input
  [(ngModel)]="tags"
  placeholder="Add tags..."
></cashly-tags-input>

<cashly-tags-input
  [(ngModel)]="keywords"
  [maxTags]="5"
  [allowDuplicates]="false"
  separator=","
></cashly-tags-input>
\`\`\`

## Features

- **Tag Management**: Add/remove tags with keyboard and mouse
- **Max Tags**: Limit the number of tags allowed
- **Duplicate Prevention**: Optionally prevent duplicate tags
- **Separator Support**: Auto-add tags on separator character
- **Case Sensitivity**: Configure case-sensitive duplicate detection
- **Form Control**: Full Angular forms integration
- **Size Variants**: Small, medium, and large sizes
- **Tag Variants**: Default, primary, and outline styles
- **Keyboard Navigation**: Enter to add, Backspace to remove
- **Accessibility**: ARIA attributes and semantic HTML
- **Theme Support**: Automatic light/dark mode support

## Inputs

- \`id\`: Element ID
- \`name\`: Form field name
- \`placeholder\`: Placeholder text (default: 'Add tags...')
- \`disabled\`: Disabled state (default: false)
- \`required\`: Required field (default: false)
- \`hasError\`: Error state (default: false)
- \`size\`: Size variant - 'sm', 'md', 'lg' (default: 'md')
- \`variant\`: Tag variant - 'default', 'primary', 'outline' (default: 'default')
- \`maxTags\`: Maximum number of tags allowed
- \`allowDuplicates\`: Allow duplicate tags (default: false)
- \`caseSensitive\`: Case-sensitive duplicate detection (default: true)
- \`separator\`: Character to trigger tag addition (e.g., ',')
- \`ariaLabel\`: Accessibility label
- \`ariaDescribedBy\`: ID of describing element

## Outputs

- \`tagsChange\`: Emitted when tags array changes
- \`tagAdded\`: Emitted when a tag is added
- \`tagRemoved\`: Emitted when a tag is removed
- \`blurEvent\`: Emitted on blur
- \`focusEvent\`: Emitted on focus

## Keyboard Shortcuts

- **Enter**: Add current input as tag
- **Backspace**: Remove last tag when input is empty
- **Separator**: Auto-add tag on separator character
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the tags input',
    },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'outline'],
      description: 'Visual variant of tags',
    },
  },
};

export default meta;
type Story = StoryObj<TagsInputComponent>;

export const Default: Story = {
  args: {
    placeholder: 'Add tags...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default tags input.',
      },
    },
  },
};

export const WithTags: Story = {
  render: args => ({
    props: { ...args, tags: ['Angular', 'TypeScript', 'Tailwind'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Tags input with initial tags.',
      },
    },
  },
};

export const MaxTags: Story = {
  args: {
    maxTags: 3,
    placeholder: 'Max 3 tags',
  },
  render: args => ({
    props: { ...args, tags: ['Tag1', 'Tag2'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Tags input with maximum tags limit.',
      },
    },
  },
};

export const WithSeparator: Story = {
  args: {
    separator: ',',
    placeholder: 'Type and press comma...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tags input that auto-adds tags on comma separator.',
      },
    },
  },
};

export const AllowDuplicates: Story = {
  args: {
    allowDuplicates: true,
    placeholder: 'Duplicates allowed',
  },
  render: args => ({
    props: { ...args, tags: ['React', 'React'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Tags input allowing duplicate tags.',
      },
    },
  },
};

export const CaseInsensitive: Story = {
  args: {
    caseSensitive: false,
    placeholder: 'Case insensitive',
  },
  parameters: {
    docs: {
      description: {
        story: 'Tags input with case-insensitive duplicate detection.',
      },
    },
  },
};

export const WithError: Story = {
  args: {
    hasError: true,
    placeholder: 'Error state',
  },
  render: args => ({
    props: { ...args, tags: ['Invalid'] },
    template: `
      <div class="flex flex-col gap-2">
        <cashly-tags-input
          [tags]="tags"
          [hasError]="hasError"
          [placeholder]="placeholder"
        ></cashly-tags-input>
        <p class="text-sm text-ds-error">Please provide valid tags</p>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Tags input with error state.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: args => ({
    props: { ...args, tags: ['Tag1', 'Tag2'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Disabled tags input.',
      },
    },
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
  render: args => ({
    props: { ...args, tags: ['Small', 'Tags'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Small size tags input.',
      },
    },
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
  render: args => ({
    props: { ...args, tags: ['Large', 'Tags'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Large size tags input.',
      },
    },
  },
};

export const PrimaryVariant: Story = {
  args: {
    variant: 'primary',
  },
  render: args => ({
    props: { ...args, tags: ['Primary', 'Variant'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Tags with primary variant styling.',
      },
    },
  },
};

export const OutlineVariant: Story = {
  args: {
    variant: 'outline',
  },
  render: args => ({
    props: { ...args, tags: ['Outline', 'Variant'] },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Tags with outline variant styling.',
      },
    },
  },
};

export const AllSizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6 w-[400px]">
        <div class="flex flex-col gap-2">
          <span class="text-xs text-ds-text-secondary">Small</span>
          <cashly-tags-input
            size="sm"
            [tags]="['React', 'Vue', 'Svelte']"
          ></cashly-tags-input>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-xs text-ds-text-secondary">Medium</span>
          <cashly-tags-input
            size="md"
            [tags]="['React', 'Vue', 'Svelte']"
          ></cashly-tags-input>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-xs text-ds-text-secondary">Large</span>
          <cashly-tags-input
            size="lg"
            [tags]="['React', 'Vue', 'Svelte']"
          ></cashly-tags-input>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all size variants.',
      },
    },
  },
};

export const AllVariants: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6 w-[400px]">
        <div class="flex flex-col gap-2">
          <span class="text-xs text-ds-text-secondary">Default</span>
          <cashly-tags-input
            variant="default"
            [tags]="['Angular', 'TypeScript']"
          ></cashly-tags-input>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-xs text-ds-text-secondary">Primary</span>
          <cashly-tags-input
            variant="primary"
            [tags]="['Angular', 'TypeScript']"
          ></cashly-tags-input>
        </div>
        <div class="flex flex-col gap-2">
          <span class="text-xs text-ds-text-secondary">Outline</span>
          <cashly-tags-input
            variant="outline"
            [tags]="['Angular', 'TypeScript']"
          ></cashly-tags-input>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all tag variants.',
      },
    },
  },
};

export const FormExample: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [ButtonComponent],
    },
    template: `
      <div class="w-[400px] p-6 bg-ds-bg-elevated rounded-lg border border-ds-border">
        <h3 class="text-lg font-semibold text-ds-text-primary mb-4">Article Form</h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Categories
            </label>
            <cashly-tags-input
              [tags]="['Technology', 'Web']"
              placeholder="Add categories..."
            ></cashly-tags-input>
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Keywords (Max 5)
            </label>
            <cashly-tags-input
              [tags]="['Angular', 'Component']"
              [maxTags]="5"
              separator=","
              placeholder="Add keywords, separated by comma..."
            ></cashly-tags-input>
          </div>

          <div>
            <label class="block text-sm font-medium text-ds-text-primary mb-2">
              Authors
            </label>
            <cashly-tags-input
              [tags]="['John Doe']"
              [allowDuplicates]="false"
              placeholder="Add authors..."
            ></cashly-tags-input>
          </div>

          <cashly-button text="Save Article" variant="primary" size="md" [fullWidth]="true"></cashly-button>
        </div>
      </div>
    `,
  }),
  parameters: {
    docs: {
      description: {
        story: 'Complete form example with multiple tags inputs.',
      },
    },
  },
};

export const DarkMode: Story = {
  render: args => ({
    props: { ...args, tags: ['Dark', 'Mode', 'Support'] },
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'TagsInput component in dark mode.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};
