import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

let nextId = 0;

@Component({
  selector: 'cashly-field',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './field.html',
})
export class FieldComponent {
  @Input() label: string = '';
  @Input() helperText: string = '';
  @Input() errorMessage: string = '';
  @Input() required: boolean = false;
  @Input() disabled: boolean = false;

  readonly fieldId: string = `field-${nextId++}`;

  get hasError(): boolean {
    return this.errorMessage.length > 0;
  }

  get labelClasses(): string {
    const baseClasses = 'block text-sm font-medium mb-1.5';

    if (this.hasError) {
      return `${baseClasses} text-ds-error`;
    }

    if (this.disabled) {
      return `${baseClasses} text-ds-text-tertiary`;
    }

    return `${baseClasses} text-ds-text-primary`;
  }
}
