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
import { InputComponent } from '../input/input';

export interface ComboboxOption {
  label: string;
  value: any;
  disabled?: boolean;
}

@Component({
  selector: 'cashly-combobox',
  standalone: true,
  imports: [CommonModule, FormsModule, InputComponent],
  templateUrl: './combobox.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ComboboxComponent),
      multi: true,
    },
  ],
})
export class ComboboxComponent implements ControlValueAccessor {
  @Input() options: ComboboxOption[] = [];
  @Input() placeholder: string = 'Select...';
  @Input() disabled: boolean = false;
  @Input() searchable: boolean = true;

  @Output() valueChange = new EventEmitter<any>();

  isOpen: boolean = false;
  searchTerm: string = '';
  selectedValue: any = null;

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
    if (this.disabled) return;
    this.isOpen = !this.isOpen;
    if (!this.isOpen) {
      this.searchTerm = '';
      this.onTouched();
    }
  }

  selectOption(option: ComboboxOption) {
    if (option.disabled) return;
    this.selectedValue = option.value;
    this.isOpen = false;
    this.searchTerm = '';
    this.onChange(this.selectedValue);
    this.valueChange.emit(this.selectedValue);
  }

  clearSelection(event: Event) {
    event.stopPropagation();
    this.selectedValue = null;
    this.onChange(null);
    this.valueChange.emit(null);
  }

  get filteredOptions(): ComboboxOption[] {
    if (!this.searchTerm) return this.options;
    return this.options.filter(option =>
      option.label.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  get selectedLabel(): string {
    const selected = this.options.find(opt => opt.value === this.selectedValue);
    return selected ? selected.label : this.placeholder;
  }
}
