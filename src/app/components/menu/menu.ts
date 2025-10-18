import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  separator?: boolean;
}

@Component({
  selector: 'cashly-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
})
export class MenuComponent {
  @Input() items: MenuItem[] = [];
  @Input() activeItemId: string = '';

  @Output() itemClick = new EventEmitter<MenuItem>();

  onItemClick(item: MenuItem) {
    if (!item.disabled && !item.separator) {
      this.activeItemId = item.id;
      this.itemClick.emit(item);
    }
  }

  isActive(item: MenuItem): boolean {
    return this.activeItemId === item.id;
  }

  getItemClasses(item: MenuItem): string {
    const baseClasses = 'flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-200';

    if (item.separator) {
      return 'border-t border-ds-default my-1';
    }

    if (item.disabled) {
      return `${baseClasses} text-ds-tertiary cursor-not-allowed opacity-60`;
    }

    const activeClasses = this.isActive(item)
      ? 'bg-ds-primary text-ds-primary font-medium'
      : 'text-ds-primary hover:bg-ds-secondary hover:text-ds-primary';

    return `${baseClasses} ${activeClasses} cursor-pointer`;
  }

  get menuClasses(): string {
    return 'w-full bg-ds-primary border border-ds-default rounded-lg shadow-sm overflow-hidden';
  }
}
