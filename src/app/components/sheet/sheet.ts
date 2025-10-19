import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type SheetSide = 'left' | 'right' | 'top' | 'bottom';

@Component({
  selector: 'cashly-sheet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sheet.html',
})
export class SheetComponent implements OnChanges {
  @Input() open = false;
  @Input() side: SheetSide = 'right';
  @Input() size?: string;
  @Input() showClose = true;
  @Input() closeOnBackdropClick = true;
  @Input() preventBodyScroll = true;
  @Input() ariaLabel?: string;

  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open'] && this.preventBodyScroll) {
      if (this.open) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  }

  close(): void {
    this.open = false;
    this.openChange.emit(false);
    this.closed.emit();
  }

  onBackdropClick(): void {
    if (this.closeOnBackdropClick) {
      this.close();
    }
  }

  get sheetClasses(): string {
    const base =
      'fixed bg-ds-bg-primary z-50 shadow-xl transition-transform duration-300';
    const position =
      this.side === 'left'
        ? 'left-0 top-0 bottom-0'
        : this.side === 'right'
          ? 'right-0 top-0 bottom-0'
          : this.side === 'top'
            ? 'top-0 left-0 right-0'
            : 'bottom-0 left-0 right-0';

    return `${base} ${position}`;
  }

  get sheetStyle(): Record<string, string> {
    const style: Record<string, string> = {};

    if (this.size) {
      if (this.side === 'left' || this.side === 'right') {
        style['width'] = this.size;
      } else {
        style['height'] = this.size;
      }
    } else {
      if (this.side === 'left' || this.side === 'right') {
        style['width'] = '400px';
      } else {
        style['height'] = '300px';
      }
    }

    return style;
  }
}
