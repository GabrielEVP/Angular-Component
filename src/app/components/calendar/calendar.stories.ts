import type { Meta, StoryObj } from '@storybook/angular';
import { CalendarComponent } from './calendar';

const meta: Meta<CalendarComponent> = {
  title: 'Cashly/Calendar',
  component: CalendarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Calendar Component

A fully accessible calendar component with month navigation and date selection.

## Usage

\`\`\`html
<cashly-calendar></cashly-calendar>
\`\`\`

## Features

- **Month Navigation**: Navigate between months with previous/next buttons
- **Date Selection**: Click to select any date
- **Today Highlight**: Current date is highlighted with a ring
- **Semantic HTML**: Uses proper table structure with ARIA labels
- **Accessibility**: Full keyboard navigation and screen reader support
- **Responsive**: Adapts to container size
- **Theme Support**: Automatic light/dark mode support using design system tokens

## Design

Uses the Cashly design system with semantic colors that automatically adapt to light and dark themes.
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<CalendarComponent>;

export const Default: Story = {
  render: () => ({
    props: {},
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Default calendar showing the current month with today highlighted.',
      },
    },
  },
};

export const WithSelectedDate: Story = {
  render: () => ({
    props: {
      selectedDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        15
      ),
    },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Calendar with a pre-selected date (15th of current month).',
      },
    },
  },
};

export const January2024: Story = {
  render: () => ({
    props: {
      currentMonth: 0,
      currentYear: 2024,
    },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Calendar showing January 2024.',
      },
    },
  },
};

export const December2024: Story = {
  render: () => ({
    props: {
      currentMonth: 11,
      currentYear: 2024,
    },
  }),
  parameters: {
    docs: {
      description: {
        story: 'Calendar showing December 2024.',
      },
    },
  },
};

export const LightMode: Story = {
  render: () => ({
    props: {},
  }),
  parameters: {
    backgrounds: { default: 'light' },
    docs: {
      description: {
        story: 'Calendar in light mode using design system light theme tokens.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="light p-8">${story}</div>`,
    }),
  ],
};

export const DarkMode: Story = {
  render: () => ({
    props: {},
  }),
  parameters: {
    backgrounds: { default: 'dark' },
    docs: {
      description: {
        story: 'Calendar in dark mode using design system dark theme tokens.',
      },
    },
  },
  decorators: [
    story => ({
      template: `<div class="dark p-8 bg-ds-bg-primary">${story}</div>`,
    }),
  ],
};

export const WithSelectedAndToday: Story = {
  render: () => {
    const today = new Date();
    return {
      props: {
        selectedDate: new Date(today.getFullYear(), today.getMonth(), 20),
      },
    };
  },
  parameters: {
    docs: {
      description: {
        story:
          'Calendar showing both today (with ring) and a selected date (20th).',
      },
    },
  },
};

export const PreviousMonth: Story = {
  render: () => {
    const today = new Date();
    const prevMonth = today.getMonth() === 0 ? 11 : today.getMonth() - 1;
    const prevYear =
      today.getMonth() === 0 ? today.getFullYear() - 1 : today.getFullYear();
    return {
      props: {
        currentMonth: prevMonth,
        currentYear: prevYear,
      },
    };
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar showing the previous month.',
      },
    },
  },
};

export const NextMonth: Story = {
  render: () => {
    const today = new Date();
    const nextMonth = today.getMonth() === 11 ? 0 : today.getMonth() + 1;
    const nextYear =
      today.getMonth() === 11 ? today.getFullYear() + 1 : today.getFullYear();
    return {
      props: {
        currentMonth: nextMonth,
        currentYear: nextYear,
      },
    };
  },
  parameters: {
    docs: {
      description: {
        story: 'Calendar showing the next month.',
      },
    },
  },
};
