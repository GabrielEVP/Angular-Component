import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './badge.html',
})
export class BadgeComponent {
  @Input() text: string = '';
  @Input() variant:
    | 'default'
    | 'secondary'
    | 'outline'
    | 'destructive'
    | 'success' = 'default';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() rounded: boolean = false;
  @Input() dot: boolean = false;

  get badgeClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center font-medium transition-colors duration-200';

    const sizeClasses = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-xs',
      lg: 'px-3 py-1.5 text-sm',
    };

    const variantClasses = {
      default: 'bg-ds-text-primary text-ds-bg-primary',
      secondary:
        'bg-ds-bg-tertiary text-ds-text-primary border border-ds-border',
      outline: 'border border-ds-border text-ds-text-primary bg-transparent',
      destructive: 'bg-ds-error text-ds-primary-text',
      success: 'bg-ds-success text-ds-primary-text',
    };

    const roundedClasses = this.rounded ? 'rounded-full' : 'rounded-md';

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]} ${roundedClasses}`.trim();
  }

  get dotSize(): string {
    const sizes = {
      sm: 'w-1.5 h-1.5',
      md: 'w-2 h-2',
      lg: 'w-2.5 h-2.5',
    };

    return sizes[this.size];
  }
}
