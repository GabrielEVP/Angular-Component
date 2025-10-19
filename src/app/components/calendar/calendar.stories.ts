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

A beautifully designed, fully accessible calendar component with advanced navigation and date selection.

## Usage

\`\`\`html
<cashly-calendar></cashly-calendar>
<cashly-calendar [disableOtherMonthDays]="true"></cashly-calendar>
\`\`\`

## Features

- **Advanced Navigation**: Navigate by month or year with intuitive controls
- **Quick Today Access**: Jump to today's date with a single click
- **Date Selection**: Click to select any date with visual feedback
- **Today Highlight**: Current date is highlighted with a distinctive indicator dot
- **Improved Visual Hierarchy**: Better spacing, typography, and visual states
- **Smooth Animations**: Subtle scale and transition effects for better UX
- **Semantic HTML**: Uses proper table structure with ARIA labels
- **Full Accessibility**: Complete keyboard navigation and screen reader support
- **Responsive Design**: Adapts elegantly to container size
- **Theme Support**: Automatic light/dark mode support using design system tokens

## Design Improvements

- Larger, more touch-friendly day buttons (11x11 vs 10x10)
- Better visual distinction between selected, today, and hover states
- Year navigation for faster date selection
- "Today" quick action button showing current date
- Improved spacing and padding for better readability
- Subtle animations and scale effects on interaction
- Better color contrast and accessibility
- Full day names on hover for better context

## Inputs

- \`disableOtherMonthDays\`: Disable clicking on days from other months (default: false)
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
          'Default calendar showing the current month with improved design, today highlighted with a dot indicator, and quick navigation controls.',
      },
    },
  },
};

export const WithDisabledOtherMonthDays: Story = {
  render: () => ({
    props: {
      disableOtherMonthDays: true,
    },
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Calendar with days from other months disabled, preventing selection of dates outside current month.',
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
          'Calendar showing both today (with dot indicator and ring) and a selected date (20th with primary background). Demonstrates the improved visual hierarchy.',
      },
    },
  },
};

export const YearNavigation: Story = {
  render: () => ({
    props: {
      currentYear: 2030,
    },
  }),
  parameters: {
    docs: {
      description: {
        story:
          'Calendar demonstrating year navigation buttons. Use the double arrow buttons on the sides to quickly jump between years.',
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
