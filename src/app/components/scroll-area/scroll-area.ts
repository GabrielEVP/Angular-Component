import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';

@Component({
  selector: 'cashly-scroll-area',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './scroll-area.html',
})
export class ScrollAreaComponent implements OnDestroy {
  @Input() orientation: ScrollAreaOrientation = 'vertical';
  @Input() height?: string;
  @Input() width?: string;

  @Output() scroll = new EventEmitter<Event>();

  isScrolling = false;
  private scrollTimeout?: number;

  ngOnDestroy(): void {
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }
  }

  onScroll(event?: Event): void {
    if (event) {
      this.scroll.emit(event);
    }

    this.isScrolling = true;

    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }

    this.scrollTimeout = window.setTimeout(() => {
      this.isScrolling = false;
    }, 1000);
  }

  get viewportClasses(): string {
    const overflow = {
      vertical: 'overflow-y-auto overflow-x-hidden',
      horizontal: 'overflow-x-auto overflow-y-hidden',
      both: 'overflow-auto',
    }[this.orientation];

    return `relative ${overflow}`;
  }

  get viewportStyle(): Record<string, string> {
    const style: Record<string, string> = {};

    if (this.height) {
      style['height'] = this.height;
    }
    if (this.width) {
      style['width'] = this.width;
    }

    return style;
  }

  get scrollbarClasses(): string {
    const position =
      this.orientation === 'horizontal'
        ? 'bottom-0 left-0 h-2'
        : 'right-0 top-0 w-2';

    return `absolute ${position} rounded-full bg-ds-border transition-opacity duration-150 ${
      this.isScrolling ? 'opacity-100' : 'opacity-0'
    }`;
  }
}
