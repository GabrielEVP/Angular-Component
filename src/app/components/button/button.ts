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
      primary: 'border-0',
      secondary: 'border-0',
      outline: 'border bg-transparent',
      ghost: 'bg-transparent border-0',
    };

    const disabledClasses = 'opacity-50 cursor-not-allowed';

    const widthClasses = this.fullWidth ? 'w-full' : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${this.disabled ? disabledClasses : ''} ${widthClasses}`.trim();
  }

  get buttonStyle(): { [key: string]: string } {
    if (this.variant === 'primary') {
      return {
        backgroundColor: '#1A1A1A',
        color: '#FFFFFF',
      };
    }
    if (this.variant === 'secondary') {
      return {
        backgroundColor: '#F7F7F8',
        color: '#0A0A0A',
        border: '1px solid #E4E4E7',
      };
    }
    return {};
  }
}
