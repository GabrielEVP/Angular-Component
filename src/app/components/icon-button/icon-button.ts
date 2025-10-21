import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type IconButtonSize = 'sm' | 'md' | 'lg';
export type IconButtonVariant = 'ghost' | 'subtle' | 'outline';

@Component({
  selector: 'cashly-icon-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './icon-button.html',
})
export class IconButtonComponent {
  @Input() icon:
    | 'close'
    | 'trash'
    | 'edit'
    | 'check'
    | 'plus'
    | 'minus'
    | 'chevron-left'
    | 'chevron-right'
    | 'chevron-up'
    | 'chevron-down' = 'close';
  @Input() size: IconButtonSize = 'md';
  @Input() variant: IconButtonVariant = 'ghost';
  @Input() disabled: boolean = false;
  @Input() ariaLabel?: string;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  @Output() clicked = new EventEmitter<void>();

  onClick() {
    if (!this.disabled) {
      this.clicked.emit();
    }
  }

  get buttonClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-ds-focus focus:ring-offset-2 focus:ring-offset-ds-bg-primary';

    const sizeClasses = {
      sm: 'w-6 h-6 p-1',
      md: 'w-8 h-8 p-1.5',
      lg: 'w-10 h-10 p-2',
    };

    const variantClasses = {
      ghost:
        'text-ds-text-secondary hover:text-ds-text-primary hover:bg-ds-hover',
      subtle: 'text-ds-text-primary bg-ds-bg-secondary hover:bg-ds-hover',
      outline:
        'text-ds-text-primary border border-ds-border hover:bg-ds-hover hover:border-ds-border-hover',
    };

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed pointer-events-none'
      : 'cursor-pointer';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${disabledClasses}`.trim();
  }

  get iconSize(): string {
    const sizes = {
      sm: 'w-3 h-3',
      md: 'w-4 h-4',
      lg: 'w-5 h-5',
    };

    return sizes[this.size];
  }

  get iconPath(): string {
    const paths = {
      close: 'M6 18L18 6M6 6l12 12',
      trash:
        'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
      edit: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
      check: 'M5 13l4 4L19 7',
      plus: 'M12 4v16m8-8H4',
      minus: 'M20 12H4',
      'chevron-left': 'M15 19l-7-7 7-7',
      'chevron-right': 'M9 5l7 7-7 7',
      'chevron-up': 'M5 15l7-7 7 7',
      'chevron-down': 'M19 9l-7 7-7-7',
    };

    return paths[this.icon];
  }
}
