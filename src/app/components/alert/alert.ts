import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.html',
})
export class AlertComponent {
  @Input() title: string = '';
  @Input() message: string = '';
  @Input() variant: 'default' | 'error' | 'warning' | 'success' = 'default';
  @Input() dismissible: boolean = false;
  @Input() icon: boolean = true;

  dismissed: boolean = false;

  dismiss() {
    this.dismissed = true;
  }

  get alertClasses(): string {
    const baseClasses =
      'relative rounded-lg border p-4 transition-all duration-200';

    const variantClasses = {
      default: 'bg-ds-secondary border-ds-default text-ds-primary',
      error: 'bg-ds-error/10 border-ds-error/50 text-ds-error',
      warning: 'bg-ds-warning/10 border-ds-warning/50 text-ds-warning',
      success: 'bg-ds-primary border-ds-success/30 text-ds-primary',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get iconColor(): string {
    const colors = {
      default: 'text-ds-secondary',
      error: 'text-ds-error',
      warning: 'text-ds-warning',
      success: 'text-ds-success',
    };

    return colors[this.variant];
  }
}
