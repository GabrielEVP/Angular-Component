import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'cashly-hover-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hover-card.html',
})
export class HoverCardComponent {
  @Input() openDelay = 200;
  @Input() closeDelay = 300;

  isOpen = false;
  private openTimeout?: number;
  private closeTimeout?: number;

  open(): void {
    this.clearCloseTimeout();
    this.openTimeout = window.setTimeout(() => {
      this.isOpen = true;
    }, this.openDelay);
  }

  close(): void {
    this.clearOpenTimeout();
    this.closeTimeout = window.setTimeout(() => {
      this.isOpen = false;
    }, this.closeDelay);
  }

  private clearOpenTimeout(): void {
    if (this.openTimeout) {
      clearTimeout(this.openTimeout);
      this.openTimeout = undefined;
    }
  }

  clearCloseTimeout(): void {
    if (this.closeTimeout) {
      clearTimeout(this.closeTimeout);
      this.closeTimeout = undefined;
    }
  }
}
