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
      default: 'bg-gray-50 border-gray-300 text-gray-900',
      error: 'bg-red-50 border-red-300 text-red-900',
      warning: 'bg-yellow-50 border-yellow-300 text-yellow-900',
      success: 'bg-green-50 border-green-300 text-green-900',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get iconColor(): string {
    const colors = {
      default: 'text-gray-600',
      error: 'text-red-600',
      warning: 'text-yellow-600',
      success: 'text-green-600',
    };

    return colors[this.variant];
  }
}
