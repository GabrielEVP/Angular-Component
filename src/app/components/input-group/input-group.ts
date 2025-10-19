import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-input-group',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './input-group.html',
})
export class InputGroupComponent {
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() prefix: string = '';
  @Input() suffix: string = '';
  @Input() prefixButton: boolean = false;
  @Input() suffixButton: boolean = false;
  @Input() prefixButtonText: string = '';
  @Input() suffixButtonText: string = '';
  @Input() value: string = '';

  @Output() valueChange = new EventEmitter<string>();
  @Output() prefixButtonClick = new EventEmitter<void>();
  @Output() suffixButtonClick = new EventEmitter<void>();

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.valueChange.emit(this.value);
  }

  onPrefixButtonClick() {
    if (!this.disabled) {
      this.prefixButtonClick.emit();
    }
  }

  onSuffixButtonClick() {
    if (!this.disabled) {
      this.suffixButtonClick.emit();
    }
  }

  get containerClasses(): string {
    const baseClasses =
      'flex items-stretch border rounded-md overflow-hidden transition-all duration-150 focus-within:ring-2 focus-within:ring-ds-text-primary';

    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base',
    };

    const stateClasses = this.disabled
      ? 'bg-ds-bg-tertiary cursor-not-allowed opacity-50 border-ds-border'
      : 'bg-ds-bg-primary border-ds-border hover:border-ds-border-hover';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses}`.trim();
  }

  get inputClasses(): string {
    const baseClasses =
      'flex-1 border-0 focus:outline-none focus:ring-0 text-ds-text-primary placeholder:text-ds-text-tertiary';

    const sizeClasses = {
      sm: 'px-3 py-1.5',
      md: 'px-3 py-2',
      lg: 'px-4 py-2.5',
    };

    const disabledClasses = this.disabled
      ? 'bg-ds-bg-tertiary cursor-not-allowed text-ds-text-tertiary'
      : 'bg-ds-bg-primary';

    return `${baseClasses} ${sizeClasses[this.size]} ${disabledClasses}`.trim();
  }

  get addonClasses(): string {
    const baseClasses =
      'inline-flex items-center bg-ds-bg-secondary text-ds-text-secondary border-r border-l border-ds-border';

    const sizeClasses = {
      sm: 'px-3 text-sm',
      md: 'px-3 text-sm',
      lg: 'px-4 text-base',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  get buttonClasses(): string {
    const baseClasses =
      'inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none border-l border-ds-border';

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-3 py-2 text-sm',
      lg: 'px-4 py-2.5 text-base',
    };

    const stateClasses = this.disabled
      ? 'bg-ds-bg-tertiary text-ds-text-tertiary cursor-not-allowed opacity-50'
      : 'bg-ds-bg-secondary text-ds-text-primary hover:bg-ds-bg-tertiary';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses}`.trim();
  }
}
