import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'cashly-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './input.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' = 'text';
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() error: boolean = false;
  @Input() prefixIcon: string = '';
  @Input() suffixIcon: string = '';

  @Output() valueChange = new EventEmitter<string>();

  value: string = '';

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string): void {
    this.value = value || '';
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

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
    this.valueChange.emit(this.value);
  }

  onBlur() {
    this.onTouched();
  }

  get inputClasses(): string {
    const baseClasses =
      'w-full border rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1';

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-4 py-3 text-base',
    };

    const stateClasses = this.error
      ? 'border-ds-error focus:ring-red-500 focus:border-ds-error'
      : 'border-ds-default focus:ring-ds-focus focus:border-ds-focus hover:border-ds-hover';

    const disabledClasses = this.disabled
      ? 'bg-ds-secondary cursor-not-allowed opacity-60'
      : 'bg-ds-primary';

    const readonlyClasses = this.readonly
      ? 'bg-ds-secondary cursor-default'
      : '';

    const paddingClasses = this.prefixIcon ? 'pl-10' : this.suffixIcon ? 'pr-10' : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses} ${disabledClasses} ${readonlyClasses} ${paddingClasses}`.trim();
  }

  get iconSize(): string {
    const sizes = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-5 h-5',
    };

    return sizes[this.size];
  }
}
