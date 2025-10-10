import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-button',
  standalone: true,
  imports: [CommonModule],
  template: `
<button
  [ngClass]="buttonClasses"
  [disabled]="disabled || loading"
  (click)="onClick()"
>
  @if (loading) {
  <svg
    class="animate-spin -ml-1 mr-2 h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
  >
    <circle
      class="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      stroke-width="4"
    ></circle>
    <path
      class="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
  }
  <span>{{ text }}</span>
</button>
  `,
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
