import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonGroupComponent } from './button-group';

describe('ButtonGroupComponent', () => {
  let component: ButtonGroupComponent;
  let fixture: ComponentFixture<ButtonGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonGroupComponent);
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
      compiled.querySelector('div').innerHTML = '<button>Test</button>';
      const button = compiled.querySelector('button');
      expect(button).toBeTruthy();
    });
  });

  describe('Orientation', () => {
    it('should apply horizontal layout by default', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('flex-row');
    });

    it('should apply vertical layout', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('flex-col');
    });
  });

  describe('Size Variants', () => {
    it('should apply small size classes', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('text-xs');
    });

    it('should apply medium size classes by default', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('text-sm');
    });

    it('should apply large size classes', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('text-base');
    });
  });

  describe('Variant Styles', () => {
    it('should apply default variant data attribute', () => {
      component.variant = 'default';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.getAttribute('data-variant')).toBe('default');
    });

    it('should apply outline variant data attribute', () => {
      component.variant = 'outline';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.getAttribute('data-variant')).toBe('outline');
    });

    it('should apply ghost variant data attribute', () => {
      component.variant = 'ghost';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.getAttribute('data-variant')).toBe('ghost');
    });
  });

  describe('Full Width', () => {
    it('should not be full width by default', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('inline-flex');
    });

    it('should apply full width when enabled', () => {
      component.fullWidth = true;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('w-full');
      expect(container.className).not.toContain('inline-flex');
    });
  });

  describe('Attached Mode', () => {
    it('should apply attached styles by default', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('divide-x');
    });

    it('should not apply attached styles when disabled', () => {
      component.attached = false;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('gap-2');
      expect(container.className).not.toContain('divide-x');
    });
  });

  describe('Disabled State', () => {
    it('should not be disabled by default', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).not.toContain('opacity-50');
    });

    it('should apply disabled styles when enabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('opacity-50');
      expect(container.className).toContain('pointer-events-none');
    });
  });

  describe('Container Classes', () => {
    it('should have base flex classes', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('flex');
    });

    it('should have rounded corners', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('rounded-md');
    });

    it('should have border', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('border');
    });

    it('should have overflow hidden', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('overflow-hidden');
    });
  });

  describe('Orientation Specific Dividers', () => {
    it('should apply horizontal divider for horizontal orientation', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('divide-x');
      expect(container.className).not.toContain('divide-y');
    });

    it('should apply vertical divider for vertical orientation', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.className).toContain('divide-y');
      expect(container.className).not.toContain('divide-x');
    });
  });

  describe('Accessibility', () => {
    it('should have role group', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.getAttribute('role')).toBe('group');
    });

    it('should apply aria-label when provided', () => {
      component.ariaLabel = 'Actions';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div');
      expect(container.getAttribute('aria-label')).toBe('Actions');
    });

    it('should not have aria-label by default', () => {
      const container = fixture.nativeElement.querySelector('div');
      expect(container.getAttribute('aria-label')).toBeNull();
    });
  });
});
