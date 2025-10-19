import {
  Component,
  Input,
  Output,
  EventEmitter,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ResizablePanel {
  size: number;
  minSize?: number;
  maxSize?: number;
}

export type ResizableOrientation = 'horizontal' | 'vertical';

@Component({
  selector: 'cashly-resizable',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resizable.html',
})
export class ResizableComponent {
  @Input() panels: ResizablePanel[] = [];
  @Input() orientation: ResizableOrientation = 'horizontal';

  @Output() resize = new EventEmitter<ResizablePanel[]>();

  isDragging = false;
  activeHandleIndex = -1;
  startPosition = 0;
  startSizes: number[] = [];

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (!this.isDragging || this.activeHandleIndex === -1) return;

    const delta =
      this.orientation === 'horizontal'
        ? event.clientX - this.startPosition
        : event.clientY - this.startPosition;

    const totalSize = this.panels.reduce((sum, panel) => sum + panel.size, 0);
    const deltaPercent = (delta / totalSize) * 100;

    const leftPanel = this.panels[this.activeHandleIndex];
    const rightPanel = this.panels[this.activeHandleIndex + 1];

    let newLeftSize = this.startSizes[this.activeHandleIndex] + deltaPercent;
    let newRightSize =
      this.startSizes[this.activeHandleIndex + 1] - deltaPercent;

    if (leftPanel.minSize !== undefined) {
      newLeftSize = Math.max(newLeftSize, leftPanel.minSize);
    }
    if (leftPanel.maxSize !== undefined) {
      newLeftSize = Math.min(newLeftSize, leftPanel.maxSize);
    }
    if (rightPanel.minSize !== undefined) {
      newRightSize = Math.max(newRightSize, rightPanel.minSize);
    }
    if (rightPanel.maxSize !== undefined) {
      newRightSize = Math.min(newRightSize, rightPanel.maxSize);
    }

    leftPanel.size = newLeftSize;
    rightPanel.size = newRightSize;

    this.resize.emit(this.panels);
  }

  @HostListener('document:mouseup')
  onMouseUp(): void {
    this.stopResize();
  }

  startResize(index: number): void {
    this.isDragging = true;
    this.activeHandleIndex = index;
    this.startSizes = this.panels.map(panel => panel.size);
    this.resize.emit(this.panels);
  }

  stopResize(): void {
    this.isDragging = false;
    this.activeHandleIndex = -1;
  }

  get containerClasses(): string {
    return `flex ${this.orientation === 'horizontal' ? 'flex-row' : 'flex-col'} h-full`;
  }

  getPanelStyle(panel: ResizablePanel): Record<string, string> {
    return this.orientation === 'horizontal'
      ? { width: `${panel.size}%` }
      : { height: `${panel.size}%` };
  }

  getHandleClasses(): string {
    return this.orientation === 'horizontal'
      ? 'w-1 h-full cursor-col-resize hover:bg-ds-primary transition-colors'
      : 'h-1 w-full cursor-row-resize hover:bg-ds-primary transition-colors';
  }
}
