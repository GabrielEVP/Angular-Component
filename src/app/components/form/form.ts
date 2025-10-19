import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-form-field',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './form.html',
})
export class FormFieldComponent {
  @Input() label: string = '';
  @Input() error: string = '';
  @Input() hint: string = '';
  @Input() required: boolean = false;
  @Input() labelPosition: 'top' | 'left' = 'top';

  get hasError(): boolean {
    return !!this.error;
  }

  get labelClasses(): string {
    const baseClasses = 'block text-sm font-medium text-ds-text-primary';
    const positionClasses =
      this.labelPosition === 'left' ? 'flex-shrink-0 w-1/4' : 'mb-1.5';
    return `${baseClasses} ${positionClasses}`.trim();
  }

  get containerClasses(): string {
    return this.labelPosition === 'left' ? 'flex items-start gap-4' : 'block';
  }

  get contentClasses(): string {
    return this.labelPosition === 'left' ? 'flex-1' : 'block';
  }
}
