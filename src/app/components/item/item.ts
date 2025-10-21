import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ItemVariant = 'default' | 'primary' | 'ghost';

@Component({
  selector: 'cashly-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item.html',
})
export class ItemComponent {
  @Input() variant: ItemVariant = 'default';
  @Input() disabled = false;
  @Input() active = false;

  @Output() itemClick = new EventEmitter<void>();

  onClick(): void {
    if (!this.disabled) {
      this.itemClick.emit();
    }
  }

  get itemClasses(): string {
    const baseClasses =
      'px-3 py-2 rounded-md transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-ds-focus relative overflow-hidden';

    if (this.disabled) {
      return `${baseClasses} opacity-50 cursor-not-allowed text-ds-text-primary`;
    }

    if (this.active) {
      return `${baseClasses} bg-ds-primary text-ds-primary-text font-semibold`;
    }

    const variantClasses = {
      default: 'text-ds-text-primary hover:bg-ds-hover active:scale-[0.98]',
      primary:
        'bg-ds-primary text-ds-primary-text font-semibold hover:opacity-90 active:scale-[0.98]',
      ghost: 'text-ds-text-primary hover:bg-ds-hover active:scale-[0.98]',
    }[this.variant];

    return `${baseClasses} ${variantClasses}`;
  }
}
