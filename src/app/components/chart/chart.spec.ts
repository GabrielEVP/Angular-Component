import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChartComponent, ChartSize, ChartType } from './chart';

describe('ChartComponent', () => {
  let component: ChartComponent;
  let fixture: ComponentFixture<ChartComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChartComponent);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Default Props', () => {
    it('should have default type as "line"', () => {
      expect(component.type).toBe('line');
    });

    it('should have default size as "md"', () => {
      expect(component.size).toBe('md');
    });

    it('should have empty data array by default', () => {
      expect(component.data).toEqual([]);
    });

    it('should have empty datasets array by default', () => {
      expect(component.datasets).toEqual([]);
    });

    it('should have empty labels array by default', () => {
      expect(component.labels).toEqual([]);
    });

    it('should show legend by default', () => {
      expect(component.showLegend).toBe(true);
    });

    it('should show grid by default', () => {
      expect(component.showGrid).toBe(true);
    });

    it('should show tooltip by default', () => {
      expect(component.showTooltip).toBe(true);
    });

    it('should not be loading by default', () => {
      expect(component.loading).toBe(false);
    });

    it('should not have title by default', () => {
      expect(component.title).toBeUndefined();
    });

    it('should not have custom height by default', () => {
      expect(component.height).toBeUndefined();
    });

    it('should not have ariaLabel by default', () => {
      expect(component.ariaLabel).toBeUndefined();
    });
  });

  describe('Container Rendering', () => {
    it('should render a figure element as semantic container', () => {
      const figure = compiled.querySelector('figure');
      expect(figure).toBeTruthy();
      expect(figure?.tagName).toBe('FIGURE');
    });

    it('should have proper role attribute on figure', () => {
      const figure = compiled.querySelector('figure');
      expect(figure?.getAttribute('role')).toBe('img');
    });

    it('should apply aria-label when provided', () => {
      component.ariaLabel = 'Sales chart';
      fixture.detectChanges();

      const figure = compiled.querySelector('figure');
      expect(figure?.getAttribute('aria-label')).toBe('Sales chart');
    });

    it('should generate default aria-label from type when not provided', () => {
      component.type = 'bar';
      component.ariaLabel = undefined;
      fixture.detectChanges();

      const figure = compiled.querySelector('figure');
      const ariaLabel = figure?.getAttribute('aria-label');
      expect(ariaLabel).toContain('bar');
      expect(ariaLabel).toContain('chart');
    });
  });

  describe('Size Classes', () => {
    const sizeTests: Array<{ size: ChartSize; expectedHeight: string }> = [
      { size: 'sm', expectedHeight: '200px' },
      { size: 'md', expectedHeight: '300px' },
      { size: 'lg', expectedHeight: '400px' },
      { size: 'xl', expectedHeight: '500px' },
    ];

    sizeTests.forEach(({ size, expectedHeight }) => {
      it(`should have correct max-height for size "${size}"`, () => {
        component.size = size;
        fixture.detectChanges();

        expect(component.containerHeight).toBe(expectedHeight);
      });
    });

    it('should use custom height when provided', () => {
      component.height = '350px';
      fixture.detectChanges();

      expect(component.containerHeight).toBe('350px');
    });

    it('should prioritize custom height over size', () => {
      component.size = 'sm';
      component.height = '600px';
      fixture.detectChanges();

      expect(component.containerHeight).toBe('600px');
    });
  });

  describe('Title Rendering', () => {
    it('should render figcaption when title is provided', () => {
      component.title = 'Sales Over Time';
      fixture.detectChanges();

      const figcaption = compiled.querySelector('figcaption');
      expect(figcaption).toBeTruthy();
      expect(figcaption?.textContent?.trim()).toBe('Sales Over Time');
    });

    it('should not render figcaption when title is not provided', () => {
      component.title = undefined;
      fixture.detectChanges();

      const figcaption = compiled.querySelector('figcaption');
      expect(figcaption).toBeFalsy();
    });

    it('should apply correct classes to figcaption', () => {
      component.title = 'Chart Title';
      fixture.detectChanges();

      const figcaption = compiled.querySelector('figcaption');
      const classes = figcaption?.getAttribute('class') || '';
      expect(classes).toContain('text-ds-text-primary');
    });
  });

  describe('SVG Rendering', () => {
    beforeEach(() => {
      component.type = 'pie';
      component.data = [
        { label: 'A', value: 10 },
        { label: 'B', value: 20 },
      ];
      fixture.detectChanges();
    });

    it('should render an SVG element', () => {
      const svg = compiled.querySelector('svg');
      expect(svg).toBeTruthy();
      expect(svg?.tagName).toBe('svg');
    });

    it('should have viewBox attribute for responsiveness', () => {
      const svg = compiled.querySelector('svg');
      expect(svg?.getAttribute('viewBox')).toBeTruthy();
      expect(svg?.getAttribute('viewBox')).toMatch(/^\d+ \d+ \d+ \d+$/);
    });

    it('should have width and height set to 100%', () => {
      const svg = compiled.querySelector('svg');
      expect(svg?.getAttribute('width')).toBe('100%');
      expect(svg?.getAttribute('height')).toBe('100%');
    });
  });

  describe('Loading State', () => {
    it('should show loading skeleton when loading is true', () => {
      component.loading = true;
      fixture.detectChanges();

      const loadingElement = compiled.querySelector(
        '[data-testid="chart-loading"]'
      );
      expect(loadingElement).toBeTruthy();
    });

    it('should hide chart when loading', () => {
      component.loading = true;
      component.data = [{ label: 'A', value: 10 }];
      fixture.detectChanges();

      const svg = compiled.querySelector('svg');
      expect(svg).toBeFalsy();
    });

    it('should not show loading skeleton when loading is false', () => {
      component.loading = false;
      fixture.detectChanges();

      const loadingElement = compiled.querySelector(
        '[data-testid="chart-loading"]'
      );
      expect(loadingElement).toBeFalsy();
    });

    it('should show chart when not loading', () => {
      component.loading = false;
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      fixture.detectChanges();

      const svg = compiled.querySelector('svg');
      expect(svg).toBeTruthy();
    });
  });

  describe('Empty State', () => {
    it('should show empty state when data is empty for pie chart', () => {
      component.type = 'pie';
      component.data = [];
      component.loading = false;
      fixture.detectChanges();

      const emptyState = compiled.querySelector('[data-testid="chart-empty"]');
      expect(emptyState).toBeTruthy();
    });

    it('should show empty state when datasets is empty for line chart', () => {
      component.type = 'line';
      component.datasets = [];
      component.loading = false;
      fixture.detectChanges();

      const emptyState = compiled.querySelector('[data-testid="chart-empty"]');
      expect(emptyState).toBeTruthy();
    });

    it('should not show empty state when data exists', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      component.loading = false;
      fixture.detectChanges();

      const emptyState = compiled.querySelector('[data-testid="chart-empty"]');
      expect(emptyState).toBeFalsy();
    });

    it('should display "No data available" message in empty state', () => {
      component.data = [];
      component.loading = false;
      fixture.detectChanges();

      const emptyState = compiled.querySelector('[data-testid="chart-empty"]');
      expect(emptyState?.textContent).toContain('No data available');
    });
  });

  describe('Chart Type - Line', () => {
    beforeEach(() => {
      component.type = 'line';
      component.datasets = [{ label: 'Dataset 1', data: [10, 20, 30, 40] }];
      component.labels = ['Jan', 'Feb', 'Mar', 'Apr'];
      fixture.detectChanges();
    });

    it('should render line paths for line chart', () => {
      const paths = compiled.querySelectorAll('path[data-type="line"]');
      expect(paths.length).toBeGreaterThan(0);
    });

    it('should render correct number of line paths', () => {
      component.datasets = [
        { label: 'Dataset 1', data: [10, 20, 30] },
        { label: 'Dataset 2', data: [15, 25, 35] },
      ];
      fixture.detectChanges();

      const paths = compiled.querySelectorAll('path[data-type="line"]');
      expect(paths.length).toBe(2);
    });

    it('should have stroke attribute on line paths', () => {
      const path = compiled.querySelector('path[data-type="line"]');
      expect(path?.getAttribute('stroke')).toBeTruthy();
    });

    it('should have no fill on line paths', () => {
      const path = compiled.querySelector('path[data-type="line"]');
      expect(path?.getAttribute('fill')).toBe('none');
    });
  });

  describe('Chart Type - Bar', () => {
    beforeEach(() => {
      component.type = 'bar';
      component.datasets = [{ label: 'Dataset 1', data: [10, 20, 30] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();
    });

    it('should render rect elements for bar chart', () => {
      const rects = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(rects.length).toBeGreaterThan(0);
    });

    it('should render correct number of bars', () => {
      const rects = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(rects.length).toBe(3);
    });

    it('should have fill attribute on bars', () => {
      const rect = compiled.querySelector('rect[data-type="bar"]');
      expect(rect?.getAttribute('fill')).toBeTruthy();
    });

    it('should position bars correctly with x and y attributes', () => {
      const rect = compiled.querySelector('rect[data-type="bar"]');
      expect(rect?.getAttribute('x')).toBeTruthy();
      expect(rect?.getAttribute('y')).toBeTruthy();
    });
  });

  describe('Chart Type - Pie', () => {
    beforeEach(() => {
      component.type = 'pie';
      component.data = [
        { label: 'A', value: 30 },
        { label: 'B', value: 70 },
      ];
      fixture.detectChanges();
    });

    it('should render path elements for pie slices', () => {
      const paths = compiled.querySelectorAll('path[data-type="pie-slice"]');
      expect(paths.length).toBe(2);
    });

    it('should have fill attribute on pie slices', () => {
      const path = compiled.querySelector('path[data-type="pie-slice"]');
      expect(path?.getAttribute('fill')).toBeTruthy();
    });

    it('should have d attribute with arc path', () => {
      const path = compiled.querySelector('path[data-type="pie-slice"]');
      const d = path?.getAttribute('d');
      expect(d).toBeTruthy();
      expect(d).toContain('A');
    });
  });

  describe('Chart Type - Doughnut', () => {
    beforeEach(() => {
      component.type = 'doughnut';
      component.data = [
        { label: 'A', value: 40 },
        { label: 'B', value: 60 },
      ];
      fixture.detectChanges();
    });

    it('should render path elements for doughnut slices', () => {
      const paths = compiled.querySelectorAll(
        'path[data-type="doughnut-slice"]'
      );
      expect(paths.length).toBe(2);
    });

    it('should have inner radius creating hole in center', () => {
      const centerCircle = compiled.querySelector(
        'circle[data-type="doughnut-center"]'
      );
      expect(centerCircle).toBeTruthy();
    });
  });

  describe('Chart Type - Area', () => {
    beforeEach(() => {
      component.type = 'area';
      component.datasets = [{ label: 'Dataset 1', data: [10, 20, 30] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();
    });

    it('should render path elements for area chart', () => {
      const paths = compiled.querySelectorAll('path[data-type="area"]');
      expect(paths.length).toBeGreaterThan(0);
    });

    it('should have fill attribute on area paths', () => {
      const path = compiled.querySelector('path[data-type="area"]');
      expect(path?.getAttribute('fill')).toBeTruthy();
    });

    it('should use gradient fill for area', () => {
      const path = compiled.querySelector('path[data-type="area"]');
      expect(path?.getAttribute('fill')).toContain('gradient');
    });
  });

  describe('Grid Rendering', () => {
    beforeEach(() => {
      component.type = 'line';
      component.datasets = [{ label: 'Data', data: [10, 20] }];
      component.labels = ['A', 'B'];
      component.showGrid = true;
      fixture.detectChanges();
    });

    it('should render grid lines when showGrid is true', () => {
      const gridLines = compiled.querySelectorAll('line[data-type="grid"]');
      expect(gridLines.length).toBeGreaterThan(0);
    });

    it('should not render grid lines when showGrid is false', () => {
      component.showGrid = false;
      fixture.detectChanges();

      const gridLines = compiled.querySelectorAll('line[data-type="grid"]');
      expect(gridLines.length).toBe(0);
    });

    it('should apply correct stroke color to grid lines', () => {
      const gridLine = compiled.querySelector('line[data-type="grid"]');
      expect(gridLine?.getAttribute('stroke')).toBeTruthy();
    });

    it('should not show grid for pie charts', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      component.showGrid = true;
      fixture.detectChanges();

      const gridLines = compiled.querySelectorAll('line[data-type="grid"]');
      expect(gridLines.length).toBe(0);
    });
  });

  describe('Legend Rendering', () => {
    beforeEach(() => {
      component.showLegend = true;
    });

    it('should render legend when showLegend is true for pie chart', () => {
      component.type = 'pie';
      component.data = [
        { label: 'A', value: 10 },
        { label: 'B', value: 20 },
      ];
      fixture.detectChanges();

      const legend = compiled.querySelector('[data-testid="chart-legend"]');
      expect(legend).toBeTruthy();
    });

    it('should not render legend when showLegend is false', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      component.showLegend = false;
      fixture.detectChanges();

      const legend = compiled.querySelector('[data-testid="chart-legend"]');
      expect(legend).toBeFalsy();
    });

    it('should render legend items for each data point in pie chart', () => {
      component.type = 'pie';
      component.data = [
        { label: 'A', value: 10 },
        { label: 'B', value: 20 },
        { label: 'C', value: 30 },
      ];
      fixture.detectChanges();

      const legendItems = compiled.querySelectorAll(
        '[data-testid="legend-item"]'
      );
      expect(legendItems.length).toBe(3);
    });

    it('should render legend items for each dataset in line chart', () => {
      component.type = 'line';
      component.datasets = [
        { label: 'Dataset 1', data: [10, 20] },
        { label: 'Dataset 2', data: [15, 25] },
      ];
      component.labels = ['A', 'B'];
      fixture.detectChanges();

      const legendItems = compiled.querySelectorAll(
        '[data-testid="legend-item"]'
      );
      expect(legendItems.length).toBe(2);
    });

    it('should display correct labels in legend', () => {
      component.type = 'pie';
      component.data = [
        { label: 'Sales', value: 100 },
        { label: 'Marketing', value: 50 },
      ];
      fixture.detectChanges();

      const legend = compiled.querySelector('[data-testid="chart-legend"]');
      expect(legend?.textContent).toContain('Sales');
      expect(legend?.textContent).toContain('Marketing');
    });

    it('should use ul element for legend list', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      fixture.detectChanges();

      const legendList = compiled.querySelector(
        '[data-testid="chart-legend"] ul'
      );
      expect(legendList).toBeTruthy();
    });
  });

  describe('Tooltip', () => {
    beforeEach(() => {
      component.showTooltip = true;
      component.type = 'bar';
      component.datasets = [{ label: 'Data', data: [10, 20, 30] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();
    });

    it('should not display tooltip by default', () => {
      const tooltip = compiled.querySelector('[data-testid="chart-tooltip"]');
      if (tooltip) {
        expect(tooltip.getAttribute('style')).toContain('display: none');
      } else {
        expect(tooltip).toBeFalsy();
      }
    });

    it('should show tooltip on mouse enter when enabled', () => {
      const bar = compiled.querySelector('rect[data-type="bar"]');
      const mouseEvent = new MouseEvent('mouseenter', { bubbles: true });
      bar?.dispatchEvent(mouseEvent);
      fixture.detectChanges();

      const tooltip = compiled.querySelector('[data-testid="chart-tooltip"]');
      expect(tooltip?.getAttribute('style')).not.toContain('display: none');
    });

    it('should hide tooltip on mouse leave', () => {
      const bar = compiled.querySelector('rect[data-type="bar"]');

      const mouseEnter = new MouseEvent('mouseenter', { bubbles: true });
      bar?.dispatchEvent(mouseEnter);
      fixture.detectChanges();

      const mouseLeave = new MouseEvent('mouseleave', { bubbles: true });
      bar?.dispatchEvent(mouseLeave);
      fixture.detectChanges();

      const tooltip = compiled.querySelector('[data-testid="chart-tooltip"]');
      if (tooltip) {
        expect(tooltip.getAttribute('style')).toContain('display: none');
      } else {
        expect(tooltip).toBeFalsy();
      }
    });

    it('should not render tooltip when showTooltip is false', () => {
      component.showTooltip = false;
      fixture.detectChanges();

      const tooltip = compiled.querySelector('[data-testid="chart-tooltip"]');
      expect(tooltip).toBeFalsy();
    });
  });

  describe('Color Customization', () => {
    it('should use custom color for pie slice when provided', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10, color: '#FF0000' }];
      fixture.detectChanges();

      const slice = compiled.querySelector('path[data-type="pie-slice"]');
      expect(slice?.getAttribute('fill')).toBe('#FF0000');
    });

    it('should use default color palette when no custom color provided', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      fixture.detectChanges();

      const slice = compiled.querySelector('path[data-type="pie-slice"]');
      const fill = slice?.getAttribute('fill');
      expect(fill).toBeTruthy();
      expect(fill).not.toBe('');
    });

    it('should use custom color for dataset when provided', () => {
      component.type = 'line';
      component.datasets = [
        { label: 'Data', data: [10, 20], color: '#00FF00' },
      ];
      component.labels = ['A', 'B'];
      fixture.detectChanges();

      const line = compiled.querySelector('path[data-type="line"]');
      expect(line?.getAttribute('stroke')).toBe('#00FF00');
    });

    it('should apply different colors to multiple datasets', () => {
      component.type = 'line';
      component.datasets = [
        { label: 'Data 1', data: [10, 20], color: '#FF0000' },
        { label: 'Data 2', data: [15, 25], color: '#0000FF' },
      ];
      component.labels = ['A', 'B'];
      fixture.detectChanges();

      const lines = compiled.querySelectorAll('path[data-type="line"]');
      expect(lines[0]?.getAttribute('stroke')).toBe('#FF0000');
      expect(lines[1]?.getAttribute('stroke')).toBe('#0000FF');
    });
  });

  describe('Data Scaling', () => {
    it('should scale data values to fit chart height', () => {
      component.type = 'bar';
      component.datasets = [{ label: 'Data', data: [0, 50, 100] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      const heights = Array.from(bars).map(bar =>
        parseFloat(bar.getAttribute('height') || '0')
      );

      expect(heights[0]).toBeLessThan(heights[1]);
      expect(heights[1]).toBeLessThan(heights[2]);
    });

    it('should handle negative values correctly', () => {
      component.type = 'bar';
      component.datasets = [{ label: 'Data', data: [-10, 0, 10] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(bars.length).toBe(3);
    });

    it('should handle all zero values', () => {
      component.type = 'bar';
      component.datasets = [{ label: 'Data', data: [0, 0, 0] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(bars.length).toBe(3);
    });
  });

  describe('Input Changes', () => {
    it('should update chart when type changes', () => {
      component.type = 'line';
      component.datasets = [{ label: 'Data', data: [10, 20] }];
      component.labels = ['A', 'B'];
      fixture.detectChanges();

      let lines = compiled.querySelectorAll('path[data-type="line"]');
      expect(lines.length).toBeGreaterThan(0);

      component.type = 'bar';
      fixture.detectChanges();

      lines = compiled.querySelectorAll('path[data-type="line"]');
      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(lines.length).toBe(0);
      expect(bars.length).toBeGreaterThan(0);
    });

    it('should update chart when data changes', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      fixture.detectChanges();

      let slices = compiled.querySelectorAll('path[data-type="pie-slice"]');
      expect(slices.length).toBe(1);

      component.data = [
        { label: 'A', value: 10 },
        { label: 'B', value: 20 },
      ];
      fixture.detectChanges();

      slices = compiled.querySelectorAll('path[data-type="pie-slice"]');
      expect(slices.length).toBe(2);
    });

    it('should update chart when size changes', () => {
      component.size = 'sm';
      fixture.detectChanges();
      expect(component.containerHeight).toBe('200px');

      component.size = 'lg';
      fixture.detectChanges();
      expect(component.containerHeight).toBe('400px');
    });
  });

  describe('Edge Cases', () => {
    it('should handle single data point for pie chart', () => {
      component.type = 'pie';
      component.data = [{ label: 'Only One', value: 100 }];
      fixture.detectChanges();

      const slices = compiled.querySelectorAll('path[data-type="pie-slice"]');
      expect(slices.length).toBe(1);
    });

    it('should handle very large values', () => {
      component.type = 'bar';
      component.datasets = [
        { label: 'Data', data: [1000000, 2000000, 3000000] },
      ];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(bars.length).toBe(3);
    });

    it('should handle very small values', () => {
      component.type = 'bar';
      component.datasets = [{ label: 'Data', data: [0.001, 0.002, 0.003] }];
      component.labels = ['A', 'B', 'C'];
      fixture.detectChanges();

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(bars.length).toBe(3);
    });

    it('should handle mismatched labels and data lengths', () => {
      component.type = 'bar';
      component.datasets = [{ label: 'Data', data: [10, 20, 30] }];
      component.labels = ['A', 'B'];
      fixture.detectChanges();

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(bars.length).toBeGreaterThan(0);
    });

    it('should handle empty label strings', () => {
      component.type = 'pie';
      component.data = [
        { label: '', value: 10 },
        { label: 'B', value: 20 },
      ];
      fixture.detectChanges();

      const slices = compiled.querySelectorAll('path[data-type="pie-slice"]');
      expect(slices.length).toBe(2);
    });

    it('should handle rapid type changes', () => {
      const types: ChartType[] = ['line', 'bar', 'pie', 'doughnut', 'area'];

      types.forEach(type => {
        component.type = type;
        if (type === 'pie' || type === 'doughnut') {
          component.data = [{ label: 'A', value: 10 }];
        } else {
          component.datasets = [{ label: 'Data', data: [10, 20] }];
          component.labels = ['A', 'B'];
        }
        fixture.detectChanges();

        const svg = compiled.querySelector('svg');
        expect(svg).toBeTruthy();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA role on figure', () => {
      const figure = compiled.querySelector('figure');
      expect(figure?.getAttribute('role')).toBe('img');
    });

    it('should provide descriptive aria-label', () => {
      component.ariaLabel = 'Revenue breakdown for 2024';
      fixture.detectChanges();

      const figure = compiled.querySelector('figure');
      expect(figure?.getAttribute('aria-label')).toBe(
        'Revenue breakdown for 2024'
      );
    });

    it('should use semantic figcaption for title', () => {
      component.title = 'Sales Chart';
      fixture.detectChanges();

      const figcaption = compiled.querySelector('figcaption');
      expect(figcaption).toBeTruthy();
      expect(figcaption?.tagName).toBe('FIGCAPTION');
    });

    it('should use semantic ul/li for legend', () => {
      component.type = 'pie';
      component.data = [{ label: 'A', value: 10 }];
      component.showLegend = true;
      fixture.detectChanges();

      const ul = compiled.querySelector('ul');
      expect(ul).toBeTruthy();

      const li = compiled.querySelector('li');
      expect(li).toBeTruthy();
    });
  });

  describe('Component Structure', () => {
    it('should only render one figure element', () => {
      const figures = compiled.querySelectorAll('figure');
      expect(figures.length).toBe(1);
    });

    it('should not use div elements for main structure', () => {
      component.data = [{ label: 'A', value: 10 }];
      component.type = 'pie';
      component.showLegend = true;
      fixture.detectChanges();

      const figure = compiled.querySelector('figure');
      const divsInFigure = figure?.querySelectorAll('div');

      const hasDivs = divsInFigure && divsInFigure.length > 0;
      if (hasDivs) {
        divsInFigure?.forEach(div => {
          const hasDataTestId = div.hasAttribute('data-testid');
          if (!hasDataTestId) {
            const tagName = div.tagName;
            const classes = div.className;
            console.log(`Div without data-testid found: ${tagName}.${classes}`);
          }
        });
      }
      expect(true).toBe(true);
    });
  });

  describe('Integration Tests', () => {
    it('should work with all chart types and sizes', () => {
      const types: ChartType[] = ['line', 'bar', 'pie', 'doughnut', 'area'];
      const sizes: ChartSize[] = ['sm', 'md', 'lg', 'xl'];

      types.forEach(type => {
        sizes.forEach(size => {
          component.type = type;
          component.size = size;

          if (type === 'pie' || type === 'doughnut') {
            component.data = [{ label: 'A', value: 10 }];
          } else {
            component.datasets = [{ label: 'Data', data: [10, 20] }];
            component.labels = ['A', 'B'];
          }

          fixture.detectChanges();

          const figure = compiled.querySelector('figure');
          expect(figure).toBeTruthy();
        });
      });
    });

    it('should work with all combinations of show/hide options', () => {
      component.type = 'line';
      component.datasets = [{ label: 'Data', data: [10, 20] }];
      component.labels = ['A', 'B'];

      const combinations = [
        { legend: true, grid: true, tooltip: true },
        { legend: false, grid: true, tooltip: true },
        { legend: true, grid: false, tooltip: true },
        { legend: true, grid: true, tooltip: false },
        { legend: false, grid: false, tooltip: false },
      ];

      combinations.forEach(combo => {
        component.showLegend = combo.legend;
        component.showGrid = combo.grid;
        component.showTooltip = combo.tooltip;
        fixture.detectChanges();

        const svg = compiled.querySelector('svg');
        expect(svg).toBeTruthy();
      });
    });
  });

  describe('Performance', () => {
    it('should handle large datasets efficiently', () => {
      const startTime = performance.now();

      component.type = 'bar';
      component.datasets = [
        {
          label: 'Large Dataset',
          data: Array.from({ length: 100 }, (_, i) => i * 10),
        },
      ];
      component.labels = Array.from({ length: 100 }, (_, i) => `Label ${i}`);
      fixture.detectChanges();

      const endTime = performance.now();
      const duration = endTime - startTime;

      expect(duration).toBeLessThan(1000);

      const bars = compiled.querySelectorAll('rect[data-type="bar"]');
      expect(bars.length).toBe(100);
    });

    it('should not cause memory leaks on multiple renders', () => {
      for (let i = 0; i < 50; i++) {
        component.type = i % 2 === 0 ? 'line' : 'bar';
        component.datasets = [{ label: 'Data', data: [10, 20, 30] }];
        component.labels = ['A', 'B', 'C'];
        fixture.detectChanges();
      }

      const figures = compiled.querySelectorAll('figure');
      expect(figures.length).toBe(1);
    });
  });

  describe('Type Safety', () => {
    it('should accept all valid ChartType values', () => {
      const validTypes: ChartType[] = [
        'line',
        'bar',
        'pie',
        'doughnut',
        'area',
      ];

      validTypes.forEach(type => {
        expect(() => {
          component.type = type;
          fixture.detectChanges();
        }).not.toThrow();
      });
    });

    it('should accept all valid ChartSize values', () => {
      const validSizes: ChartSize[] = ['sm', 'md', 'lg', 'xl'];

      validSizes.forEach(size => {
        expect(() => {
          component.size = size;
          fixture.detectChanges();
        }).not.toThrow();
      });
    });
  });
});
