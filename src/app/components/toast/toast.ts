import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconButtonComponent } from '../icon-button/icon-button';

@Component({
  selector: 'cashly-toast',
  standalone: true,
  imports: [CommonModule, IconButtonComponent],
  templateUrl: './toast.html',
})
export class ToastComponent implements OnInit, OnDestroy {
  @Input() message: string = '';
  @Input() title: string = '';
  @Input() variant: 'default' | 'success' | 'error' | 'warning' = 'default';
  @Input() position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' =
    'top-right';
  @Input() autoDismiss: boolean = true;
  @Input() duration: number = 3000;
  @Input() visible: boolean = true;

  @Output() dismiss = new EventEmitter<void>();

  private timeoutId?: number;

  ngOnInit() {
    if (this.autoDismiss && this.visible) {
      this.timeoutId = window.setTimeout(() => {
        this.close();
      }, this.duration);
    }
  }

  ngOnDestroy() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  close(): void {
    this.visible = false;
    this.dismiss.emit();
  }

  get toastClasses(): string {
    const baseClasses =
      'flex items-start gap-3 p-4 rounded-lg shadow-lg border transition-all duration-300 min-w-[300px] max-w-md';

    const variantClasses = {
      default: 'bg-ds-bg-primary border-ds-border text-ds-text-primary',
      success: 'bg-ds-success/10 border-ds-success/30 text-ds-text-primary',
      error: 'bg-ds-error/10 border-ds-error/30 text-ds-text-primary',
      warning: 'bg-ds-warning/10 border-ds-warning/30 text-ds-text-primary',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get positionClasses(): string {
    const positions = {
      'top-right': 'fixed top-4 right-4',
      'top-left': 'fixed top-4 left-4',
      'bottom-right': 'fixed bottom-4 right-4',
      'bottom-left': 'fixed bottom-4 left-4',
    };

    return positions[this.position];
  }

  get iconClasses(): string {
    const baseClasses = 'flex-shrink-0 w-5 h-5';

    const variantClasses = {
      default: 'text-ds-text-secondary',
      success: 'text-ds-success',
      error: 'text-ds-error',
      warning: 'text-ds-warning',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get icon(): string {
    const icons = {
      default: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
      success: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      error:
        'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
      warning:
        'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    };

    return icons[this.variant];
  }
}
