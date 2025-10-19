import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.html',
})
export class CarouselComponent implements OnInit, OnDestroy {
  @Input() items: unknown[] = [];
  @Input() autoplay = false;
  @Input() interval = 3000;
  @Input() loop = true;
  @Input() showDots = true;
  @Input() showArrows = true;

  @Output() slideChange = new EventEmitter<number>();

  currentIndex = 0;
  autoplayTimer?: number;

  ngOnInit(): void {
    if (this.autoplay) {
      this.startAutoplay();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  next(): void {
    if (this.currentIndex < this.items.length - 1) {
      this.currentIndex++;
    } else if (this.loop) {
      this.currentIndex = 0;
    }
    this.slideChange.emit(this.currentIndex);
  }

  previous(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    } else if (this.loop) {
      this.currentIndex = this.items.length - 1;
    }
    this.slideChange.emit(this.currentIndex);
  }

  goTo(index: number): void {
    if (index >= 0 && index < this.items.length) {
      this.currentIndex = index;
      this.slideChange.emit(this.currentIndex);
    }
  }

  startAutoplay(): void {
    this.stopAutoplay();
    this.autoplayTimer = window.setInterval(() => {
      this.next();
    }, this.interval);
  }

  stopAutoplay(): void {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = undefined;
    }
  }

  get translateX(): string {
    return `translateX(-${this.currentIndex * 100}%)`;
  }
}
