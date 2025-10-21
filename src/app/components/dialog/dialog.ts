import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconButtonComponent } from '../icon-button/icon-button';

export type DialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type DialogPosition = 'center' | 'top' | 'bottom';

@Component({
  selector: 'cashly-dialog',
  standalone: true,
  imports: [CommonModule, IconButtonComponent],
  templateUrl: './dialog.html',
})
export class DialogComponent implements OnChanges {
  @Input() open = false;
  @Input() size: DialogSize = 'md';
  @Input() position: DialogPosition = 'center';
  @Input() showClose = true;
  @Input() closeOnBackdropClick = true;
  @Input() closeOnEscape = true;
  @Input() preventBodyScroll = true;
  @Input() backdropOpacity = 50;
  @Input() ariaLabelledBy?: string;
  @Input() ariaDescribedBy?: string;

  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();
  @Output() backdropClick = new EventEmitter<void>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open'] && this.preventBodyScroll) {
      if (this.open) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.open && this.closeOnEscape && event.key === 'Escape') {
      event.preventDefault();
      this.close();
    }
  }

  close(): void {
    this.open = false;
    this.openChange.emit(false);
    this.closed.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.backdropClick.emit();
      if (this.closeOnBackdropClick) {
        this.close();
      }
    }
  }

  get containerClasses(): string {
    const baseClasses =
      'fixed inset-0 z-50 flex justify-center overflow-y-auto p-4';

    const positionClasses = {
      center: 'items-center',
      top: 'items-start pt-20',
      bottom: 'items-end pb-20',
    };

    return `${baseClasses} ${positionClasses[this.position]}`.trim();
  }

  get backdropClasses(): string {
    const baseClasses =
      'fixed inset-0 bg-black transition-opacity duration-300';
    const opacityClass = `bg-opacity-${this.backdropOpacity}`;

    return `${baseClasses} ${opacityClass}`.trim();
  }

  get dialogClasses(): string {
    const baseClasses =
      'relative z-10 w-full bg-ds-bg-elevated rounded-lg shadow-xl transition-all duration-300 transform';

    const sizeClasses = {
      sm: 'max-w-sm',
      md: 'max-w-md',
      lg: 'max-w-lg',
      xl: 'max-w-xl',
      full: 'max-w-7xl',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  get closeButtonClasses(): string {
    return 'absolute top-4 right-4 inline-flex items-center justify-center w-8 h-8 rounded-md text-ds-text-secondary hover:text-ds-text-primary hover:bg-ds-hover transition-colors';
  }
}
