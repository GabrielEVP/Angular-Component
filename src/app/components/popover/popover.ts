import { Component, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-popover',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popover.html',
})
export class PopoverComponent {
  @Input() content: string = '';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';

  isOpen: boolean = false;

  open(): void {
    this.isOpen = true;
  }

  close(): void {
    this.isOpen = false;
  }

  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  handleEscape(): void {
    this.close();
  }

  handleOutsideClick(): void {
    this.close();
  }

  @HostListener('document:keydown.escape')
  onEscapePress(): void {
    if (this.isOpen) {
      this.handleEscape();
    }
  }

  get popoverClasses(): string {
    const baseClasses =
      'absolute z-50 px-4 py-3 text-sm text-ds-text-primary bg-ds-bg-elevated border border-ds-border rounded-lg shadow-lg transition-all duration-200';

    const visibilityClasses = this.isOpen
      ? 'opacity-100 scale-100'
      : 'opacity-0 scale-95 pointer-events-none';

    return `${baseClasses} ${visibilityClasses}`.trim();
  }

  get popoverPositionClasses(): string {
    const positions = {
      top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
      bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
      left: 'right-full top-1/2 -translate-y-1/2 mr-2',
      right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    };

    return positions[this.position];
  }

  get arrowClasses(): string {
    const baseClasses =
      'absolute w-2 h-2 bg-ds-bg-elevated border-ds-border transform rotate-45';

    const positionClasses = {
      top: 'top-full left-1/2 -translate-x-1/2 -mt-1 border-r border-b',
      bottom: 'bottom-full left-1/2 -translate-x-1/2 -mb-1 border-l border-t',
      left: 'left-full top-1/2 -translate-y-1/2 -ml-1 border-t border-r',
      right: 'right-full top-1/2 -translate-y-1/2 -mr-1 border-b border-l',
    };

    return `${baseClasses} ${positionClasses[this.position]}`.trim();
  }
}
