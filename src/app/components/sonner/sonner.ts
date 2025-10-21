import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SonnerService, Toast } from './sonner.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'cashly-sonner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sonner.html',
})
export class SonnerComponent implements OnInit, OnDestroy {
  @Input() position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' =
    'top-right';

  toasts: Toast[] = [];
  private subscription: Subscription | null = null;

  constructor(private sonnerService: SonnerService) {}

  ngOnInit(): void {
    this.subscription = this.sonnerService.toasts$.subscribe(toasts => {
      this.toasts = toasts;
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  closeToast(id: string): void {
    this.sonnerService.removeToast(id);
  }

  get containerClasses(): string {
    const baseClasses =
      'fixed z-50 p-4 flex flex-col gap-3 pointer-events-none max-w-md w-full';

    const positionClasses = {
      'top-right': 'top-0 right-0',
      'top-left': 'top-0 left-0',
      'bottom-right': 'bottom-0 right-0',
      'bottom-left': 'bottom-0 left-0',
    };

    return `${baseClasses} ${positionClasses[this.position]}`;
  }

  getToastClasses(type: string): string {
    const baseClasses =
      'relative pointer-events-auto rounded-lg shadow-lg p-4 flex items-start gap-3 border border-white/20 dark:border-black/20 transition-all duration-300 ease-out animate-slide-in-right backdrop-blur-sm';

    const variantClasses = {
      success: 'bg-ds-success text-ds-primary-text',
      error: 'bg-ds-error text-ds-primary-text',
      warning: 'bg-ds-warning text-ds-primary-text',
      info: 'bg-ds-info text-ds-primary-text',
    };

    return `${baseClasses} ${variantClasses[type as keyof typeof variantClasses] || variantClasses.info}`;
  }

  getIcon(type: string): string {
    const icons = {
      success: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      error:
        'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
      warning:
        'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
      info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    };

    return icons[type as keyof typeof icons] || icons.info;
  }

  trackByToastId(index: number, toast: Toast): string {
    return toast.id;
  }
}
