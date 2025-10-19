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
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'cashly-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './select.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent implements ControlValueAccessor {
  @Input() options: SelectOption[] = [];
  @Input() placeholder: string = 'Select an option';
  @Input() disabled: boolean = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  @Output() valueChange = new EventEmitter<any>();

  selectedValue: any = null;
  isOpen: boolean = false;

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: any): void {
    this.selectedValue = value;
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

  toggleDropdown() {
    if (!this.disabled) {
      this.isOpen = !this.isOpen;
      if (!this.isOpen) {
        this.onTouched();
      }
    }
  }

  selectOption(option: SelectOption) {
    if (!option.disabled && !this.disabled) {
      this.selectedValue = option.value;
      this.isOpen = false;
      this.onChange(this.selectedValue);
      this.onTouched();
      this.valueChange.emit(this.selectedValue);
    }
  }

  get selectedOption(): SelectOption | undefined {
    return this.options.find(opt => opt.value === this.selectedValue);
  }

  get displayValue(): string {
    return this.selectedOption?.label || this.placeholder;
  }

  isSelected(option: SelectOption): boolean {
    return this.selectedValue === option.value;
  }

  get selectClasses(): string {
    const baseClasses =
      'relative w-full border rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ds-text-primary';

    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base',
    };

    const stateClasses = this.disabled
      ? 'bg-ds-bg-tertiary cursor-not-allowed opacity-50 border-ds-border text-ds-text-tertiary'
      : 'bg-ds-bg-primary border-ds-border hover:border-ds-border-hover cursor-pointer text-ds-text-primary';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses}`.trim();
  }

  get buttonClasses(): string {
    const baseClasses = 'w-full flex items-center justify-between gap-2';

    const sizeClasses = {
      sm: 'px-3 py-1.5',
      md: 'px-3 py-2',
      lg: 'px-4 py-2.5',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  get dropdownClasses(): string {
    return 'absolute z-10 w-full mt-1 bg-ds-bg-elevated border border-ds-border rounded-md overflow-hidden max-h-60 overflow-y-auto shadow-[0_4px_12px_rgba(0,0,0,0.1)]';
  }

  get optionBaseClasses(): string {
    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-3 py-2 text-sm',
      lg: 'px-4 py-2.5 text-base',
    };

    return `${sizeClasses[this.size]} transition-all duration-150`;
  }

  getOptionClasses(option: SelectOption): string {
    const baseClasses = this.optionBaseClasses;

    if (option.disabled) {
      return `${baseClasses} text-ds-text-tertiary cursor-not-allowed opacity-50`;
    }

    const selectedClasses = this.isSelected(option)
      ? 'bg-ds-bg-secondary text-ds-text-primary font-medium'
      : 'text-ds-text-primary hover:bg-ds-bg-secondary cursor-pointer';

    return `${baseClasses} ${selectedClasses}`;
  }
}
