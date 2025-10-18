import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-progress-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-bar.html',
})
export class ProgressBarComponent {
  @Input() value: number = 0;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() variant: 'default' | 'success' | 'error' = 'default';
  @Input() showLabel: boolean = false;

  get normalizedValue(): number {
    return Math.min(100, Math.max(0, this.value));
  }

  get containerClasses(): string {
    const baseClasses = 'w-full bg-gray-200 rounded-full overflow-hidden';

    const sizeClasses = {
      sm: 'h-1.5',
      md: 'h-2.5',
      lg: 'h-4',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  get barClasses(): string {
    const baseClasses = 'h-full transition-all duration-300 ease-in-out rounded-full';

    const variantClasses = {
      default: 'bg-black',
      success: 'bg-green-600',
      error: 'bg-red-600',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get labelClasses(): string {
    const sizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    const variantClasses = {
      default: 'text-black',
      success: 'text-green-600',
      error: 'text-red-600',
    };

    return `font-medium ${sizeClasses[this.size]} ${variantClasses[this.variant]}`.trim();
  }

  get barStyle(): { width: string } {
    return { width: `${this.normalizedValue}%` };
  }
}
