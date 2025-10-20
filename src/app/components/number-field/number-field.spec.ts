import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { NumberFieldComponent } from './number-field';

describe('NumberFieldComponent', () => {
  let component: NumberFieldComponent;
  let fixture: ComponentFixture<NumberFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberFieldComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(NumberFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render input element', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input).toBeTruthy();
      expect(input.type).toBe('number');
    });

    it('should render increment button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons.length).toBe(2);
    });

    it('should render decrement button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons.length).toBe(2);
    });
  });

  describe('Value Binding', () => {
    it('should bind value with ngModel', async () => {
      component.value = 42;
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.value).toBe('42');
    });

    it('should update value on input', () => {
      const input = fixture.nativeElement.querySelector('input');
      input.value = '100';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.value).toBe(100);
    });

    it('should emit valueChange event', () => {
      const spy = jest.spyOn(component.valueChange, 'emit');
      component.onValueChange(50);

      expect(spy).toHaveBeenCalledWith(50);
    });
  });

  describe('Increment/Decrement', () => {
    it('should increment value by step', () => {
      component.value = 10;
      component.step = 5;
      component.increment();
      fixture.detectChanges();

      expect(component.value).toBe(15);
    });

    it('should decrement value by step', () => {
      component.value = 10;
      component.step = 3;
      component.decrement();
      fixture.detectChanges();

      expect(component.value).toBe(7);
    });

    it('should respect max value on increment', () => {
      component.value = 95;
      component.max = 100;
      component.step = 10;
      component.increment();
      fixture.detectChanges();

      expect(component.value).toBe(100);
    });

    it('should respect min value on decrement', () => {
      component.value = 5;
      component.min = 0;
      component.step = 10;
      component.decrement();
      fixture.detectChanges();

      expect(component.value).toBe(0);
    });

    it('should not increment when disabled', () => {
      component.value = 10;
      component.disabled = true;
      component.increment();
      fixture.detectChanges();

      expect(component.value).toBe(10);
    });

    it('should not decrement when disabled', () => {
      component.value = 10;
      component.disabled = true;
      component.decrement();
      fixture.detectChanges();

      expect(component.value).toBe(10);
    });
  });

  describe('Min/Max Constraints', () => {
    it('should apply min constraint', () => {
      component.min = 0;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.min).toBe('0');
    });

    it('should apply max constraint', () => {
      component.max = 100;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.max).toBe('100');
    });

    it('should disable increment button at max', () => {
      component.value = 100;
      component.max = 100;
      fixture.detectChanges();

      expect(component.isIncrementDisabled).toBe(true);
    });

    it('should disable decrement button at min', () => {
      component.value = 0;
      component.min = 0;
      fixture.detectChanges();

      expect(component.isDecrementDisabled).toBe(true);
    });
  });

  describe('Step Configuration', () => {
    it('should apply default step', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input.step).toBe('1');
    });

    it('should apply custom step', () => {
      component.step = 0.5;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.step).toBe('0.5');
    });

    it('should increment by custom step', () => {
      component.value = 0;
      component.step = 2.5;
      component.increment();

      expect(component.value).toBe(2.5);
    });
  });

  describe('Disabled State', () => {
    it('should apply disabled attribute', async () => {
      component.disabled = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.disabled).toBe(true);
    });

    it('should disable increment button', () => {
      component.disabled = true;
      fixture.detectChanges();

      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons[0].disabled).toBe(true);
    });

    it('should disable decrement button', () => {
      component.disabled = true;
      fixture.detectChanges();

      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons[1].disabled).toBe(true);
    });
  });

  describe('Error State', () => {
    it('should apply error styles', () => {
      component.hasError = true;
      fixture.detectChanges();

      const wrapper = fixture.nativeElement.querySelector('[role="group"]');
      expect(wrapper.className).toContain('border-ds-error');
    });

    it('should not apply error styles by default', () => {
      const wrapper = fixture.nativeElement.querySelector('[role="group"]');
      expect(wrapper.className).not.toContain('border-ds-error');
    });
  });

  describe('Size Variants', () => {
    it('should apply small size', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const wrapper = fixture.nativeElement.querySelector('[role="group"]');
      expect(wrapper.className).toContain('text-xs');
    });

    it('should apply medium size by default', () => {
      const wrapper = fixture.nativeElement.querySelector('[role="group"]');
      expect(wrapper.className).toContain('text-sm');
    });

    it('should apply large size', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const wrapper = fixture.nativeElement.querySelector('[role="group"]');
      expect(wrapper.className).toContain('text-base');
    });
  });

  describe('Placeholder', () => {
    it('should apply placeholder', () => {
      component.placeholder = 'Enter number';
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.placeholder).toBe('Enter number');
    });
  });

  describe('Accessibility', () => {
    it('should have role group', () => {
      const wrapper = fixture.nativeElement.querySelector('[role="group"]');
      expect(wrapper).toBeTruthy();
    });

    it('should apply aria-label to increment button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons[1].getAttribute('aria-label')).toBe('Increment');
    });

    it('should apply aria-label to decrement button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons[0].getAttribute('aria-label')).toBe('Decrement');
    });

    it('should apply aria-invalid when hasError', () => {
      component.hasError = true;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('aria-invalid')).toBe('true');
    });
  });

  describe('Events', () => {
    it('should emit blur event', () => {
      const spy = jest.spyOn(component.blurEvent, 'emit');
      const input = fixture.nativeElement.querySelector('input');

      input.dispatchEvent(new Event('blur'));
      expect(spy).toHaveBeenCalled();
    });

    it('should emit focus event', () => {
      const spy = jest.spyOn(component.focusEvent, 'emit');
      const input = fixture.nativeElement.querySelector('input');

      input.dispatchEvent(new Event('focus'));
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Value Formatting', () => {
    it('should handle decimal values', async () => {
      component.value = 3.14;
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.value).toBe('3.14');
    });

    it('should handle negative values', async () => {
      component.value = -10;
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.value).toBe('-10');
    });

    it('should handle zero', async () => {
      component.value = 0;
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.value).toBe('0');
    });
  });
});
