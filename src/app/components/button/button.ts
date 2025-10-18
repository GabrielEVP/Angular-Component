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
      'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm rounded-md',
      md: 'px-4 py-2 text-sm rounded-md',
      lg: 'px-6 py-3 text-base rounded-lg',
    };

    const variantClasses = {
      primary:
        'bg-black text-white hover:bg-gray-800 focus:ring-blue-500 active:bg-gray-900 border-0',
      secondary:
        'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-400 active:bg-gray-300 border-0 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700',
      outline:
        'border border-gray-300 text-gray-700 bg-transparent hover:bg-gray-50 hover:text-gray-900 focus:ring-blue-500 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800',
      ghost:
        'text-gray-700 bg-transparent hover:bg-gray-100 focus:ring-gray-400 border-0 dark:text-gray-300 dark:hover:bg-gray-800',
    };

    const disabledClasses = 'opacity-50 cursor-not-allowed';

    const widthClasses = this.fullWidth ? 'w-full' : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${this.disabled ? disabledClasses : ''} ${widthClasses}`.trim();
  }
}
