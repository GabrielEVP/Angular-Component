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
  selector: 'cashly-switch',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './switch.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SwitchComponent),
      multi: true,
    },
  ],
})
export class SwitchComponent implements ControlValueAccessor {
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() checked: boolean = false;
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

  toggle(): void {
    if (this.disabled) return;

    this.checked = !this.checked;
    this.onChange(this.checked);
    this.onTouched();
    this.checkedChange.emit(this.checked);
  }

  get switchClasses(): string {
    const baseClasses =
      'relative inline-flex items-center rounded-full transition-all duration-200';

    const sizeClasses = {
      sm: 'w-8 h-4',
      md: 'w-11 h-6',
      lg: 'w-14 h-7',
    };

    const stateClasses = this.checked ? 'bg-ds-text-primary' : 'bg-ds-border';

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses} ${disabledClasses}`.trim();
  }

  get thumbClasses(): string {
    const baseClasses =
      'inline-block bg-ds-bg-primary rounded-full transition-transform duration-200 shadow-sm';

    const sizeClasses = {
      sm: 'w-3 h-3',
      md: 'w-5 h-5',
      lg: 'w-6 h-6',
    };

    const positionClasses = {
      sm: this.checked ? 'translate-x-4' : 'translate-x-0.5',
      md: this.checked ? 'translate-x-5' : 'translate-x-0.5',
      lg: this.checked ? 'translate-x-7' : 'translate-x-0.5',
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${positionClasses[this.size]}`.trim();
  }
}
