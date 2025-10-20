import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { TextareaComponent } from './textarea';

describe('TextareaComponent', () => {
  let component: TextareaComponent;
  let fixture: ComponentFixture<TextareaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextareaComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render textarea element', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea).toBeTruthy();
    });

    it('should apply id attribute', () => {
      component.id = 'test-textarea';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.id).toBe('test-textarea');
    });

    it('should apply name attribute', async () => {
      component.name = 'description';
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.getAttribute('name')).toBe('description');
    });

    it('should apply placeholder', () => {
      component.placeholder = 'Enter your text';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.getAttribute('placeholder')).toBe('Enter your text');
    });
  });

  describe('Value Binding', () => {
    it('should bind value with ngModel', async () => {
      component.value = 'Initial value';
      fixture.detectChanges();
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.value).toBe('Initial value');
    });

    it('should update value on input', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      textarea.value = 'New value';
      textarea.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.value).toBe('New value');
    });

    it('should emit valueChange event', async () => {
      const spy = jest.spyOn(component.valueChange, 'emit');
      const textarea = fixture.nativeElement.querySelector('textarea');
      textarea.value = 'Test value';
      textarea.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      await fixture.whenStable();

      expect(spy).toHaveBeenCalledWith('Test value');
    });
  });

  describe('Disabled State', () => {
    it('should apply disabled attribute when disabled', async () => {
      component.disabled = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.disabled).toBe(true);
    });

    it('should not be disabled by default', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.disabled).toBe(false);
    });

    it('should apply disabled styles', () => {
      component.disabled = true;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('cursor-not-allowed');
      expect(textarea.className).toContain('opacity-50');
    });
  });

  describe('Readonly State', () => {
    it('should apply readonly attribute', () => {
      component.readonly = true;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.readOnly).toBe(true);
    });

    it('should not be readonly by default', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.readOnly).toBe(false);
    });

    it('should apply readonly styles', () => {
      component.readonly = true;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('cursor-default');
    });
  });

  describe('Required State', () => {
    it('should apply required attribute', () => {
      component.required = true;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.required).toBe(true);
    });

    it('should not be required by default', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.required).toBe(false);
    });
  });

  describe('Error State', () => {
    it('should apply error styles when hasError is true', () => {
      component.hasError = true;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('border-ds-error');
      expect(textarea.className).toContain('focus-visible:ring-ds-error');
    });

    it('should not apply error styles by default', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).not.toContain('border-ds-error');
    });
  });

  describe('Rows Configuration', () => {
    it('should apply default rows', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.rows).toBe(4);
    });

    it('should apply custom rows', () => {
      component.rows = 8;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.rows).toBe(8);
    });
  });

  describe('Resize Behavior', () => {
    it('should allow vertical resize by default', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('resize-y');
    });

    it('should apply none resize', () => {
      component.resize = 'none';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('resize-none');
    });

    it('should apply both resize', () => {
      component.resize = 'both';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('resize');
      expect(textarea.className).not.toContain('resize-y');
    });

    it('should apply horizontal resize', () => {
      component.resize = 'horizontal';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('resize-x');
    });
  });

  describe('Max Length', () => {
    it('should apply maxlength attribute', () => {
      component.maxLength = 500;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.maxLength).toBe(500);
    });

    it('should not have maxlength by default', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.maxLength).toBe(0);
    });
  });

  describe('Accessibility', () => {
    it('should apply aria-label', () => {
      component.ariaLabel = 'Description field';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.getAttribute('aria-label')).toBe('Description field');
    });

    it('should apply aria-describedby', () => {
      component.ariaDescribedBy = 'help-text';
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.getAttribute('aria-describedby')).toBe('help-text');
    });

    it('should apply aria-invalid when hasError is true', () => {
      component.hasError = true;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.getAttribute('aria-invalid')).toBe('true');
    });

    it('should not apply aria-invalid when hasError is false', () => {
      component.hasError = false;
      fixture.detectChanges();

      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.getAttribute('aria-invalid')).toBe('false');
    });
  });

  describe('Events', () => {
    it('should emit blur event', () => {
      const spy = jest.spyOn(component.blurEvent, 'emit');
      const textarea = fixture.nativeElement.querySelector('textarea');

      textarea.dispatchEvent(new Event('blur'));
      expect(spy).toHaveBeenCalled();
    });

    it('should emit focus event', () => {
      const spy = jest.spyOn(component.focusEvent, 'emit');
      const textarea = fixture.nativeElement.querySelector('textarea');

      textarea.dispatchEvent(new Event('focus'));
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Styling', () => {
    it('should apply base styles', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('w-full');
      expect(textarea.className).toContain('rounded-md');
      expect(textarea.className).toContain('border');
    });

    it('should apply focus styles', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('focus-visible:outline-none');
      expect(textarea.className).toContain('focus-visible:ring-2');
    });

    it('should apply theme-aware colors', () => {
      const textarea = fixture.nativeElement.querySelector('textarea');
      expect(textarea.className).toContain('bg-ds-bg-primary');
      expect(textarea.className).toContain('text-ds-text-primary');
      expect(textarea.className).toContain('border-ds-border');
    });
  });
});
