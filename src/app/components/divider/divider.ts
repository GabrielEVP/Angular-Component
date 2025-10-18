import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-divider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './divider.html',
})
export class DividerComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() label: string = '';
  @Input() labelPosition: 'left' | 'center' | 'right' = 'center';
  @Input() thickness: 'thin' | 'medium' | 'thick' = 'thin';

  get dividerClasses(): string {
    const baseClasses = 'bg-ds-elevated';

    const thicknessClasses = {
      thin: this.orientation === 'horizontal' ? 'h-px' : 'w-px',
      medium: this.orientation === 'horizontal' ? 'h-0.5' : 'w-0.5',
      thick: this.orientation === 'horizontal' ? 'h-1' : 'w-1',
    };

    return `${baseClasses} ${thicknessClasses[this.thickness]}`.trim();
  }

  get containerClasses(): string {
    if (this.orientation === 'vertical') {
      return 'flex items-stretch h-full';
    }
    return this.label ? 'flex items-center w-full' : 'w-full';
  }

  get labelAlignClasses(): string {
    const positions = {
      left: 'justify-start',
      center: 'justify-center',
      right: 'justify-end',
    };
    return positions[this.labelPosition];
  }
}
