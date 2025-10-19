import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type ToggleGroupSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'cashly-toggle-group',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toggle-group.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleGroupComponent),
      multi: true,
    },
  ],
})
export class ToggleGroupComponent implements ControlValueAccessor {
  @Input() size: ToggleGroupSize = 'md';
  @Input() disabled = false;
  @Input() multiple = false;
  @Input() ariaLabel?: string;

  @Output() valueChange = new EventEmitter<string | string[] | null>();

  value: string | string[] | null = null;

  private onChange: (value: string | string[] | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string | string[] | null): void {
    this.value = value;
  }

  registerOnChange(fn: (value: string | string[] | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggle(itemValue: string): void {
    if (this.disabled) {
      return;
    }

    if (this.multiple) {
      const currentValue = (this.value as string[]) || [];
      const index = currentValue.indexOf(itemValue);

      if (index === -1) {
        this.value = [...currentValue, itemValue];
      } else {
        this.value = currentValue.filter(v => v !== itemValue);
      }
    } else {
      this.value = this.value === itemValue ? null : itemValue;
    }

    this.onChange(this.value);
    this.onTouched();
    this.valueChange.emit(this.value);
  }

  isSelected(itemValue: string): boolean {
    if (this.multiple) {
      return ((this.value as string[]) || []).includes(itemValue);
    }
    return this.value === itemValue;
  }

  get containerClasses(): string {
    const sizeClasses = {
      sm: 'gap-0.5',
      md: 'gap-1',
      lg: 'gap-1',
    };

    return `inline-flex items-center ${sizeClasses[this.size]} bg-ds-bg-secondary rounded-lg p-1`;
  }
}
