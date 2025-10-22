import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MouseEventLike {
  clientX: number;
  clientY: number;
  target: unknown;
}

interface SVGElementLike {
  ownerSVGElement: SVGSVGElementLike | null;
}

interface SVGSVGElementLike {
  createSVGPoint(): SVGPointLike;
  getScreenCTM(): SVGMatrixLike | null;
}

interface SVGPointLike {
  x: number;
  y: number;
  matrixTransform(arg: SVGMatrixLike): SVGPointLike;
}

interface SVGMatrixLike {
  inverse(): SVGMatrixLike;
}

export type ChartType = 'line' | 'bar' | 'pie' | 'doughnut' | 'area';
export type ChartSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface ChartDataset {
  label: string;
  data: number[];
  color?: string;
  backgroundColor?: string;
  borderColor?: string;
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  label: string;
  value: number;
  datasetLabel?: string;
}

@Component({
  selector: 'cashly-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.html',
  styleUrls: ['./chart.css'],
})
export class ChartComponent {
  @Input() type: ChartType = 'line';
  @Input() size: ChartSize = 'md';
  @Input() data: ChartDataPoint[] = [];
  @Input() datasets: ChartDataset[] = [];
  @Input() labels: string[] = [];
  @Input() title?: string;
  @Input() showLegend = true;
  @Input() showGrid = true;
  @Input() showTooltip = true;
  @Input() loading = false;
  @Input() height?: string;
  @Input() ariaLabel?: string;

  tooltipState: TooltipState = {
    visible: false,
    x: 0,
    y: 0,
    label: '',
    value: 0,
    datasetLabel: undefined,
  };

  private currentHoverDataset: string | undefined = undefined;

  readonly viewBoxWidth = 800;
  readonly viewBoxHeight = 400;
  readonly padding = { top: 20, right: 20, bottom: 40, left: 50 };

  get containerHeight(): string {
    if (this.height) {
      return this.height;
    }

    const heights: Record<ChartSize, string> = {
      sm: '200px',
      md: '300px',
      lg: '400px',
      xl: '500px',
    };

    return heights[this.size];
  }

  get effectiveAriaLabel(): string {
    if (this.ariaLabel) {
      return this.ariaLabel;
    }
    return `${this.type} chart`;
  }

  get hasData(): boolean {
    if (this.type === 'pie' || this.type === 'doughnut') {
      return this.data.length > 0;
    }
    return this.datasets.length > 0;
  }

  get chartWidth(): number {
    return this.viewBoxWidth - this.padding.left - this.padding.right;
  }

  get chartHeight(): number {
    return this.viewBoxHeight - this.padding.top - this.padding.bottom;
  }

  get defaultColors(): string[] {
    return [
      '#6B7280',
      '#9CA3AF',
      '#4B5563',
      '#374151',
      '#1F2937',
      '#6B7280',
      '#9CA3AF',
      '#4B5563',
      '#374151',
      '#1F2937',
    ];
  }

  getColor(index: number, customColor?: string): string {
    if (customColor) {
      return customColor;
    }
    return this.defaultColors[index % this.defaultColors.length];
  }

  getMaxValue(): number {
    if (this.type === 'pie' || this.type === 'doughnut') {
      return Math.max(...this.data.map(d => d.value));
    }

    const allValues = this.datasets.flatMap(ds => ds.data);
    return Math.max(...allValues, 0);
  }

  getMinValue(): number {
    if (this.type === 'pie' || this.type === 'doughnut') {
      return 0;
    }

    const allValues = this.datasets.flatMap(ds => ds.data);
    return Math.min(...allValues, 0);
  }

  scaleY(value: number): number {
    const max = this.getMaxValue();
    const min = this.getMinValue();
    const range = max - min || 1;

    const normalizedValue = (value - min) / range;
    return this.chartHeight - normalizedValue * this.chartHeight;
  }

  getLinePathData(dataset: ChartDataset): string {
    if (!dataset.data.length || !this.labels.length) {
      return '';
    }

    const points: string[] = [];
    const xStep = this.chartWidth / (this.labels.length - 1 || 1);

    dataset.data.forEach((value, index) => {
      const x = this.padding.left + index * xStep;
      const y = this.padding.top + this.scaleY(value);
      points.push(`${index === 0 ? 'M' : 'L'} ${x} ${y}`);
    });

    return points.join(' ');
  }

  getAreaPathData(dataset: ChartDataset): string {
    if (!dataset.data.length || !this.labels.length) {
      return '';
    }

    const linePath = this.getLinePathData(dataset);
    const xStep = this.chartWidth / (this.labels.length - 1 || 1);
    const lastX = this.padding.left + (dataset.data.length - 1) * xStep;
    const baseY = this.padding.top + this.chartHeight;

    return `${linePath} L ${lastX} ${baseY} L ${this.padding.left} ${baseY} Z`;
  }

  getBarX(dataIndex: number, datasetIndex: number = 0): number {
    const barWidth = this.getBarWidth();
    const groupWidth = barWidth * this.datasets.length;
    const xStep = this.chartWidth / this.labels.length;

    return (
      this.padding.left +
      dataIndex * xStep +
      datasetIndex * barWidth +
      (xStep - groupWidth) / 2
    );
  }

  getBarY(value: number): number {
    return this.padding.top + this.scaleY(value);
  }

  getBarWidth(): number {
    const availableWidth = this.chartWidth / this.labels.length;
    const maxBarWidth = 40;
    return Math.min((availableWidth / this.datasets.length) * 0.8, maxBarWidth);
  }

  getBarHeight(value: number): number {
    const max = this.getMaxValue();
    const min = this.getMinValue();
    const range = max - min || 1;

    return Math.abs(((value - min) / range) * this.chartHeight);
  }

  getPieSlicePath(dataPoint: ChartDataPoint, index: number): string {
    const total = this.data.reduce((sum, d) => sum + d.value, 0);
    const centerX = this.viewBoxWidth / 2;
    const centerY = this.viewBoxHeight / 2;
    const radius = Math.min(centerX, centerY) - 40;

    let currentAngle = -Math.PI / 2;
    for (let i = 0; i < index; i++) {
      currentAngle += (this.data[i].value / total) * 2 * Math.PI;
    }

    const startAngle = currentAngle;
    const endAngle = currentAngle + (dataPoint.value / total) * 2 * Math.PI;

    const startX = centerX + radius * Math.cos(startAngle);
    const startY = centerY + radius * Math.sin(startAngle);
    const endX = centerX + radius * Math.cos(endAngle);
    const endY = centerY + radius * Math.sin(endAngle);

    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

    return `M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY} Z`;
  }

  getDoughnutInnerRadius(): number {
    const centerX = this.viewBoxWidth / 2;
    const centerY = this.viewBoxHeight / 2;
    const outerRadius = Math.min(centerX, centerY) - 40;
    return outerRadius * 0.6;
  }

  getDoughnutSlicePath(dataPoint: ChartDataPoint, index: number): string {
    const total = this.data.reduce((sum, d) => sum + d.value, 0);
    const centerX = this.viewBoxWidth / 2;
    const centerY = this.viewBoxHeight / 2;
    const outerRadius = Math.min(centerX, centerY) - 40;
    const innerRadius = outerRadius * 0.6;

    let currentAngle = -Math.PI / 2;
    for (let i = 0; i < index; i++) {
      currentAngle += (this.data[i].value / total) * 2 * Math.PI;
    }

    const startAngle = currentAngle;
    const endAngle = currentAngle + (dataPoint.value / total) * 2 * Math.PI;

    const startOuterX = centerX + outerRadius * Math.cos(startAngle);
    const startOuterY = centerY + outerRadius * Math.sin(startAngle);
    const endOuterX = centerX + outerRadius * Math.cos(endAngle);
    const endOuterY = centerY + outerRadius * Math.sin(endAngle);

    const startInnerX = centerX + innerRadius * Math.cos(endAngle);
    const startInnerY = centerY + innerRadius * Math.sin(endAngle);
    const endInnerX = centerX + innerRadius * Math.cos(startAngle);
    const endInnerY = centerY + innerRadius * Math.sin(startAngle);

    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

    return `M ${startOuterX} ${startOuterY} A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endOuterX} ${endOuterY} L ${startInnerX} ${startInnerY} A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${endInnerX} ${endInnerY} Z`;
  }

  getGridLines(): Array<{ x1: number; y1: number; x2: number; y2: number }> {
    if (this.type === 'pie' || this.type === 'doughnut') {
      return [];
    }

    const lines: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    const gridLineCount = 5;

    for (let i = 0; i <= gridLineCount; i++) {
      const y = this.padding.top + (this.chartHeight / gridLineCount) * i;
      lines.push({
        x1: this.padding.left,
        y1: y,
        x2: this.padding.left + this.chartWidth,
        y2: y,
      });
    }

    return lines;
  }

  getLegendItems(): Array<{ label: string; color: string }> {
    if (this.type === 'pie' || this.type === 'doughnut') {
      return this.data.map((d, i) => ({
        label: d.label,
        color: this.getColor(i, d.color),
      }));
    }

    return this.datasets.map((ds, i) => ({
      label: ds.label,
      color: this.getColor(i, ds.color),
    }));
  }

  getPointX(index: number): number {
    const xStep = this.chartWidth / (this.labels.length - 1 || 1);
    return this.padding.left + index * xStep;
  }

  getPointY(value: number): number {
    return this.padding.top + this.scaleY(value);
  }

  showTooltipHandler(
    event: MouseEventLike,
    label: string,
    value: number,
    datasetLabel?: string
  ): void {
    if (!this.showTooltip) {
      return;
    }

    console.log('Showing tooltip:', { label, value, datasetLabel });

    const tooltipWidth = 180;
    const tooltipHeight = 100;
    const offset = 2;

    let x = event.clientX + offset;
    let y = event.clientY - tooltipHeight - offset;

    if (x + tooltipWidth > window.innerWidth) {
      x = event.clientX - tooltipWidth - offset;
    }

    if (y < 0) {
      y = event.clientY + offset;
    }

    x = Math.max(5, Math.min(x, window.innerWidth - tooltipWidth - 5));
    y = Math.max(5, Math.min(y, window.innerHeight - tooltipHeight - 5));

    this.tooltipState = {
      visible: true,
      x,
      y,
      label,
      value,
      datasetLabel,
    };

    console.log('Tooltip state updated:', this.tooltipState);
  }

  showPointTooltipHandler(
    event: MouseEventLike,
    label: string,
    value: number,
    datasetLabel?: string
  ): void {
    this.showTooltipHandler(event, label, value, datasetLabel);
  }

  showLineTooltipHandler(event: MouseEventLike, datasetLabel?: string): void {
    if (!this.showTooltip) {
      return;
    }

    const dataset = this.datasets.find(ds => ds.label === datasetLabel);
    if (!dataset || !dataset.data.length) {
      return;
    }

    this.currentHoverDataset = datasetLabel;

    const svg = (event.target as SVGElementLike).ownerSVGElement;
    if (!svg) {
      return;
    }

    const pt = svg.createSVGPoint();
    pt.x = event.clientX;
    pt.y = event.clientY;
    const transform = svg.getScreenCTM();
    const svgP = transform ? pt.matrixTransform(transform.inverse()) : pt;

    const xStep = this.chartWidth / (this.labels.length - 1 || 1);
    let closestIndex = 0;
    let minDistance = Infinity;

    dataset.data.forEach((value, index) => {
      const pointX = this.padding.left + index * xStep;
      const pointY = this.padding.top + this.scaleY(value);
      const distance = Math.sqrt(
        Math.pow(svgP.x - pointX, 2) + Math.pow(svgP.y - pointY, 2)
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    const closestValue = dataset.data[closestIndex];
    const closestLabel =
      this.labels[closestIndex] || `Point ${closestIndex + 1}`;

    this.updateTooltipPosition(event);

    if (
      this.tooltipState.label !== closestLabel ||
      this.tooltipState.value !== closestValue
    ) {
      this.tooltipState = {
        visible: true,
        x: this.tooltipState.x,
        y: this.tooltipState.y,
        label: closestLabel,
        value: closestValue,
        datasetLabel,
      };
    }
  }

  private updateTooltipPosition(event: MouseEventLike): void {
    const tooltipWidth = 180;
    const tooltipHeight = 100;
    const offset = 2;

    let x = event.clientX + offset;
    let y = event.clientY - tooltipHeight - offset;

    if (x + tooltipWidth > window.innerWidth) {
      x = event.clientX - tooltipWidth - offset;
    }

    if (y < 0) {
      y = event.clientY + offset;
    }

    x = Math.max(5, Math.min(x, window.innerWidth - tooltipWidth - 5));
    y = Math.max(5, Math.min(y, window.innerHeight - tooltipHeight - 5));

    this.tooltipState.x = x;
    this.tooltipState.y = y;
  }

  hideTooltipHandler(): void {
    this.currentHoverDataset = undefined;
    this.tooltipState = {
      ...this.tooltipState,
      visible: false,
    };
  }
}
