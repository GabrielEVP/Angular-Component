import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
}

export interface WeekDay {
  short: string;
  full: string;
}

@Component({
  selector: 'cashly-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.html',
})
export class CalendarComponent implements OnInit {
  currentMonth: number;
  currentYear: number;
  selectedDate: Date | null = null;
  calendarDays: CalendarDay[] = [];

  @Input() disableOtherMonthDays = false;

  readonly weekDays: WeekDay[] = [
    { short: 'Sun', full: 'Sunday' },
    { short: 'Mon', full: 'Monday' },
    { short: 'Tue', full: 'Tuesday' },
    { short: 'Wed', full: 'Wednesday' },
    { short: 'Thu', full: 'Thursday' },
    { short: 'Fri', full: 'Friday' },
    { short: 'Sat', full: 'Saturday' },
  ];

  readonly monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  constructor() {
    const today = new Date();
    this.currentMonth = today.getMonth();
    this.currentYear = today.getFullYear();
  }

  ngOnInit(): void {
    this.generateCalendar();
  }

  get monthName(): string {
    return this.monthNames[this.currentMonth];
  }

  get todayFormatted(): string {
    const today = new Date();
    return today.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  previousMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.generateCalendar();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.generateCalendar();
  }

  previousYear(): void {
    this.currentYear--;
    this.generateCalendar();
  }

  nextYear(): void {
    this.currentYear++;
    this.generateCalendar();
  }

  goToToday(): void {
    const today = new Date();
    this.currentMonth = today.getMonth();
    this.currentYear = today.getFullYear();
    this.selectedDate = today;
    this.generateCalendar();
  }

  selectDate(date: Date): void {
    this.selectedDate = date;
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  isSelected(date: Date): boolean {
    if (!this.selectedDate) return false;
    return (
      date.getDate() === this.selectedDate.getDate() &&
      date.getMonth() === this.selectedDate.getMonth() &&
      date.getFullYear() === this.selectedDate.getFullYear()
    );
  }

  generateCalendar(): void {
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
    const lastDayOfMonth = new Date(this.currentYear, this.currentMonth + 1, 0);
    const firstDayWeekday = firstDayOfMonth.getDay();
    const daysInMonth = lastDayOfMonth.getDate();

    this.calendarDays = [];

    const previousMonth = this.currentMonth === 0 ? 11 : this.currentMonth - 1;
    const previousMonthYear =
      this.currentMonth === 0 ? this.currentYear - 1 : this.currentYear;
    const daysInPreviousMonth = new Date(
      previousMonthYear,
      previousMonth + 1,
      0
    ).getDate();

    for (let i = firstDayWeekday - 1; i >= 0; i--) {
      const day = daysInPreviousMonth - i;
      this.calendarDays.push({
        date: new Date(previousMonthYear, previousMonth, day),
        day: day,
        isCurrentMonth: false,
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      this.calendarDays.push({
        date: new Date(this.currentYear, this.currentMonth, day),
        day: day,
        isCurrentMonth: true,
      });
    }

    const remainingDays = 42 - this.calendarDays.length;
    const nextMonth = this.currentMonth === 11 ? 0 : this.currentMonth + 1;
    const nextMonthYear =
      this.currentMonth === 11 ? this.currentYear + 1 : this.currentYear;

    for (let day = 1; day <= remainingDays; day++) {
      this.calendarDays.push({
        date: new Date(nextMonthYear, nextMonth, day),
        day: day,
        isCurrentMonth: false,
      });
    }
  }

  getDayClasses(calendarDay: CalendarDay): string {
    const baseClasses =
      'relative inline-flex items-center justify-center w-11 h-11 text-sm font-medium rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-30';

    const isSelectedDay = this.isSelected(calendarDay.date);
    const isTodayDay = this.isToday(calendarDay.date);

    let stateClasses = '';

    if (isSelectedDay) {
      stateClasses =
        'bg-ds-primary text-ds-bg-primary font-semibold hover:bg-ds-primary-hover shadow-md scale-105 ring-2 ring-ds-primary/20 ring-offset-1';
    } else if (isTodayDay) {
      stateClasses =
        'font-bold text-ds-primary bg-ds-primary/10 ring-1 ring-inset ring-ds-primary/30 hover:bg-ds-primary/20 hover:ring-ds-primary/50';
    } else if (calendarDay.isCurrentMonth) {
      stateClasses =
        'text-ds-text-primary hover:bg-ds-hover hover:scale-105 active:scale-95';
    } else {
      stateClasses =
        'text-ds-text-tertiary hover:bg-ds-hover/50 hover:text-ds-text-secondary';
    }

    return `${baseClasses} ${stateClasses}`.trim();
  }
}
