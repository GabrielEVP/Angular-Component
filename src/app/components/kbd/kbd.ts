import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export type KbdSize = 'sm' | 'md' | 'lg';
export type KbdVariant = 'default' | 'outline' | 'solid';

@Component({
  selector: 'cashly-kbd',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kbd.html',
})
export class KbdComponent implements OnChanges {
  @Input() keys?: string;
  @Input() separator = '+';
  @Input() size: KbdSize = 'md';
  @Input() variant: KbdVariant = 'default';

  keyArray: string[] = [];

  ngOnChanges(): void {
    if (this.keys) {
      this.keyArray = this.keys.split(this.separator).map(k => k.trim());
    }
  }

  get kbdClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center font-mono font-semibold rounded-md transition-all duration-200';

    const sizeClasses = {
      sm: 'text-xs px-1.5 py-0.5 min-w-[1.5rem]',
      md: 'text-sm px-2 py-1 min-w-[2rem]',
      lg: 'text-base px-2.5 py-1.5 min-w-[2.5rem]',
    };

    const variantClasses = {
      default:
        'bg-ds-bg-secondary text-ds-text-primary border border-ds-border shadow-sm',
      outline:
        'bg-transparent text-ds-text-primary border-2 border-ds-border',
      solid:
        'bg-ds-primary text-ds-bg-primary border border-ds-primary shadow-sm',
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${variantClasses[this.variant]}`.trim();
  }

  get separatorClasses(): string {
    return 'text-ds-text-tertiary mx-1 select-none';
  }
}
