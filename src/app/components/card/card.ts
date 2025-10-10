import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-card',
  standalone: true,
  imports: [CommonModule],
  template: `
<div [ngClass]="cardClasses" (click)="onClick()">
  @if (hasImage && variant !== 'minimal') {
  <div
    class="overflow-hidden"
    [ngClass]="padding === 'none' ? 'rounded-t-lg' : '-mx-6 -mt-6 mb-4 rounded-t-lg'"
  >
    <img [src]="imageUrl" [alt]="imageAlt" class="w-full h-48 object-cover" />
  </div>
  } @if (hasHeader) {
  <div class="mb-4">
    @if (title) {
    <h3 class="text-lg font-semibold text-black mb-1">{{ title }}</h3>
    } @if (subtitle) {
    <p class="text-sm text-gray-600">{{ subtitle }}</p>
    }
  </div>
  } @if (hasContent) {
  <div>
    <p class="text-gray-800 leading-relaxed">{{ content }}</p>
  </div>
  }
  <ng-content></ng-content>
</div>
  `,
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

  onClick() {
    if (this.clickable) {
      console.log('Card clicked');
    }
  }

  get cardClasses(): string {
    const baseClasses = 'bg-white transition-all duration-200';

    const variantClasses = {
      default: 'border border-gray-200 rounded-lg',
      bordered: 'border-2 border-black rounded-lg',
      elevated: 'shadow-lg rounded-lg border border-gray-100',
      minimal: 'border-b border-gray-200',
    };

    const paddingClasses = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    };

    const clickableClasses = this.clickable
      ? 'cursor-pointer hover:shadow-md hover:border-gray-300'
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
