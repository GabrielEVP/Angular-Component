import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button';

@Component({
  selector: 'cashly-alert-dialog',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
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
}
