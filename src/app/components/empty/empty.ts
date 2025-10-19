import {
  Component,
  Input,
  Output,
  EventEmitter,
  ContentChild,
  ElementRef,
  AfterContentInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-empty',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empty.html',
})
export class EmptyComponent implements AfterContentInit {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() actionText: string = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showIcon: boolean = true;

  @Output() actionClick = new EventEmitter<void>();

  @ContentChild('icon') iconContent?: ElementRef;

  hasIconContent: boolean = false;

  ngAfterContentInit(): void {
    this.hasIconContent = !!this.iconContent;
  }

  onActionClick(): void {
    this.actionClick.emit();
  }

  get containerClasses(): string {
    const baseClasses =
      'flex flex-col items-center justify-center text-center bg-ds-bg-secondary rounded-lg transition-all duration-200';

    const sizeClasses = {
      sm: 'py-8 px-6',
      md: 'py-12 px-8',
      lg: 'py-16 px-10',
    };

    return `${baseClasses} ${sizeClasses[this.size]}`.trim();
  }

  get iconSize(): string {
    const sizes = {
      sm: 'w-12 h-12',
      md: 'w-16 h-16',
      lg: 'w-20 h-20',
    };

    return sizes[this.size];
  }

  get titleSize(): string {
    const sizes = {
      sm: 'text-base',
      md: 'text-lg',
      lg: 'text-xl',
    };

    return sizes[this.size];
  }

  get descriptionSize(): string {
    const sizes = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    };

    return sizes[this.size];
  }

  get titleClasses(): string {
    return `font-semibold text-ds-text-secondary mb-2 ${this.titleSize}`.trim();
  }

  get descriptionClasses(): string {
    return `text-ds-text-tertiary max-w-md ${this.descriptionSize}`.trim();
  }

  get buttonClasses(): string {
    return 'mt-6 px-4 py-2 bg-ds-text-primary text-ds-bg-primary rounded-lg font-medium hover:opacity-90 transition-opacity duration-200';
  }
}
