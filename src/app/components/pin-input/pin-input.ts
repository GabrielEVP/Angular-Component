import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'cashly-pin-input',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pin-input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PinInputComponent),
      multi: true,
    },
  ],
})
export class PinInputComponent implements OnInit, ControlValueAccessor {
  @Input() length: number = 4;
  @Input() type: 'numeric' | 'alphanumeric' = 'numeric';
  @Input() disabled: boolean = false;
  @Input() hasError: boolean = false;
  @Output() complete = new EventEmitter<string>();

  values: string[] = [];
  private onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  ngOnInit(): void {
    this.initializeValues();
  }

  private initializeValues(): void {
    this.values = Array(this.length).fill('');
  }

  onInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.toUpperCase();

    if (this.type === 'numeric') {
      value = value.replace(/[^0-9]/g, '');
    } else {
      value = value.replace(/[^A-Z0-9]/g, '');
    }

    if (value.length > 0) {
      this.values[index] = value.charAt(0);
      input.value = this.values[index];
      this.notifyValueChange();
      this.focusNext(index);
    } else {
      this.values[index] = '';
      input.value = '';
      this.notifyValueChange();
    }
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace') {
      if (this.values[index]) {
        this.values[index] = '';
        input.value = '';
        this.notifyValueChange();
      } else if (index > 0) {
        this.focusPrevious(index);
      }
    } else if (event.key === 'ArrowLeft' && index > 0) {
      this.focusPrevious(index);
    } else if (event.key === 'ArrowRight' && index < this.length - 1) {
      this.focusNext(index);
    }
  }

  onPaste(event: ClipboardEvent, startIndex: number): void {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text') || '';
    let cleanedData = pastedData.toUpperCase();

    if (this.type === 'numeric') {
      cleanedData = cleanedData.replace(/[^0-9]/g, '');
    } else {
      cleanedData = cleanedData.replace(/[^A-Z0-9]/g, '');
    }

    const chars = cleanedData.split('');
    let lastFilledIndex = startIndex;

    chars.forEach((char, i) => {
      const targetIndex = startIndex + i;
      if (targetIndex < this.length) {
        this.values[targetIndex] = char;
        lastFilledIndex = targetIndex;
      }
    });

    this.notifyValueChange();
    setTimeout(() => this.focusIndex(lastFilledIndex), 0);
  }

  private focusNext(currentIndex: number): void {
    if (currentIndex < this.length - 1) {
      setTimeout(() => this.focusIndex(currentIndex + 1), 0);
    }
  }

  private focusPrevious(currentIndex: number): void {
    if (currentIndex > 0) {
      setTimeout(() => this.focusIndex(currentIndex - 1), 0);
    }
  }

  private focusIndex(index: number): void {
    const inputs = document.querySelectorAll('cashly-pin-input input');
    const input = inputs[index] as HTMLInputElement;
    input?.focus();
  }

  notifyValueChange(): void {
    const value = this.getPinValue();
    this.onChange(value);

    if (value.length === this.length) {
      this.complete.emit(value);
    }
  }

  getPinValue(): string {
    const hasEmptyValues = this.values.some(v => v === '');
    return hasEmptyValues ? '' : this.values.join('');
  }

  writeValue(value: string | null): void {
    if (value === null || value === '') {
      this.values = Array(this.length).fill('');
    } else {
      const chars = value.split('');
      this.values = Array(this.length)
        .fill('')
        .map((_, i) => chars[i] || '');
    }
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  get inputClasses(): string {
    const baseClasses =
      'w-12 h-14 text-center text-lg font-semibold bg-ds-bg-primary text-ds-text-primary rounded-lg transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-ds-focus focus:ring-offset-2 focus:ring-offset-ds-bg-primary';
    const borderClasses = this.hasError
      ? 'border-2 border-ds-error focus:border-ds-error'
      : 'border-2 border-ds-border focus:border-ds-focus hover:border-ds-border-hover';

    return `${baseClasses} ${borderClasses}`;
  }

  get fieldsetClasses(): string {
    const baseClasses = 'flex gap-2 border-0 p-0 m-0';
    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed pointer-events-none'
      : '';

    return `${baseClasses} ${disabledClasses}`.trim();
  }
}
