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
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary';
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
      'inline-flex items-center justify-center font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent active:scale-[0.98]';

    const sizeClasses = {
      sm: 'px-4 py-2 text-xs rounded-lg',
      md: 'px-6 py-2.5 text-sm rounded-lg',
      lg: 'px-8 py-3 text-base rounded-xl',
    };

    const variantClasses = {
      primary:
        'bg-ds-primary text-ds-primary-text border-0 shadow-sm hover:shadow-md hover:bg-ds-bg-tertiary active:bg-ds-bg-elevated disabled:bg-ds-bg-tertiary disabled:text-ds-text-tertiary',
      secondary:
        'bg-ds-bg-secondary text-ds-text-primary border border-ds-border shadow-sm hover:shadow-md hover:bg-ds-bg-tertiary hover:border-ds-border-hover active:bg-ds-bg-elevated disabled:bg-ds-bg-tertiary disabled:text-ds-text-tertiary disabled:border-ds-border',
      outline:
        'bg-transparent text-ds-text-primary border-2 border-ds-text-primary hover:shadow-sm hover:bg-ds-hover hover:border-ds-border-hover active:bg-ds-active disabled:text-ds-text-tertiary disabled:border-ds-border',
      ghost:
        'bg-transparent text-ds-text-primary border-0 hover:bg-ds-hover active:bg-ds-active disabled:text-ds-text-tertiary',
    };

    const disabledClasses = 'opacity-40 cursor-not-allowed pointer-events-none';

    const widthClasses = this.fullWidth ? 'w-full' : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${this.disabled || this.loading ? disabledClasses : ''} ${widthClasses}`.trim();
  }
}
