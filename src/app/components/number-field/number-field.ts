import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
} from '@angular/forms';

export type NumberFieldSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'cashly-number-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './number-field.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberFieldComponent),
      multi: true,
    },
  ],
})
export class NumberFieldComponent implements ControlValueAccessor {
  @Input() id?: string;
  @Input() name?: string;
  @Input() placeholder?: string;
  @Input() min?: number;
  @Input() max?: number;
  @Input() step = 1;
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() required = false;
  @Input() hasError = false;
  @Input() size: NumberFieldSize = 'md';
  @Input() ariaLabel?: string;
  @Input() ariaDescribedBy?: string;

  @Output() valueChange = new EventEmitter<number>();
  @Output() blurEvent = new EventEmitter<void>();
  @Output() focusEvent = new EventEmitter<void>();

  value: number | null = null;

  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: number | null): void {
    this.value = value;
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onValueChange(value: number | null): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value ?? 0);
  }

  onBlur(): void {
    this.onTouched();
    this.blurEvent.emit();
  }

  onFocus(): void {
    this.focusEvent.emit();
  }

  increment(): void {
    if (this.disabled || this.readonly) return;

    const currentValue = this.value ?? 0;
    const newValue = currentValue + this.step;

    if (this.max !== undefined && newValue > this.max) {
      this.onValueChange(this.max);
    } else {
      this.onValueChange(newValue);
    }
  }

  decrement(): void {
    if (this.disabled || this.readonly) return;

    const currentValue = this.value ?? 0;
    const newValue = currentValue - this.step;

    if (this.min !== undefined && newValue < this.min) {
      this.onValueChange(this.min);
    } else {
      this.onValueChange(newValue);
    }
  }

  get isIncrementDisabled(): boolean {
    if (this.disabled || this.readonly) return true;
    if (this.max === undefined) return false;
    return (this.value ?? 0) >= this.max;
  }

  get isDecrementDisabled(): boolean {
    if (this.disabled || this.readonly) return true;
    if (this.min === undefined) return false;
    return (this.value ?? 0) <= this.min;
  }

  get wrapperClasses(): string {
    const baseClasses =
      'inline-flex items-stretch border rounded-md overflow-hidden bg-ds-bg-primary transition-all duration-200';

    const sizeClasses = {
      sm: 'text-xs h-8',
      md: 'text-sm h-10',
      lg: 'text-base h-12',
    };

    const borderClasses = this.hasError
      ? 'border-ds-error focus-within:ring-2 focus-within:ring-ds-error'
      : 'border-ds-border focus-within:ring-2 focus-within:ring-ds-text-primary hover:border-ds-border-hover';

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed bg-ds-bg-tertiary'
      : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${borderClasses} ${disabledClasses}`.trim();
  }

  get inputClasses(): string {
    const baseClasses =
      'flex-1 min-w-0 border-0 bg-transparent text-ds-text-primary px-3 outline-none focus:outline-none appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-center placeholder:text-ds-text-tertiary';

    const disabledClasses = this.disabled
      ? 'cursor-not-allowed text-ds-text-tertiary'
      : '';

    return `${baseClasses} ${disabledClasses}`.trim();
  }

  get decrementButtonClasses(): string {
    const baseClasses =
      'flex items-center justify-center px-3 h-full bg-ds-bg-secondary hover:bg-ds-hover text-ds-text-primary transition-colors border-r border-ds-border';

    const disabledClasses =
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-ds-bg-secondary';

    return `${baseClasses} ${disabledClasses}`.trim();
  }

  get incrementButtonClasses(): string {
    const baseClasses =
      'flex items-center justify-center px-3 h-full bg-ds-bg-secondary hover:bg-ds-hover text-ds-text-primary transition-colors border-l border-ds-border';

    const disabledClasses =
      'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-ds-bg-secondary';

    return `${baseClasses} ${disabledClasses}`.trim();
  }
}
