import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type ToggleSize = 'sm' | 'md' | 'lg';
export type ToggleVariant = 'default' | 'outline';

@Component({
  selector: 'cashly-toggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toggle.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleComponent),
      multi: true,
    },
  ],
})
export class ToggleComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() icon?: string;
  @Input() pressed = false;
  @Input() disabled = false;
  @Input() size: ToggleSize = 'md';
  @Input() variant: ToggleVariant = 'default';
  @Input() ariaLabel?: string;
  @Input() ariaDescribedBy?: string;

  @Output() pressedChange = new EventEmitter<boolean>();
  @Output() toggleEvent = new EventEmitter<boolean>();

  private onChange: (_: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: boolean): void {
    this.pressed = value;
  }

  registerOnChange(fn: (_: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onToggle(): void {
    if (this.disabled) return;

    this.pressed = !this.pressed;
    this.onChange(this.pressed);
    this.onTouched();
    this.pressedChange.emit(this.pressed);
    this.toggleEvent.emit(this.pressed);
  }

  get buttonClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-primary focus-visible:ring-offset-1';

    const sizeClasses = {
      sm: 'text-xs px-2.5 py-1.5 min-h-[2rem]',
      md: 'text-sm px-3 py-2 min-h-[2.5rem]',
      lg: 'text-base px-4 py-2.5 min-h-[3rem]',
    };

    const variantClasses = this.getVariantClasses();

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer hover:opacity-90';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses} ${disabledClasses}`.trim();
  }

  private getVariantClasses(): string {
    if (this.variant === 'outline') {
      return this.pressed
        ? 'border-2 border-ds-primary bg-ds-primary/10 text-ds-primary'
        : 'border-2 border-ds-border bg-transparent text-ds-text-primary';
    }

    return this.pressed
      ? 'bg-ds-primary text-ds-bg-primary border border-ds-primary'
      : 'bg-ds-bg-secondary text-ds-text-primary border border-ds-border';
  }

  get effectiveAriaLabel(): string | undefined {
    return this.ariaLabel || this.label;
  }
}
