import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ToggleComponent } from './toggle';

describe('ToggleComponent', () => {
  let component: ToggleComponent;
  let fixture: ComponentFixture<ToggleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(ToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render button element', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button).toBeTruthy();
    });

    it('should have role switch', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('role')).toBe('switch');
    });

    it('should render label when provided', () => {
      component.label = 'Enable feature';
      fixture.detectChanges();

      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('Enable feature');
    });
  });

  describe('Pressed State', () => {
    it('should not be pressed by default', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-pressed')).toBe('false');
    });

    it('should reflect pressed state', () => {
      component.pressed = true;
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-pressed')).toBe('true');
    });

    it('should toggle pressed state on click', () => {
      const button = fixture.nativeElement.querySelector('button');
      button.click();
      fixture.detectChanges();

      expect(component.pressed).toBe(true);

      button.click();
      fixture.detectChanges();

      expect(component.pressed).toBe(false);
    });

    it('should emit pressedChange event', () => {
      const spy = jest.spyOn(component.pressedChange, 'emit');
      const button = fixture.nativeElement.querySelector('button');

      button.click();
      fixture.detectChanges();

      expect(spy).toHaveBeenCalledWith(true);
    });
  });

  describe('Disabled State', () => {
    it('should not be disabled by default', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.disabled).toBe(false);
    });

    it('should apply disabled attribute', () => {
      component.disabled = true;
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.disabled).toBe(true);
    });

    it('should not toggle when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      button.click();
      fixture.detectChanges();

      expect(component.pressed).toBe(false);
    });

    it('should apply disabled styles', () => {
      component.disabled = true;
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('opacity-50');
      expect(button.className).toContain('cursor-not-allowed');
    });
  });

  describe('Size Variants', () => {
    it('should apply small size classes', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('text-xs');
    });

    it('should apply medium size classes by default', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('text-sm');
    });

    it('should apply large size classes', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('text-base');
    });
  });

  describe('Variant Styles', () => {
    it('should apply default variant styles when not pressed', () => {
      component.variant = 'default';
      component.pressed = false;
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('bg-ds-bg-secondary');
    });

    it('should apply pressed styles for default variant', () => {
      component.variant = 'default';
      component.pressed = true;
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('bg-ds-primary');
    });

    it('should apply outline variant styles', () => {
      component.variant = 'outline';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('border-2');
    });
  });

  describe('With Icon', () => {
    it('should render icon when provided', () => {
      component.icon = 'test-icon';
      fixture.detectChanges();

      const compiled = fixture.nativeElement;
      expect(compiled.textContent).toContain('test-icon');
    });
  });

  describe('Accessibility', () => {
    it('should apply aria-label', () => {
      component.ariaLabel = 'Toggle feature';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-label')).toBe('Toggle feature');
    });

    it('should use label as aria-label fallback', () => {
      component.label = 'Enable notifications';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-label')).toBe('Enable notifications');
    });

    it('should prioritize ariaLabel over label', () => {
      component.label = 'Visual Label';
      component.ariaLabel = 'Screen Reader Label';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-label')).toBe('Screen Reader Label');
    });

    it('should apply aria-describedby', () => {
      component.ariaDescribedBy = 'help-text';
      fixture.detectChanges();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-describedby')).toBe('help-text');
    });
  });

  describe('Events', () => {
    it('should emit toggle event on click', () => {
      const spy = jest.spyOn(component.toggleEvent, 'emit');
      const button = fixture.nativeElement.querySelector('button');

      button.click();
      expect(spy).toHaveBeenCalled();
    });

    it('should not emit events when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const spy = jest.spyOn(component.toggleEvent, 'emit');
      const button = fixture.nativeElement.querySelector('button');

      button.click();
      expect(spy).not.toHaveBeenCalled();
    });
  });

  describe('Styling', () => {
    it('should apply base styles', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('inline-flex');
      expect(button.className).toContain('items-center');
      expect(button.className).toContain('rounded-md');
    });

    it('should apply transition classes', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('transition-all');
      expect(button.className).toContain('duration-200');
    });

    it('should apply focus styles', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.className).toContain('focus-visible:outline-none');
      expect(button.className).toContain('focus-visible:ring-2');
    });
  });
});
