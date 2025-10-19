import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface NavigationMenuItem {
  label: string;
  value: string;
  icon?: string;
  disabled?: boolean;
  children?: NavigationMenuItem[];
}

export type NavigationMenuOrientation = 'horizontal' | 'vertical';

@Component({
  selector: 'cashly-navigation-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navigation-menu.html',
})
export class NavigationMenuComponent {
  @Input() items: NavigationMenuItem[] = [];
  @Input() selectedValue?: string;
  @Input() orientation: NavigationMenuOrientation = 'horizontal';
  @Input() ariaLabel = 'Navigation menu';

  @Output() itemSelected = new EventEmitter<NavigationMenuItem>();

  activeSubmenu: string | null = null;

  selectItem(item: NavigationMenuItem): void {
    if (item.disabled || item.children) {
      return;
    }

    this.selectedValue = item.value;
    this.itemSelected.emit(item);
    this.activeSubmenu = null;
  }

  openSubmenu(item: NavigationMenuItem): void {
    if (item.children && !item.disabled) {
      this.activeSubmenu = item.value;
    }
  }

  closeSubmenu(): void {
    this.activeSubmenu = null;
  }

  toggleSubmenu(item: NavigationMenuItem): void {
    if (item.children && !item.disabled) {
      this.activeSubmenu =
        this.activeSubmenu === item.value ? null : item.value;
    }
  }

  isSelected(value: string): boolean {
    return this.selectedValue === value;
  }

  hasChildren(item: NavigationMenuItem): boolean {
    return !!item.children && item.children.length > 0;
  }

  get navClasses(): string {
    const base = 'flex gap-2';
    const orientation =
      this.orientation === 'horizontal' ? 'flex-row' : 'flex-col';
    return `${base} ${orientation}`;
  }

  getItemClasses(item: NavigationMenuItem): string {
    const base =
      'relative flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-ds-text-primary';
    const selected = this.isSelected(item.value)
      ? 'bg-ds-primary text-white'
      : '';
    const hover =
      !item.disabled && !this.isSelected(item.value) ? 'hover:bg-ds-hover' : '';
    const disabled = item.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';
    return `${base} ${selected} ${hover} ${disabled}`;
  }
}
