import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-alert-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert-dialog.html',
})
export class AlertDialogComponent {
  @Input() isOpen: boolean = false;
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() cancelText: string = 'Cancelar';
  @Input() confirmText: string = 'Confirmar';
  @Input() variant: 'default' | 'destructive' = 'default';

  @Output() onCancel = new EventEmitter<void>();
  @Output() onConfirm = new EventEmitter<void>();
  @Output() isOpenChange = new EventEmitter<boolean>();

  cancel() {
    this.isOpen = false;
    this.isOpenChange.emit(false);
    this.onCancel.emit();
  }

  confirm() {
    this.onConfirm.emit();
  }

  closeBackdrop(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.cancel();
    }
  }

  get confirmButtonClasses(): string {
    const baseClasses =
      'px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

    const variantClasses = {
      default:
        'bg-ds-primary text-ds-primary hover:bg-ds-elevated focus:ring-ds-focus active:bg-ds-elevated',
      destructive:
        'bg-ds-error text-ds-primary hover:bg-red-700 focus:ring-red-500 active:bg-red-800',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }
}
