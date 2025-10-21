import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ButtonComponent } from '../button/button';

export type DatePickerSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'cashly-date-picker',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './date-picker.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
})
export class DatePickerComponent implements ControlValueAccessor {
  @Input() size: DatePickerSize = 'md';
  @Input() disabled = false;
  @Input() hasError = false;
  @Input() placeholder = 'Select date';
  @Input() minDate?: Date;
  @Input() maxDate?: Date;
  @Input() ariaLabel?: string;

  @Output() valueChange = new EventEmitter<Date | null>();
  @Output() openChange = new EventEmitter<boolean>();

  value: Date | null = null;
  isOpen = false;
  currentMonth: Date = new Date();

  private onChange: (value: Date | null) => void = () => {};
  private onTouched: () => void = () => {};

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    const clickedInside = target.closest('cashly-date-picker');
    if (!clickedInside && this.isOpen) {
      this.closeCalendar();
    }
  }

  writeValue(value: Date | null): void {
    this.value = value;
    if (value) {
      this.currentMonth = new Date(value);
    }
  }

  registerOnChange(fn: (value: Date | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggleCalendar(): void {
    if (this.disabled) {
      return;
    }
    this.isOpen = !this.isOpen;
    this.openChange.emit(this.isOpen);
  }

  closeCalendar(): void {
    this.isOpen = false;
    this.openChange.emit(false);
  }

  selectDate(date: Date): void {
    this.value = date;
    this.onChange(date);
    this.onTouched();
    this.valueChange.emit(date);
    this.closeCalendar();
  }

  isDateDisabled(date: Date): boolean {
    if (this.minDate && date < this.minDate) {
      return true;
    }
    if (this.maxDate && date > this.maxDate) {
      return true;
    }
    return false;
  }

  get formattedValue(): string {
    if (!this.value) {
      return '';
    }
    const month = String(this.value.getMonth() + 1).padStart(2, '0');
    const day = String(this.value.getDate()).padStart(2, '0');
    const year = this.value.getFullYear();
    return `${month}/${day}/${year}`;
  }

  get inputClasses(): string {
    const sizeClasses = {
      sm: 'h-8 text-sm px-2',
      md: 'h-10 text-base px-3',
      lg: 'h-12 text-lg px-4',
    };

    const base =
      'w-full border rounded-lg bg-ds-bg-primary text-ds-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-ds-focus';
    const size = sizeClasses[this.size];
    const state = this.hasError
      ? 'border-ds-error focus:border-ds-error'
      : 'border-ds-border focus:border-ds-primary';
    const disabled = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';

    return `${base} ${size} ${state} ${disabled}`;
  }

  get buttonClasses(): string {
    return 'absolute right-2 top-1/2 -translate-y-1/2 p-1 text-ds-text-secondary hover:text-ds-text-primary transition-colors';
  }

  getDaysInMonth(date: Date): Date[] {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days: Date[] = [];

    const startPadding = firstDay.getDay();
    for (let i = startPadding - 1; i >= 0; i--) {
      days.push(new Date(year, month, -i));
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    const endPadding = 6 - lastDay.getDay();
    for (let i = 1; i <= endPadding; i++) {
      days.push(new Date(year, month + 1, i));
    }

    return days;
  }

  previousMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1
    );
  }

  nextMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1
    );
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
    if (!this.value) {
      return false;
    }
    return (
      date.getDate() === this.value.getDate() &&
      date.getMonth() === this.value.getMonth() &&
      date.getFullYear() === this.value.getFullYear()
    );
  }

  isCurrentMonth(date: Date): boolean {
    return date.getMonth() === this.currentMonth.getMonth();
  }
}
