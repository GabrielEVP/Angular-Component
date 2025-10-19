import {
  Component,
  Input,
  Output,
  EventEmitter,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-context-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './context-menu.html',
})
export class ContextMenuComponent {
  @Input() open = false;
  @Input() x = 0;
  @Input() y = 0;
  @Input() ariaLabel?: string;

  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  @HostListener('document:click')
  onDocumentClick(): void {
    if (this.open) {
      this.close();
    }
  }

  openMenu(x: number, y: number): void {
    this.x = x;
    this.y = y;
    this.open = true;
    this.openChange.emit(true);
  }

  close(): void {
    this.open = false;
    this.openChange.emit(false);
    this.closed.emit();
  }

  onMenuClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  get menuClasses(): string {
    return 'fixed z-50 min-w-[200px] bg-ds-bg-elevated border border-ds-border rounded-lg shadow-lg py-2 transition-all duration-200';
  }

  get menuStyle(): Record<string, string> {
    return {
      left: `${this.x}px`,
      top: `${this.y}px`,
    };
  }
}
