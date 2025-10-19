import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.html',
})
export class CardComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() content: string = '';
  @Input() imageUrl: string = '';
  @Input() imageAlt: string = 'Card image';
  @Input() variant: 'default' | 'bordered' | 'elevated' | 'minimal' = 'default';
  @Input() padding: 'none' | 'sm' | 'md' | 'lg' = 'md';
  @Input() clickable: boolean = false;

  get cardClasses(): string {
    const baseClasses =
      'bg-ds-bg-primary text-ds-text-primary transition-all duration-200';

    const variantClasses = {
      default: 'border border-ds-border rounded-lg',
      bordered: 'border-2 border-ds-border rounded-lg',
      elevated:
        'shadow-lg rounded-lg border border-ds-border bg-ds-bg-elevated',
      minimal: 'border-b border-ds-border',
    };

    const paddingClasses = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    const clickableClasses = this.clickable
      ? 'cursor-pointer hover:shadow-md hover:border-ds-border-hover hover:bg-ds-bg-secondary transform hover:scale-[1.01]'
      : '';

    return `${baseClasses} ${variantClasses[this.variant]} ${paddingClasses[this.padding]} ${clickableClasses}`.trim();
  }

  get hasHeader(): boolean {
    return !!(this.title || this.subtitle);
  }

  get hasImage(): boolean {
    return !!this.imageUrl;
  }

  get hasContent(): boolean {
    return !!this.content;
  }
}
