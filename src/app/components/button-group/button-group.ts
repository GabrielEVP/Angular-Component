import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonGroupOrientation = 'horizontal' | 'vertical';
export type ButtonGroupSize = 'sm' | 'md' | 'lg';
export type ButtonGroupVariant = 'default' | 'outline' | 'ghost';

@Component({
  selector: 'cashly-button-group',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button-group.html',
})
export class ButtonGroupComponent {
  @Input() orientation: ButtonGroupOrientation = 'horizontal';
  @Input() size: ButtonGroupSize = 'md';
  @Input() variant: ButtonGroupVariant = 'default';
  @Input() fullWidth = false;
  @Input() attached = true;
  @Input() disabled = false;
  @Input() ariaLabel?: string;

  get containerClasses(): string {
    const baseClasses =
      'flex border border-ds-border bg-ds-bg-primary overflow-hidden rounded-md';

    const orientationClasses =
      this.orientation === 'horizontal' ? 'flex-row' : 'flex-col';

    const widthClasses = this.fullWidth ? 'w-full flex' : 'inline-flex';

    const sizeClasses = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    const dividerClasses = this.attached
      ? this.orientation === 'horizontal'
        ? 'divide-x divide-ds-border'
        : 'divide-y divide-ds-border'
      : 'gap-2';

    const disabledClasses = this.disabled
      ? 'opacity-50 pointer-events-none'
      : '';

    return `${baseClasses} ${orientationClasses} ${widthClasses} ${sizeClasses[this.size]} ${dividerClasses} ${disabledClasses}`.trim();
  }
}
