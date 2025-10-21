import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
})
export class ButtonComponent {
  @Input() text: string = 'Button';
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled: boolean = false;
  @Input() fullWidth: boolean = false;
  @Input() loading: boolean = false;

  onClick() {
    if (!this.disabled && !this.loading) {
      console.log('Button clicked');
    }
  }

  get buttonClasses(): string {
    const baseClasses =
      'group relative inline-flex items-center justify-center font-medium transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-ds-focus focus:ring-offset-2 focus:ring-offset-ds-bg-primary transform hover:scale-[1.01] active:scale-[0.99] overflow-hidden';

    const sizeClasses = {
      sm: 'px-4 py-2 text-sm min-h-[32px] gap-2 rounded-md',
      md: 'px-6 py-2.5 text-sm min-h-[40px] gap-2 rounded-lg',
      lg: 'px-8 py-3 text-base min-h-[48px] gap-2.5 rounded-lg',
    };

    const variantClasses = {
      primary:
        'bg-ds-primary text-ds-primary-text border-0 shadow-sm hover:shadow-md hover:bg-ds-primary/90 active:bg-ds-primary/80 dark:active:bg-ds-primary/70 before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent dark:before:from-white/5 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-200 before:pointer-events-none',
      secondary:
        'bg-transparent text-ds-text-primary border border-ds-border hover:bg-ds-bg-secondary hover:border-ds-border-hover active:bg-ds-bg-tertiary dark:active:bg-ds-bg-tertiary before:absolute before:inset-0 before:bg-ds-hover before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-200 before:pointer-events-none',
    };

    const disabledClasses =
      'opacity-50 cursor-not-allowed pointer-events-none transform-none hover:scale-100 hover:shadow-none';

    const widthClasses = this.fullWidth ? 'w-full' : '';
    const loadingClasses = this.loading ? 'cursor-wait' : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${this.disabled || this.loading ? disabledClasses : ''} ${widthClasses} ${loadingClasses}`.trim();
  }
}
