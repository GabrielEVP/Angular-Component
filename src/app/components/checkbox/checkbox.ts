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
  selector: 'cashly-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkbox.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
})
export class CheckboxComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() checked: boolean = false;
  @Input() indeterminate: boolean = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  @Output() checkedChange = new EventEmitter<boolean>();

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: boolean): void {
    this.checked = value;
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggle() {
    if (this.disabled) return;

    this.checked = !this.checked;
    this.indeterminate = false;
    this.onChange(this.checked);
    this.onTouched();
    this.checkedChange.emit(this.checked);
  }

  get checkboxClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center border-2 rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ds-focus focus:ring-offset-ds-bg-primary';

    const sizeClasses = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    const stateClasses =
      this.checked || this.indeterminate
        ? 'bg-ds-text-primary border-ds-text-primary text-ds-bg-primary'
        : 'bg-ds-bg-primary border-ds-border hover:border-ds-border-hover';

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer hover:bg-ds-bg-secondary';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses} ${disabledClasses}`.trim();
  }
}
