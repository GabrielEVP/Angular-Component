import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AspectRatioPreset =
  | 'video'
  | 'square'
  | 'portrait'
  | 'ultrawide'
  | 'classic';

@Component({
  selector: 'cashly-aspect-ratio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aspect-ratio.html',
})
export class AspectRatioComponent implements OnInit, OnChanges {
  @Input() ratio?: number;
  @Input() preset?: AspectRatioPreset;

  paddingPercentage = 100;

  private readonly presetRatios: Record<AspectRatioPreset, number> = {
    video: 16 / 9,
    square: 1,
    portrait: 3 / 4,
    ultrawide: 21 / 9,
    classic: 4 / 3,
  };

  ngOnInit(): void {
    this.calculatePadding();
  }

  ngOnChanges(): void {
    this.calculatePadding();
  }

  private calculatePadding(): void {
    const effectiveRatio =
      this.ratio ?? (this.preset ? this.presetRatios[this.preset] : 1);
    this.paddingPercentage = (1 / effectiveRatio) * 100;
  }

  get containerClasses(): string {
    return 'relative w-full overflow-hidden';
  }

  get innerClasses(): string {
    return 'absolute inset-0 w-full h-full overflow-hidden';
  }
}
