import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type LabelSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'cashly-label',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './label.html',
})
export class LabelComponent {
  @Input() label?: string;
  @Input() htmlFor?: string;
  @Input() required = false;
  @Input() disabled = false;
  @Input() showOptional = false;
  @Input() size: LabelSize = 'md';

  @Output() labelClick = new EventEmitter<void>();

  get labelClasses(): string {
    const baseClasses =
      'inline-flex items-center gap-1 font-medium text-ds-text-primary transition-colors duration-200';

    const sizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';

    return `${baseClasses} ${sizeClasses[this.size]} ${disabledClasses}`.trim();
  }

  onLabelClick(): void {
    if (!this.disabled) {
      this.labelClick.emit();
    }
  }
}
