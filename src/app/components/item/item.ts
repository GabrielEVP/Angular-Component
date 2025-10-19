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
      'px-3 py-2 rounded-md transition-colors cursor-pointer text-ds-text-primary';

    if (this.disabled) {
      return `${baseClasses} opacity-50 cursor-not-allowed`;
    }

    if (this.active) {
      return `${baseClasses} bg-ds-primary text-white`;
    }

    const variantClasses = {
      default: 'hover:bg-ds-hover',
      primary: 'bg-ds-primary text-white hover:opacity-90',
      ghost: 'hover:bg-ds-hover',
    }[this.variant];

    return `${baseClasses} ${variantClasses}`;
  }
}
