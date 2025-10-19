import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration: number;
  timestamp: number;
}

@Injectable({
  providedIn: 'root',
})
export class SonnerService {
  private toastsSubject = new BehaviorSubject<Toast[]>([]);
  public toasts$: Observable<Toast[]> = this.toastsSubject.asObservable();

  private generateId(): string {
    return `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  private addToast(
    type: ToastType,
    message: string,
    duration: number = 4000
  ): void {
    const toast: Toast = {
      id: this.generateId(),
      type,
      message,
      duration,
      timestamp: Date.now(),
    };

    const currentToasts = this.toastsSubject.value;
    this.toastsSubject.next([toast, ...currentToasts]);

    if (duration > 0) {
      setTimeout(() => {
        this.removeToast(toast.id);
      }, duration);
    }
  }

  public success(message: string, duration?: number): void {
    this.addToast('success', message, duration);
  }

  public error(message: string, duration?: number): void {
    this.addToast('error', message, duration);
  }

  public warning(message: string, duration?: number): void {
    this.addToast('warning', message, duration);
  }

  public info(message: string, duration?: number): void {
    this.addToast('info', message, duration);
  }

  public removeToast(id: string): void {
    const currentToasts = this.toastsSubject.value;
    this.toastsSubject.next(currentToasts.filter(toast => toast.id !== id));
  }

  public clearAll(): void {
    this.toastsSubject.next([]);
  }
}
