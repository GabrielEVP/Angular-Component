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
    const baseClasses = 'flex items-stretch border rounded-md overflow-hidden transition-all duration-200 focus-within:ring-2 focus-within:ring-offset-1 focus-within:ring-gray-500';

    const sizeClasses = {
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base',
    };

    const stateClasses = this.disabled
      ? 'bg-ds-secondary cursor-not-allowed opacity-60 border-ds-default'
      : 'bg-ds-primary border-ds-default hover:border-ds-hover';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses}`.trim();
  }

  get inputClasses(): string {
    const baseClasses = 'flex-1 border-0 focus:outline-none focus:ring-0';

    const sizeClasses = {
      sm: 'px-3 py-1.5',
      md: 'px-4 py-2',
      lg: 'px-4 py-3',
    };

    const disabledClasses = this.disabled
      ? 'bg-ds-secondary cursor-not-allowed'
      : 'bg-ds-primary';

    return `${baseClasses} ${sizeClasses[this.size]} ${disabledClasses}`.trim();
  }

  get addonClasses(): string {
    const baseClasses = 'inline-flex items-center bg-ds-secondary border-r border-l border-ds-default';

    const sizeClasses = {
      sm: 'px-3 text-sm',
      md: 'px-4 text-sm',
      lg: 'px-4 text-base',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  get buttonClasses(): string {
    const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none';

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-sm',
      lg: 'px-4 py-3 text-base',
    };

    const stateClasses = this.disabled
      ? 'bg-ds-tertiary text-ds-tertiary cursor-not-allowed'
      : 'bg-ds-primary text-ds-primary hover:bg-ds-elevated active:bg-ds-elevated';

    return `${baseClasses} ${sizeClasses[this.size]} ${stateClasses}`.trim();
  }
}
