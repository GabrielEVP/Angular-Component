import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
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

  readonly weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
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
      'relative inline-flex items-center justify-center w-10 h-10 text-sm font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ds-focus focus:ring-offset-2 focus:ring-offset-ds-bg-primary';

    const currentMonthClasses = calendarDay.isCurrentMonth
      ? 'text-ds-text-primary hover:bg-ds-hover'
      : 'text-ds-text-tertiary opacity-40 hover:bg-ds-hover hover:opacity-60';

    const todayClasses = this.isToday(calendarDay.date)
      ? 'font-bold ring-2 ring-ds-primary ring-inset'
      : '';

    const selectedClasses = this.isSelected(calendarDay.date)
      ? 'bg-ds-primary text-ds-primary-text hover:bg-ds-primary/90'
      : '';

    return `${baseClasses} ${currentMonthClasses} ${todayClasses} ${selectedClasses}`.trim();
  }
}
