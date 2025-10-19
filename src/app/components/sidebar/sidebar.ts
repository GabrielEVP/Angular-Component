import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SidebarPosition = 'left' | 'right';
export type SidebarVariant = 'default' | 'elevated';

@Component({
  selector: 'cashly-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  @Input() open = true;
  @Input() position: SidebarPosition = 'left';
  @Input() width = 'w-64';
  @Input() variant: SidebarVariant = 'default';
  @Input() collapsed = false;
  @Input() collapsedWidth = 'w-16';
  @Input() overlay = false;
  @Input() closeOnOverlayClick = true;
  @Input() fixed = false;
  @Input() showBorder = true;
  @Input() ariaLabel?: string;

  @Output() openChange = new EventEmitter<boolean>();
  @Output() collapsedChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  toggle(): void {
    this.open = !this.open;
    this.openChange.emit(this.open);
  }

  close(): void {
    this.open = false;
    this.openChange.emit(false);
    this.closed.emit();
  }

  toggleCollapse(): void {
    this.collapsed = !this.collapsed;
    this.collapsedChange.emit(this.collapsed);
  }

  onOverlayClick(): void {
    if (this.closeOnOverlayClick) {
      this.close();
    }
  }

  get sidebarClasses(): string {
    const baseClasses = 'h-full overflow-y-auto transition-all duration-300';

    const positionClass = this.fixed ? 'fixed top-0 bottom-0' : 'relative';
    const sidePosition = this.position === 'left' ? 'left-0' : 'right-0';

    const widthClass = this.collapsed ? this.collapsedWidth : this.width;

    const variantClasses = {
      default: 'bg-ds-bg-primary',
      elevated: 'bg-ds-bg-elevated shadow-lg',
    };

    const borderClass = this.showBorder
      ? this.position === 'left'
        ? 'border-r border-ds-border'
        : 'border-l border-ds-border'
      : '';

    return `${baseClasses} ${positionClass} ${sidePosition} ${widthClass} ${variantClasses[this.variant]} ${borderClass}`.trim();
  }

  get overlayClasses(): string {
    return 'fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300';
  }
}
