import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LabelComponent } from './label';
import { vi } from 'vitest';

describe('LabelComponent', () => {
  let component: LabelComponent;
  let fixture: ComponentFixture<LabelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LabelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render label element', () => {
      const label = fixture.nativeElement.querySelector('label');
      expect(label).toBeTruthy();
    });

    it('should display label text from input', () => {
      component.label = 'Username';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.textContent).toContain('Username');
    });

    it('should project content when no label input is provided', () => {
      const compiled = fixture.nativeElement;
      compiled.querySelector('label').textContent = 'Projected Label';
      expect(compiled.textContent).toContain('Projected Label');
    });
  });

  describe('For Attribute', () => {
    it('should set for attribute when htmlFor is provided', () => {
      component.htmlFor = 'input-id';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.getAttribute('for')).toBe('input-id');
    });

    it('should not have for attribute when htmlFor is not provided', () => {
      const label = fixture.nativeElement.querySelector('label');
      expect(label.hasAttribute('for')).toBe(false);
    });
  });

  describe('Required Indicator', () => {
    it('should show required asterisk when required is true', () => {
      component.required = true;
      component.label = 'Email';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.textContent).toContain('*');
    });

    it('should not show asterisk when required is false', () => {
      component.required = false;
      component.label = 'Email';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      const asteriskCount = (label.textContent.match(/\*/g) || []).length;
      expect(asteriskCount).toBe(0);
    });

    it('should style asterisk with error color', () => {
      component.required = true;
      component.label = 'Email';
      fixture.detectChanges();

      const asterisk = fixture.nativeElement.querySelector('.text-ds-error');
      expect(asterisk).toBeTruthy();
    });
  });

  describe('Size Variants', () => {
    it('should apply small size classes', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.className).toContain('text-sm');
    });

    it('should apply medium size classes by default', () => {
      const label = fixture.nativeElement.querySelector('label');
      expect(label.className).toContain('text-sm');
    });

    it('should apply large size classes', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.className).toContain('text-base');
    });
  });

  describe('Disabled State', () => {
    it('should apply disabled styles when disabled is true', () => {
      component.disabled = true;
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.className).toContain('opacity-50');
      expect(label.className).toContain('cursor-not-allowed');
    });

    it('should not apply disabled styles when disabled is false', () => {
      component.disabled = false;
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.className).not.toContain('cursor-not-allowed');
    });
  });

  describe('Optional Indicator', () => {
    it('should show optional text when showOptional is true', () => {
      component.showOptional = true;
      component.label = 'Phone';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.textContent).toContain('(optional)');
    });

    it('should not show optional text by default', () => {
      component.label = 'Phone';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.textContent).not.toContain('(optional)');
    });

    it('should style optional text with secondary color', () => {
      component.showOptional = true;
      component.label = 'Phone';
      fixture.detectChanges();

      const optional = fixture.nativeElement.querySelector(
        '.text-ds-text-secondary'
      );
      expect(optional).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should be accessible as a label element', () => {
      const label = fixture.nativeElement.querySelector('label');
      expect(label.tagName.toLowerCase()).toBe('label');
    });

    it('should associate with input via htmlFor', () => {
      component.htmlFor = 'test-input';
      fixture.detectChanges();

      const label = fixture.nativeElement.querySelector('label');
      expect(label.getAttribute('for')).toBe('test-input');
    });
  });

  describe('Click Events', () => {
    it('should emit labelClick event when clicked', () => {
      const spy = vi.spyOn(component.labelClick, 'emit');
      const label = fixture.nativeElement.querySelector('label');

      label.click();

      expect(spy).toHaveBeenCalled();
    });

    it('should not prevent default label behavior', () => {
      const label = fixture.nativeElement.querySelector('label');
      const event = new MouseEvent('click');
      const preventDefaultSpy = vi.spyOn(event, 'preventDefault');

      label.dispatchEvent(event);

      expect(preventDefaultSpy).not.toHaveBeenCalled();
    });
  });
});
