import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconButtonComponent } from '../icon-button/icon-button';

@Component({
  selector: 'cashly-pagination',
  standalone: true,
  imports: [CommonModule, IconButtonComponent],
  templateUrl: './pagination.html',
})
export class PaginationComponent {
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 1;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showTotal: boolean = true;

  @Output() pageChange = new EventEmitter<number>();

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
      this.currentPage = page;
      this.pageChange.emit(page);
    }
  }

  onPrevious() {
    if (this.currentPage > 1) {
      this.onPageChange(this.currentPage - 1);
    }
  }

  onNext() {
    if (this.currentPage < this.totalPages) {
      this.onPageChange(this.currentPage + 1);
    }
  }

  get pages(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;

    if (this.totalPages <= maxVisible) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (this.currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push(-1);
        pages.push(this.totalPages);
      } else if (this.currentPage >= this.totalPages - 2) {
        pages.push(1);
        pages.push(-1);
        for (let i = this.totalPages - 3; i <= this.totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push(-1);
        pages.push(this.currentPage - 1);
        pages.push(this.currentPage);
        pages.push(this.currentPage + 1);
        pages.push(-1);
        pages.push(this.totalPages);
      }
    }

    return pages;
  }

  get buttonClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center border font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-ds-focus focus:ring-offset-ds-bg-primary';

    const sizeClasses = {
      sm: 'px-2.5 py-1 text-xs min-w-[28px] h-7 rounded',
      md: 'px-3 py-1.5 text-sm min-w-[36px] h-9 rounded-md',
      lg: 'px-4 py-2 text-base min-w-[44px] h-11 rounded-md',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  getPageButtonClasses(page: number): string {
    const isActive = page === this.currentPage;
    const stateClasses = isActive
      ? 'bg-ds-text-primary text-ds-bg-primary border-ds-text-primary'
      : 'bg-ds-bg-primary text-ds-text-primary hover:bg-ds-bg-secondary border-ds-border hover:border-ds-border-hover';

    return `${this.buttonClasses} ${stateClasses}`.trim();
  }

  get navButtonClasses(): string {
    return `${this.buttonClasses} bg-ds-bg-primary text-ds-text-primary border-ds-border hover:bg-ds-bg-secondary hover:border-ds-border-hover disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-ds-bg-primary disabled:hover:border-ds-border`.trim();
  }

  get ellipsisClasses(): string {
    const baseClasses = 'inline-flex items-center justify-center';

    const sizeClasses = {
      sm: 'px-2.5 py-1 text-xs min-w-[28px] h-7',
      md: 'px-3 py-1.5 text-sm min-w-[36px] h-9',
      lg: 'px-4 py-2 text-base min-w-[44px] h-11',
    };

    return `${baseClasses} ${sizeClasses[this.size]} text-ds-text-tertiary`.trim();
  }

  get totalTextClasses(): string {
    const sizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    return `text-ds-text-secondary ${sizeClasses[this.size]}`.trim();
  }
}
