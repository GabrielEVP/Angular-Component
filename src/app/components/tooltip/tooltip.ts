import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-tooltip',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tooltip.html',
})
export class TooltipComponent {
  @Input() content: string = '';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';

  isVisible: boolean = false;

  show(): void {
    this.isVisible = true;
  }

  hide(): void {
    this.isVisible = false;
  }

  get tooltipClasses(): string {
    const baseClasses =
      'absolute z-50 px-3 py-2 text-xs font-medium text-ds-primary-text bg-ds-primary rounded-lg shadow-lg transition-opacity duration-200 whitespace-nowrap pointer-events-none';

    const visibilityClasses = this.isVisible ? 'opacity-100' : 'opacity-0';

    return `${baseClasses} ${visibilityClasses}`.trim();
  }

  get tooltipPositionClasses(): string {
    const positions = {
      top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
      bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
      left: 'right-full top-1/2 -translate-y-1/2 mr-2',
      right: 'left-full top-1/2 -translate-y-1/2 ml-2',
    };

    return positions[this.position];
  }

  get arrowClasses(): string {
    const baseClasses = 'absolute w-2 h-2 bg-ds-primary transform rotate-45';

    const positionClasses = {
      top: 'top-full left-1/2 -translate-x-1/2 -mt-1',
      bottom: 'bottom-full left-1/2 -translate-x-1/2 -mb-1',
      left: 'left-full top-1/2 -translate-y-1/2 -ml-1',
      right: 'right-full top-1/2 -translate-y-1/2 -mr-1',
    };

    return `${baseClasses} ${positionClasses[this.position]}`.trim();
  }
}
