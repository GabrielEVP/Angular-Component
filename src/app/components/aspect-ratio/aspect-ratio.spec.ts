import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AspectRatioComponent } from './aspect-ratio';

describe('AspectRatioComponent', () => {
  let component: AspectRatioComponent;
  let fixture: ComponentFixture<AspectRatioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AspectRatioComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AspectRatioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render container div', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container).toBeTruthy();
    });

    it('should project content', () => {
      const compiled = fixture.nativeElement;
      compiled.querySelector('div').innerHTML = '<img src="test.jpg" />';
      const img = compiled.querySelector('img');
      expect(img).toBeTruthy();
    });
  });

  describe('Aspect Ratio Calculation', () => {
    it('should calculate correct padding for 16:9 ratio', () => {
      component.ratio = 16 / 9;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(56.25);
    });

    it('should calculate correct padding for 4:3 ratio', () => {
      component.ratio = 4 / 3;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(75);
    });

    it('should calculate correct padding for 1:1 ratio', () => {
      component.ratio = 1;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBe(100);
    });

    it('should calculate correct padding for 21:9 ratio', () => {
      component.ratio = 21 / 9;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(42.857, 2);
    });

    it('should calculate correct padding for 3:4 portrait ratio', () => {
      component.ratio = 3 / 4;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(133.333, 2);
    });
  });

  describe('Predefined Ratios', () => {
    it('should handle video preset (16/9)', () => {
      component.preset = 'video';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(56.25);
    });

    it('should handle square preset (1/1)', () => {
      component.preset = 'square';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBe(100);
    });

    it('should handle portrait preset (3/4)', () => {
      component.preset = 'portrait';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(133.333, 2);
    });

    it('should handle ultrawide preset (21/9)', () => {
      component.preset = 'ultrawide';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBeCloseTo(42.857, 2);
    });

    it('should handle classic preset (4/3)', () => {
      component.preset = 'classic';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBe(75);
    });

    it('should prioritize ratio over preset', () => {
      component.preset = 'video';
      component.ratio = 1;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBe(100);
    });
  });

  describe('Container Styles', () => {
    it('should apply relative positioning to outer container', () => {
      const outerDiv = fixture.nativeElement.querySelector('div');
      expect(outerDiv.className).toContain('relative');
    });

    it('should apply width full class', () => {
      const outerDiv = fixture.nativeElement.querySelector('div');
      expect(outerDiv.className).toContain('w-full');
    });

    it('should render inner div with absolute positioning', () => {
      fixture.detectChanges();
      const outerDiv = fixture.nativeElement.querySelector('div');
      const innerDiv = outerDiv.children[1];
      expect(innerDiv.className).toContain('absolute');
      expect(innerDiv.className).toContain('inset-0');
    });
  });

  describe('Dynamic Padding', () => {
    it('should apply correct padding-bottom style', () => {
      component.ratio = 16 / 9;
      component.ngOnChanges();
      fixture.detectChanges();

      const outerDiv = fixture.nativeElement.querySelector('div');
      const paddingDiv = outerDiv.children[0];
      const style = paddingDiv.getAttribute('style');
      expect(style).toContain('padding-bottom');
      expect(style).toContain('56.25%');
    });

    it('should update padding when ratio changes', () => {
      component.ratio = 16 / 9;
      component.ngOnChanges();
      fixture.detectChanges();
      const outerDiv = fixture.nativeElement.querySelector('div');
      let paddingDiv = outerDiv.children[0];
      let style = paddingDiv.getAttribute('style');
      expect(style).toContain('56.25%');

      component.ratio = 1;
      component.ngOnChanges();
      fixture.detectChanges();
      paddingDiv = outerDiv.children[0];
      style = paddingDiv.getAttribute('style');
      expect(style).toContain('100%');
    });
  });

  describe('Edge Cases', () => {
    it('should handle very small ratio', () => {
      component.ratio = 0.1;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBe(1000);
    });

    it('should handle very large ratio', () => {
      component.ratio = 10;
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.paddingPercentage).toBe(10);
    });

    it('should default to square when no ratio or preset provided', () => {
      expect(component.paddingPercentage).toBe(100);
    });
  });

  describe('Content Overflow', () => {
    it('should apply overflow hidden to content container', () => {
      const contentDiv = fixture.nativeElement.querySelector(
        'div > div:last-child'
      );
      expect(contentDiv.className).toContain('overflow-hidden');
    });

    it('should apply full width and height to content container', () => {
      const outerDiv = fixture.nativeElement.querySelector('div');
      const contentDiv = outerDiv.children[1];
      expect(contentDiv.className).toContain('w-full');
      expect(contentDiv.className).toContain('h-full');
    });
  });
});
