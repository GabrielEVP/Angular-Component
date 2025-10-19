import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeparatorComponent } from './separator';

describe('SeparatorComponent', () => {
  let component: SeparatorComponent;
  let fixture: ComponentFixture<SeparatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeparatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SeparatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have default orientation as horizontal', () => {
      expect(component.orientation).toBe('horizontal');
    });

    it('should have empty label by default', () => {
      expect(component.label).toBe('');
    });

    it('should have default thickness as thin', () => {
      expect(component.thickness).toBe('thin');
    });
  });

  describe('orientation behavior', () => {
    it('should accept horizontal orientation', () => {
      component.orientation = 'horizontal';
      expect(component.orientation).toBe('horizontal');
    });

    it('should accept vertical orientation', () => {
      component.orientation = 'vertical';
      expect(component.orientation).toBe('vertical');
    });

    it('should apply correct container classes for horizontal orientation', () => {
      component.orientation = 'horizontal';
      component.label = '';
      expect(component.containerClasses).toContain('w-full');
    });

    it('should apply correct container classes for horizontal orientation with label', () => {
      component.orientation = 'horizontal';
      component.label = 'Section';
      expect(component.containerClasses).toContain('flex');
      expect(component.containerClasses).toContain('items-center');
    });

    it('should apply correct container classes for vertical orientation', () => {
      component.orientation = 'vertical';
      expect(component.containerClasses).toContain('flex');
      expect(component.containerClasses).toContain('h-full');
    });
  });

  describe('thickness behavior', () => {
    it('should accept thin thickness', () => {
      component.thickness = 'thin';
      expect(component.thickness).toBe('thin');
    });

    it('should accept medium thickness', () => {
      component.thickness = 'medium';
      expect(component.thickness).toBe('medium');
    });

    it('should accept thick thickness', () => {
      component.thickness = 'thick';
      expect(component.thickness).toBe('thick');
    });

    it('should apply correct classes for horizontal thin separator', () => {
      component.orientation = 'horizontal';
      component.thickness = 'thin';
      expect(component.separatorClasses).toContain('h-px');
    });

    it('should apply correct classes for horizontal medium separator', () => {
      component.orientation = 'horizontal';
      component.thickness = 'medium';
      expect(component.separatorClasses).toContain('h-0.5');
    });

    it('should apply correct classes for horizontal thick separator', () => {
      component.orientation = 'horizontal';
      component.thickness = 'thick';
      expect(component.separatorClasses).toContain('h-1');
    });

    it('should apply correct classes for vertical thin separator', () => {
      component.orientation = 'vertical';
      component.thickness = 'thin';
      expect(component.separatorClasses).toContain('w-px');
    });

    it('should apply correct classes for vertical medium separator', () => {
      component.orientation = 'vertical';
      component.thickness = 'medium';
      expect(component.separatorClasses).toContain('w-0.5');
    });

    it('should apply correct classes for vertical thick separator', () => {
      component.orientation = 'vertical';
      component.thickness = 'thick';
      expect(component.separatorClasses).toContain('w-1');
    });
  });

  describe('separator styling', () => {
    it('should include design system border color', () => {
      expect(component.separatorClasses).toContain('bg-ds-border');
    });

    it('should maintain consistent base classes', () => {
      expect(component.separatorClasses).toContain('bg-ds-border');
    });
  });

  describe('label behavior', () => {
    it('should accept custom label text', () => {
      component.label = 'Section Title';
      expect(component.label).toBe('Section Title');
    });

    it('should handle empty label', () => {
      component.label = '';
      expect(component.label).toBe('');
    });

    it('should render label when provided', () => {
      component.label = 'OR';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('OR');
    });

    it('should not render label when empty', () => {
      component.label = '';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const labelElement = compiled.querySelector('span');
      expect(labelElement).toBeFalsy();
    });

    it('should apply correct label styling', () => {
      expect(component.labelClasses).toContain('text-ds-text-tertiary');
      expect(component.labelClasses).toContain('text-sm');
    });
  });

  describe('accessibility', () => {
    it('should have role separator', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const separator = compiled.querySelector('[role="separator"]');
      expect(separator).toBeTruthy();
    });

    it('should have aria-orientation for horizontal', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const separator = compiled.querySelector('[role="separator"]');
      expect(separator?.getAttribute('aria-orientation')).toBe('horizontal');
    });

    it('should have aria-orientation for vertical', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const separator = compiled.querySelector('[role="separator"]');
      expect(separator?.getAttribute('aria-orientation')).toBe('vertical');
    });
  });

  describe('dynamic updates', () => {
    it('should update orientation dynamically', () => {
      component.orientation = 'horizontal';
      expect(component.containerClasses).toContain('w-full');

      component.orientation = 'vertical';
      expect(component.containerClasses).toContain('h-full');
    });

    it('should update thickness dynamically', () => {
      component.orientation = 'horizontal';
      component.thickness = 'thin';
      expect(component.separatorClasses).toContain('h-px');

      component.thickness = 'thick';
      expect(component.separatorClasses).toContain('h-1');
    });

    it('should update label dynamically', () => {
      component.label = 'First';
      fixture.detectChanges();
      let compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('First');

      component.label = 'Second';
      fixture.detectChanges();
      compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('Second');
    });
  });

  describe('edge cases', () => {
    it('should handle very long label text', () => {
      component.label =
        'This is a very long separator label that should be handled properly';
      expect(component.label.length).toBeGreaterThan(20);
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('This is a very long');
    });

    it('should handle special characters in label', () => {
      component.label = 'Label & Text | Special';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('Label & Text | Special');
    });
  });
});
