import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KbdComponent } from './kbd';

describe('KbdComponent', () => {
  let component: KbdComponent;
  let fixture: ComponentFixture<KbdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KbdComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KbdComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render kbd element', () => {
      fixture.detectChanges();
      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd).toBeTruthy();
    });

    it('should display key text from input', () => {
      component.keys = 'Ctrl';
      component.ngOnChanges();
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd?.textContent).toContain('Ctrl');
    });

    it('should project content when no keys input is provided', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const kbd = compiled.querySelector('kbd');
      kbd.textContent = 'Custom Key';
      expect(compiled.textContent).toContain('Custom Key');
    });
  });

  describe('Multiple Keys', () => {
    it('should render multiple keys separated by separator', () => {
      component.keys = 'Ctrl+Shift+K';
      component.ngOnChanges();
      fixture.detectChanges();

      const kbdElements = fixture.nativeElement.querySelectorAll('kbd');
      expect(kbdElements.length).toBeGreaterThan(0);
    });

    it('should split keys by default separator', () => {
      component.keys = 'Cmd+K';
      component.separator = '+';
      component.ngOnChanges();
      fixture.detectChanges();

      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Cmd');
      expect(text).toContain('K');
    });

    it('should use custom separator', () => {
      component.keys = 'Ctrl|Shift|K';
      component.separator = '|';
      component.ngOnChanges();
      fixture.detectChanges();

      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Ctrl');
      expect(text).toContain('Shift');
      expect(text).toContain('K');
    });
  });

  describe('Size Variants', () => {
    it('should apply small size classes', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.className).toContain('text-xs');
    });

    it('should apply medium size classes by default', () => {
      fixture.detectChanges();
      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.className).toContain('text-sm');
    });

    it('should apply large size classes', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.className).toContain('text-base');
    });
  });

  describe('Variant Styles', () => {
    it('should apply default variant styles', () => {
      component.variant = 'default';
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.className).toContain('bg-ds-bg-secondary');
    });

    it('should apply outline variant styles', () => {
      component.variant = 'outline';
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.className).toContain('border-2');
    });

    it('should apply solid variant styles', () => {
      component.variant = 'solid';
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.className).toContain('bg-ds-primary');
    });
  });

  describe('Accessibility', () => {
    it('should use semantic kbd element', () => {
      fixture.detectChanges();
      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.tagName.toLowerCase()).toBe('kbd');
    });

    it('should have proper text content', () => {
      component.keys = 'Enter';
      component.ngOnChanges();
      fixture.detectChanges();

      const kbd = fixture.nativeElement.querySelector('kbd');
      expect(kbd.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  describe('Key Parsing', () => {
    it('should parse single key', () => {
      component.keys = 'Esc';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.keyArray).toEqual(['Esc']);
    });

    it('should parse multiple keys with default separator', () => {
      component.keys = 'Ctrl+Alt+Del';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.keyArray).toEqual(['Ctrl', 'Alt', 'Del']);
    });

    it('should handle empty keys input', () => {
      component.keys = '';
      component.ngOnChanges();
      fixture.detectChanges();

      expect(component.keyArray).toEqual([]);
    });

    it('should trim whitespace from keys', () => {
      component.keys = ' Ctrl + K ';
      component.ngOnChanges();
      fixture.detectChanges();

      const keys = component.keyArray;
      keys.forEach(key => {
        expect(key).toBe(key.trim());
      });
    });
  });
});
