import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'cashly-radio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioComponent),
      multi: true,
    },
  ],
})
export class RadioComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() value: any;
  @Input() name: string = '';
  @Input() disabled: boolean = false;
  @Input() checked: boolean = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  @Output() checkedChange = new EventEmitter<any>();

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: any): void {
    this.checked = value === this.value;
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  select() {
    if (this.disabled) return;

    this.checked = true;
    this.onChange(this.value);
    this.onTouched();
    this.checkedChange.emit(this.value);
  }

  get radioClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center border-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ds-focus focus:ring-offset-ds-bg-primary';

    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    const stateClasses = this.checked
      ? 'bg-ds-bg-primary border-ds-text-primary'
      : 'bg-ds-bg-primary border-ds-border hover:border-ds-border-hover hover:bg-ds-bg-secondary';

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses} ${disabledClasses}`.trim();
  }

  get dotClasses(): string {
    const sizeClasses = {
      sm: 'w-1.5 h-1.5',
      md: 'w-2 h-2',
      lg: 'w-2.5 h-2.5',
    };

    return `rounded-full bg-ds-text-primary ${sizeClasses[this.size]}`.trim();
  }

  get labelClasses(): string {
    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base',
    };

    return `font-medium text-ds-text-primary ${sizeClasses[this.size]} ${this.disabled ? 'opacity-50' : ''}`.trim();
  }
}
