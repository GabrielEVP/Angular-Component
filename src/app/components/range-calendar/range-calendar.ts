import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

@Component({
  selector: 'cashly-range-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './range-calendar.html',
})
export class RangeCalendarComponent {
  @Input() minDate?: Date;
  @Input() maxDate?: Date;

  @Output() rangeChange = new EventEmitter<DateRange>();

  currentDate = new Date();
  startDate: Date | null = null;
  endDate: Date | null = null;

  readonly weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  selectDate(date: Date): void {
    if (this.isDisabled(date)) return;

    if (!this.startDate || (this.startDate && this.endDate)) {
      this.startDate = date;
      this.endDate = null;
    } else {
      if (date < this.startDate) {
        this.endDate = this.startDate;
        this.startDate = date;
      } else {
        this.endDate = date;
      }
      this.rangeChange.emit({ start: this.startDate, end: this.endDate });
    }
  }

  previousMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
  }

  nextMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
  }

  get currentMonthYear(): string {
    return this.currentDate.toLocaleString('default', {
      month: 'long',
      year: 'numeric',
    });
  }

  get daysInMonth(): Date[] {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: Date[] = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthDay = new Date(year, month, -startingDayOfWeek + i + 1);
      days.push(prevMonthDay);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      days.push(new Date(year, month + 1, i));
    }

    return days;
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  isCurrentMonth(date: Date): boolean {
    return (
      date.getMonth() === this.currentDate.getMonth() &&
      date.getFullYear() === this.currentDate.getFullYear()
    );
  }

  isStartDate(date: Date): boolean {
    if (!this.startDate) return false;
    return (
      date.getDate() === this.startDate.getDate() &&
      date.getMonth() === this.startDate.getMonth() &&
      date.getFullYear() === this.startDate.getFullYear()
    );
  }

  isEndDate(date: Date): boolean {
    if (!this.endDate) return false;
    return (
      date.getDate() === this.endDate.getDate() &&
      date.getMonth() === this.endDate.getMonth() &&
      date.getFullYear() === this.endDate.getFullYear()
    );
  }

  isInRange(date: Date): boolean {
    if (!this.startDate || !this.endDate) return false;
    return date > this.startDate && date < this.endDate;
  }

  isDisabled(date: Date): boolean {
    if (this.minDate && date < this.minDate) return true;
    if (this.maxDate && date > this.maxDate) return true;
    return false;
  }

  getDayClasses(date: Date): string {
    const baseClasses =
      'w-10 h-10 flex items-center justify-center rounded-md text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ds-focus relative';
    const classes = [baseClasses];

    if (!this.isCurrentMonth(date)) {
      classes.push('text-ds-text-tertiary');
    }

    if (this.isDisabled(date)) {
      classes.push('opacity-50 cursor-not-allowed');
      return classes.join(' ');
    }

    if (this.isStartDate(date) || this.isEndDate(date)) {
      classes.push(
        'bg-ds-primary text-ds-primary-text font-semibold hover:opacity-90 cursor-pointer active:scale-95'
      );
    } else if (this.isInRange(date)) {
      classes.push(
        'bg-ds-primary/20 hover:bg-ds-primary/30 text-ds-text-primary cursor-pointer active:scale-95'
      );
    } else {
      classes.push(
        'text-ds-text-primary cursor-pointer hover:bg-ds-hover active:scale-95'
      );
    }

    if (
      this.isToday(date) &&
      !this.isStartDate(date) &&
      !this.isEndDate(date)
    ) {
      classes.push('font-semibold ring-2 ring-ds-primary ring-inset');
    }

    return classes.join(' ');
  }
}
