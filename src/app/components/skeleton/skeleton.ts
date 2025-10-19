import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-skeleton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton.html',
})
export class SkeletonComponent {
  @Input() variant: 'text' | 'circle' | 'rectangle' = 'text';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() width: string = '';
  @Input() height: string = '';
  @Input() animated: boolean = true;

  get skeletonClasses(): string {
    const baseClasses = 'bg-ds-bg-tertiary';

    const animationClasses = this.animated ? 'animate-pulse' : '';

    const variantClasses = {
      text: 'rounded',
      circle: 'rounded-full',
      rectangle: 'rounded-md',
    };

    const sizeClasses = {
      text: {
        sm: 'h-3',
        md: 'h-4',
        lg: 'h-5',
      },
      circle: {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
      },
      rectangle: {
        sm: 'w-24 h-24',
        md: 'w-32 h-32',
        lg: 'w-48 h-48',
      },
    };

    const defaultSizeClass = sizeClasses[this.variant][this.size];

    return `${baseClasses} ${variantClasses[this.variant]} ${defaultSizeClass} ${animationClasses}`.trim();
  }

  get customStyles(): { [key: string]: string } {
    const styles: { [key: string]: string } = {};

    if (this.width) {
      styles['width'] = this.width;
    }

    if (this.height) {
      styles['height'] = this.height;
    }

    return styles;
  }
}
