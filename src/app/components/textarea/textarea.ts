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

export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both';

@Component({
  selector: 'cashly-textarea',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './textarea.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextareaComponent),
      multi: true,
    },
  ],
})
export class TextareaComponent implements ControlValueAccessor {
  @Input() id?: string;
  @Input() name?: string;
  @Input() placeholder?: string;
  @Input() rows = 4;
  @Input() resize: TextareaResize = 'vertical';
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() required = false;
  @Input() hasError = false;
  @Input() maxLength?: number;
  @Input() ariaLabel?: string;
  @Input() ariaDescribedBy?: string;

  @Output() valueChange = new EventEmitter<string>();
  @Output() blurEvent = new EventEmitter<void>();
  @Output() focusEvent = new EventEmitter<void>();

  value = '';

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

  onValueChange(value: string): void {
    this.value = value;
    this.onChange(value);
    this.valueChange.emit(value);
  }

  onBlur(): void {
    this.onTouched();
    this.blurEvent.emit();
  }

  onFocus(): void {
    this.focusEvent.emit();
  }

  get textareaClasses(): string {
    const baseClasses =
      'w-full rounded-md border bg-ds-bg-primary text-ds-text-primary px-3 py-2 text-sm transition-all duration-200 placeholder:text-ds-text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1';

    const stateClasses = this.hasError
      ? 'border-ds-error focus-visible:ring-ds-error'
      : 'border-ds-border focus-visible:ring-ds-primary';

    const disabledClasses = this.disabled
      ? 'cursor-not-allowed opacity-50'
      : '';

    const readonlyClasses = this.readonly ? 'cursor-default' : '';

    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };

    return `${baseClasses} ${stateClasses} ${disabledClasses} ${readonlyClasses} ${resizeClasses[this.resize]}`.trim();
  }
}
