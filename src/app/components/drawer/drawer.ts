import {
  Component,
  Input,
  Output,
  EventEmitter,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-drawer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drawer.html',
  styleUrls: ['./drawer.css'],
})
export class DrawerComponent {
  @Input() isOpen: boolean = false;
  @Input() position: 'left' | 'right' | 'top' | 'bottom' = 'right';
  @Input() title: string = '';
  @Input() showCloseButton: boolean = true;
  @Input() closeOnBackdrop: boolean = true;
  @Input() closeOnEsc: boolean = true;

  @Output() onClose = new EventEmitter<void>();
  @Output() isOpenChange = new EventEmitter<boolean>();

  @HostListener('document:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent): void {
    if (this.isOpen && this.closeOnEsc && event.key === 'Escape') {
      this.close();
    }
  }

  get drawerClasses(): string {
    const baseClasses = 'fixed bg-ds-bg-elevated shadow-2xl z-50';

    const positionClasses = {
      left: 'left-0 top-0 h-full w-80',
      right: 'right-0 top-0 h-full w-80',
      top: 'top-0 left-0 w-full h-80',
      bottom: 'bottom-0 left-0 w-full h-80',
    };

    return `${baseClasses} ${positionClasses[this.position]}`.trim();
  }

  get animationClasses(): string {
    const animations = {
      left: 'animate-slide-in-left',
      right: 'animate-slide-in-right',
      top: 'animate-slide-in-top',
      bottom: 'animate-slide-in-bottom',
    };

    return animations[this.position];
  }

  close(): void {
    this.isOpen = false;
    this.isOpenChange.emit(false);
    this.onClose.emit();
  }

  handleBackdropClick(event: MouseEvent): void {
    if (this.closeOnBackdrop && event.target === event.currentTarget) {
      this.close();
    }
  }
}
