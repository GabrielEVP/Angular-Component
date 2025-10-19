import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-collapsible',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collapsible.html',
})
export class CollapsibleComponent {
  @Input() title: string = '';
  @Input() isOpen: boolean = false;
  @Input() disabled: boolean = false;

  @Output() openChange = new EventEmitter<boolean>();

  private static idCounter = 0;
  readonly contentId = `collapsible-content-${++CollapsibleComponent.idCounter}`;

  toggle(): void {
    if (this.disabled) return;

    this.isOpen = !this.isOpen;
    this.openChange.emit(this.isOpen);
  }

  get triggerClasses(): string {
    const baseClasses =
      'flex items-center justify-between w-full px-4 py-3 text-left bg-ds-bg-primary border border-ds-border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ds-focus focus:ring-offset-2 focus:ring-offset-ds-bg-primary';

    const hoverClasses = this.disabled
      ? ''
      : 'hover:bg-ds-bg-secondary hover:border-ds-border-hover';

    const disabledClasses = this.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';

    return `${baseClasses} ${hoverClasses} ${disabledClasses}`.trim();
  }

  get chevronClasses(): string {
    const baseClasses =
      'w-5 h-5 text-ds-text-secondary transition-transform duration-200';
    const rotateClass = this.isOpen ? 'rotate-180' : '';

    return `${baseClasses} ${rotateClass}`.trim();
  }

  get contentClasses(): string {
    return 'overflow-hidden transition-all duration-200 ease-in-out';
  }

  get triggerId(): string {
    return `${this.contentId}-trigger`;
  }
}
