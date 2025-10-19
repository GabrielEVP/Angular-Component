import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.html',
})
export class AvatarComponent {
  @Input() src: string = '';
  @Input() alt: string = 'Avatar';
  @Input() fallback: string = '';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() shape: 'circle' | 'square' = 'circle';
  @Input() status: 'online' | 'offline' | 'away' | 'none' = 'none';

  imageError: boolean = false;

  onImageError() {
    this.imageError = true;
  }

  get avatarClasses(): string {
    const baseClasses =
      'relative inline-flex items-center justify-center bg-ds-tertiary text-ds-primary font-semibold overflow-hidden border border-ds-default';

    const sizeClasses = {
      sm: 'w-8 h-8 text-xs',
      md: 'w-10 h-10 text-sm',
      lg: 'w-12 h-12 text-base',
      xl: 'w-16 h-16 text-lg',
    };

    const shapeClasses = {
      circle: 'rounded-full',
      square: 'rounded-md',
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${shapeClasses[this.shape]}`.trim();
  }

  get statusClasses(): string {
    const baseClasses =
      'absolute bottom-0 right-0 rounded-full border-2 border-ds-default';

    const sizeClasses = {
      sm: 'w-2 h-2',
      md: 'w-2.5 h-2.5',
      lg: 'w-3 h-3',
      xl: 'w-4 h-4',
    };

    const statusColors = {
      online: 'bg-ds-success',
      offline: 'bg-ds-elevated',
      away: 'bg-ds-warning',
      none: '',
    };

    return `${baseClasses} ${sizeClasses[this.size]} ${statusColors[this.status]}`.trim();
  }

  get initials(): string {
    if (this.fallback) {
      return this.fallback
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    return this.alt
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
