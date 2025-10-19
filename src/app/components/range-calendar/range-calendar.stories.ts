import type { Meta, StoryObj } from '@storybook/angular';
import { RangeCalendarComponent } from './range-calendar';

const meta: Meta<RangeCalendarComponent> = {
  title: 'Cashly/RangeCalendar',
  component: RangeCalendarComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Cashly Range Calendar Component

A calendar component for selecting date ranges.

## Usage

\`\`\`html
<cashly-range-calendar
  (rangeChange)="onRangeChange($event)"
></cashly-range-calendar>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<RangeCalendarComponent>;

export const Default: Story = {
  args: {},
};

export const WithMinDate: Story = {
  args: {
    minDate: new Date(),
  },
};

export const WithMaxDate: Story = {
  args: {
    maxDate: new Date(new Date().setMonth(new Date().getMonth() + 2)),
  },
};

export const WithMinMaxDates: Story = {
  args: {
    minDate: new Date(),
    maxDate: new Date(new Date().setMonth(new Date().getMonth() + 3)),
  },
};

export const Interactive: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <cashly-range-calendar
          (rangeChange)="handleRangeChange($event)"
        ></cashly-range-calendar>
        
        <div class="p-4 bg-ds-bg-elevated rounded-lg border border-ds-border max-w-sm">
          <h4 class="font-semibold text-ds-text-primary mb-2">Selected Range</h4>
          <div class="space-y-1 text-sm">
            <div class="flex justify-between">
              <span class="text-ds-text-secondary">Start:</span>
              <span class="text-ds-text-primary font-medium">{{ selectedRange?.start?.toLocaleDateString() || 'Not selected' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-ds-text-secondary">End:</span>
              <span class="text-ds-text-primary font-medium">{{ selectedRange?.end?.toLocaleDateString() || 'Not selected' }}</span>
            </div>
            @if (selectedRange?.start && selectedRange?.end) {
              <div class="flex justify-between pt-2 mt-2 border-t border-ds-border">
                <span class="text-ds-text-secondary">Days:</span>
                <span class="text-ds-primary font-semibold">{{ getDaysDifference() }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    `,
  }),
};

export const BookingFlow: Story = {
  render: () => ({
    template: `
      <div class="space-y-4">
        <div class="p-4 bg-ds-bg-elevated rounded-lg border border-ds-border max-w-sm">
          <h3 class="text-lg font-bold text-ds-text-primary mb-2">Select Your Dates</h3>
          <p class="text-sm text-ds-text-secondary mb-4">
            Choose your check-in and check-out dates
          </p>
        </div>

        <cashly-range-calendar
          [minDate]="today"
          (rangeChange)="handleRangeChange($event)"
        ></cashly-range-calendar>

        @if (selectedRange?.start && selectedRange?.end) {
          <div class="p-4 bg-ds-primary/10 rounded-lg border border-ds-primary max-w-sm">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-ds-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
              <div class="flex-1">
                <p class="font-semibold text-ds-text-primary">Dates Selected</p>
                <p class="text-sm text-ds-text-secondary mt-1">
                  {{ getDaysDifference() }} nights • $120/night
                </p>
                <p class="font-bold text-ds-primary mt-2">
                  Total: {{ getDaysDifference() * 120 | currency:'USD':'symbol' }}
                </p>
              </div>
            </div>
          </div>
        }
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  render: () => ({
    template: `
      <div class="dark">
        <div class="p-8 bg-ds-bg-secondary">
          <cashly-range-calendar></cashly-range-calendar>
        </div>
      </div>
    `,
  }),
};
