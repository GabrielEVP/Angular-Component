import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type TableSize = 'sm' | 'md' | 'lg';
export type TableVariant = 'default' | 'striped' | 'bordered';

@Component({
  selector: 'cashly-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.html',
})
export class TableComponent {
  @Input() size: TableSize = 'md';
  @Input() variant: TableVariant = 'default';
  @Input() hoverable = false;
  @Input() stickyHeader = false;
  @Input() compact = false;
  @Input() fullWidth = true;
  @Input() caption?: string;
  @Input() ariaLabel?: string;

  get wrapperClasses(): string {
    return 'overflow-x-auto rounded-lg border border-ds-border';
  }

  get tableClasses(): string {
    const baseClasses = 'border-collapse bg-ds-bg-primary text-ds-text-primary';

    const sizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    const widthClass = this.fullWidth ? 'w-full' : '';

    const paddingClasses = this.compact
      ? '[&_th]:px-2 [&_th]:py-2 [&_td]:px-2 [&_td]:py-2'
      : '[&_th]:px-4 [&_th]:py-3 [&_td]:px-4 [&_td]:py-3';

    const headerClasses =
      '[&_thead]:bg-ds-bg-secondary [&_thead]:border-b [&_thead]:border-ds-border [&_th]:text-left [&_th]:font-semibold [&_th]:text-ds-text-primary';

    const bodyClasses =
      '[&_tbody_tr]:border-b [&_tbody_tr]:border-ds-border [&_tbody_tr:last-child]:border-0';

    const variantClasses = {
      default: '',
      striped: '[&_tbody_tr:nth-child(even)]:bg-ds-bg-secondary',
      bordered:
        '[&_td]:border [&_td]:border-ds-border [&_th]:border [&_th]:border-ds-border',
    };

    const hoverClass = this.hoverable
      ? '[&_tbody_tr:hover]:bg-ds-hover [&_tbody_tr]:transition-colors'
      : '';

    const stickyClass = this.stickyHeader
      ? '[&_thead]:sticky [&_thead]:top-0 [&_thead]:z-10 [&_thead]:bg-ds-bg-secondary'
      : '';

    return `${baseClasses} ${sizeClasses[this.size]} ${widthClass} ${paddingClasses} ${headerClasses} ${bodyClasses} ${variantClasses[this.variant]} ${hoverClass} ${stickyClass}`.trim();
  }

  get captionClasses(): string {
    return 'text-left py-3 px-4 text-ds-text-secondary font-medium';
  }
}
