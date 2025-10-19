import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.html',
})
export class LoaderComponent {
  @Input() variant: 'spinner' | 'dots' | 'bars' = 'spinner';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() color: 'black' | 'gray' = 'black';

  get loaderClasses(): string {
    const colorClasses = {
      black: 'text-ds-text-primary',
      gray: 'text-ds-text-secondary',
    };

    return colorClasses[this.color];
  }

  get spinnerSize(): string {
    const sizes = {
      sm: 'w-4 h-4',
      md: 'w-8 h-8',
      lg: 'w-12 h-12',
    };

    return sizes[this.size];
  }

  get dotSize(): string {
    const sizes = {
      sm: 'w-1.5 h-1.5',
      md: 'w-2.5 h-2.5',
      lg: 'w-4 h-4',
    };

    return sizes[this.size];
  }

  get barSize(): string {
    const sizes = {
      sm: 'w-1 h-6',
      md: 'w-1.5 h-10',
      lg: 'w-2 h-14',
    };

    return sizes[this.size];
  }

  get containerGap(): string {
    const gaps = {
      sm: 'gap-1',
      md: 'gap-1.5',
      lg: 'gap-2',
    };

    return gaps[this.size];
  }
}
