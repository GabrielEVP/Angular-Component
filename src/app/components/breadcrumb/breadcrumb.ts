import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  active?: boolean;
}

@Component({
  selector: 'cashly-breadcrumb',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breadcrumb.html',
})
export class BreadcrumbComponent {
  @Input() items: BreadcrumbItem[] = [];
  @Input() separator: 'slash' | 'chevron' | 'dot' = 'chevron';

  get separatorIcon(): string {
    switch (this.separator) {
      case 'slash':
        return '/';
      case 'dot':
        return '•';
      default:
        return '';
    }
  }
}
