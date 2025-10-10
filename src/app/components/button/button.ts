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
        'bg-black text-white hover:bg-gray-800 focus:ring-gray-500 active:bg-gray-900',
      secondary:
        'bg-gray-200 text-black hover:bg-gray-300 focus:ring-gray-400 active:bg-gray-400',
      outline:
        'border border-black text-black bg-transparent hover:bg-black hover:text-white focus:ring-gray-500',
      ghost: 'text-black bg-transparent hover:bg-gray-100 focus:ring-gray-400',
    };

    const disabledClasses = 'opacity-50 cursor-not-allowed';

    const widthClasses = this.fullWidth ? 'w-full' : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${this.disabled ? disabledClasses : ''} ${widthClasses}`.trim();
  }
}
