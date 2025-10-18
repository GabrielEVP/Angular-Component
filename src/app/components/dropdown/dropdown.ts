import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface DropdownItem {
  label?: string;
  value?: any;
  icon?: string;
  disabled?: boolean;
  separator?: boolean;
  danger?: boolean;
}

@Component({
  selector: 'cashly-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.html',
})
export class DropdownComponent {
  @Input() items: DropdownItem[] = [];
  @Input() triggerText: string = 'Menu';
  @Input() position: 'left' | 'right' = 'right';
  @Input() disabled: boolean = false;

  @Output() itemClick = new EventEmitter<DropdownItem>();

  isOpen: boolean = false;

  toggleDropdown() {
    if (this.disabled) return;
    this.isOpen = !this.isOpen;
  }

  closeDropdown() {
    this.isOpen = false;
  }

  onItemClick(item: DropdownItem) {
    if (item.disabled || item.separator) return;
    this.itemClick.emit(item);
    this.closeDropdown();
  }

  get dropdownPositionClasses(): string {
    return this.position === 'left' ? 'left-0' : 'right-0';
  }
}
