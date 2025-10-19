import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-separator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './separator.html',
})
export class SeparatorComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() label: string = '';
  @Input() thickness: 'thin' | 'medium' | 'thick' = 'thin';

  get separatorClasses(): string {
    const baseClasses = 'bg-ds-border';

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

  get labelClasses(): string {
    return 'px-4 text-sm text-ds-text-tertiary font-medium whitespace-nowrap';
  }
}
