import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button';

@Component({
  selector: 'cashly-no-data',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './no-data.html',
})
export class NoDataComponent {
  @Input() title: string = 'No hay datos';
  @Input() description: string = 'No se encontraron resultados para mostrar';
  @Input() icon: 'default' | 'search' | 'folder' | 'file' = 'default';
  @Input() actionText: string = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  @Output() actionClick = new EventEmitter<void>();

  onActionClick() {
    this.actionClick.emit();
  }

  get containerClasses(): string {
    const baseClasses = 'flex flex-col items-center justify-center text-center';

    const sizeClasses = {
      sm: 'py-8 px-4',
      md: 'py-12 px-6',
      lg: 'py-16 px-8',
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

  get textSizeClasses(): { title: string; description: string } {
    const sizes = {
      sm: { title: 'text-base', description: 'text-sm' },
      md: { title: 'text-lg', description: 'text-base' },
      lg: { title: 'text-xl', description: 'text-lg' },
    };

    return sizes[this.size];
  }
}
