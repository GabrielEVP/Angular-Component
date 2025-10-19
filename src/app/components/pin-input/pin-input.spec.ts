import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { PinInputComponent } from './pin-input';

describe('PinInputComponent', () => {
  let component: PinInputComponent;
  let fixture: ComponentFixture<PinInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PinInputComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PinInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should have default length of 4', () => {
      expect(component.length).toBe(4);
    });

    it('should initialize with empty values array', () => {
      expect(component.values.length).toBe(4);
      expect(component.values.every(v => v === '')).toBe(true);
    });

    it('should accept custom length', () => {
      component.length = 6;
      component.ngOnInit();
      expect(component.values.length).toBe(6);
    });

    it('should not be disabled by default', () => {
      expect(component.disabled).toBe(false);
    });

    it('should not have error state by default', () => {
      expect(component.hasError).toBe(false);
    });

    it('should have default type as numeric', () => {
      expect(component.type).toBe('numeric');
    });
  });

  describe('DOM Structure', () => {
    it('should render correct number of input fields', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      expect(inputs.length).toBe(4);
    });

    it('should render 6 inputs when length is 6', () => {
      component.length = 6;
      component.ngOnInit();
      fixture.detectChanges();
      const inputs = fixture.nativeElement.querySelectorAll('input');
      expect(inputs.length).toBe(6);
    });

    it('should use semantic fieldset element', () => {
      const fieldset = fixture.nativeElement.querySelector('fieldset');
      expect(fieldset).toBeTruthy();
    });

    it('should have legend element for accessibility', () => {
      const legend = fixture.nativeElement.querySelector('legend');
      expect(legend).toBeTruthy();
    });

    it('should have appropriate ARIA label on inputs', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      inputs.forEach((input: HTMLInputElement, index: number) => {
        expect(input.getAttribute('aria-label')).toContain(
          `digit ${index + 1}`
        );
      });
    });
  });

  describe('Input Type and Pattern', () => {
    it('should set inputmode to numeric for numeric type', () => {
      component.type = 'numeric';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('inputmode')).toBe('numeric');
    });

    it('should set pattern for numeric inputs', () => {
      component.type = 'numeric';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('pattern')).toBe('[0-9]');
    });

    it('should set inputmode to text for alphanumeric type', () => {
      component.type = 'alphanumeric';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('inputmode')).toBe('text');
    });
  });

  describe('User Input Handling', () => {
    it('should accept single digit input', () => {
      const input = fixture.nativeElement.querySelector('input');
      input.value = '5';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(component.values[0]).toBe('5');
    });

    it('should only accept numeric values for numeric type', () => {
      component.type = 'numeric';
      const event = new InputEvent('input', { data: 'a' });
      Object.defineProperty(event, 'target', { value: { value: 'a' } });
      component.onInput(event, 0);
      expect(component.values[0]).toBe('');
    });

    it('should accept alphanumeric values for alphanumeric type', () => {
      component.type = 'alphanumeric';
      const input = fixture.nativeElement.querySelector('input');
      input.value = 'A';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(component.values[0]).toBe('A');
    });

    it('should only keep first character when multiple entered', () => {
      const input = fixture.nativeElement.querySelector('input');
      input.value = '123';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(component.values[0]).toBe('1');
    });

    it('should convert input to uppercase', () => {
      component.type = 'alphanumeric';
      const input = fixture.nativeElement.querySelector('input');
      input.value = 'a';
      input.dispatchEvent(new Event('input'));
      fixture.detectChanges();
      expect(component.values[0]).toBe('A');
    });
  });

  describe('Auto Focus Navigation', () => {
    it('should focus next input when digit entered', done => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const firstInput = inputs[0];
      const secondInput = inputs[1];

      jest.spyOn(secondInput, 'focus');

      firstInput.value = '5';
      firstInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      setTimeout(() => {
        expect(secondInput.focus).toHaveBeenCalled();
        done();
      }, 10);
    });

    it('should not focus next input when on last field', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const lastInput = inputs[3];

      jest.spyOn(component, 'notifyValueChange');

      lastInput.value = '5';
      lastInput.dispatchEvent(new Event('input'));
      fixture.detectChanges();

      expect(component.notifyValueChange).toHaveBeenCalled();
    });
  });

  describe('Backspace Handling', () => {
    it('should clear current input on backspace', () => {
      component.values[0] = '5';
      const event = new KeyboardEvent('keydown', { key: 'Backspace' });
      Object.defineProperty(event, 'target', { value: { value: '5' } });
      component.onKeyDown(event, 0);
      expect(component.values[0]).toBe('');
    });

    it('should focus previous input on backspace when current is empty', done => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const secondInput = inputs[1];
      const firstInput = inputs[0];

      component.values[1] = '';
      jest.spyOn(firstInput, 'focus');

      const event = new KeyboardEvent('keydown', { key: 'Backspace' });
      Object.defineProperty(event, 'target', { value: secondInput });
      component.onKeyDown(event, 1);

      setTimeout(() => {
        expect(firstInput.focus).toHaveBeenCalled();
        done();
      }, 10);
    });

    it('should not focus previous when on first input', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const firstInput = inputs[0];

      component.values[0] = '';
      jest.spyOn(component, 'notifyValueChange');
      const event = new KeyboardEvent('keydown', { key: 'Backspace' });
      Object.defineProperty(event, 'target', { value: firstInput });
      component.onKeyDown(event, 0);

      expect(component.notifyValueChange).toHaveBeenCalled();
    });
  });

  describe('Paste Functionality', () => {
    it('should handle paste and distribute values across inputs', () => {
      const event = {
        preventDefault: jest.fn(),
        clipboardData: {
          getData: () => '1234',
        },
      } as any;

      component.onPaste(event, 0);

      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.values).toEqual(['1', '2', '3', '4']);
    });

    it('should handle paste starting from middle input', () => {
      const event = {
        preventDefault: jest.fn(),
        clipboardData: {
          getData: () => '56',
        },
      } as any;

      component.values = ['1', '2', '', ''];
      component.onPaste(event, 2);

      expect(component.values).toEqual(['1', '2', '5', '6']);
    });

    it('should only paste valid numeric characters for numeric type', () => {
      component.type = 'numeric';
      const event = {
        preventDefault: jest.fn(),
        clipboardData: {
          getData: () => '1a2b34',
        },
      } as any;

      component.onPaste(event, 0);

      expect(component.values).toEqual(['1', '2', '3', '4']);
    });

    it('should handle paste with more characters than available inputs', () => {
      const event = {
        preventDefault: jest.fn(),
        clipboardData: {
          getData: () => '123456789',
        },
      } as any;

      component.onPaste(event, 0);

      expect(component.values).toEqual(['1', '2', '3', '4']);
    });

    it('should focus last filled input after paste', done => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const event = {
        preventDefault: jest.fn(),
        clipboardData: {
          getData: () => '1234',
        },
      } as any;

      jest.spyOn(inputs[3], 'focus');
      component.onPaste(event, 0);
      fixture.detectChanges();

      setTimeout(() => {
        expect(inputs[3].focus).toHaveBeenCalled();
        done();
      }, 10);
    });
  });

  describe('ControlValueAccessor Implementation', () => {
    it('should implement writeValue', () => {
      component.writeValue('1234');
      expect(component.values).toEqual(['1', '2', '3', '4']);
    });

    it('should handle null writeValue', () => {
      component.writeValue(null);
      expect(component.values).toEqual(['', '', '', '']);
    });

    it('should handle empty string writeValue', () => {
      component.writeValue('');
      expect(component.values).toEqual(['', '', '', '']);
    });

    it('should call onChange when value changes', () => {
      const spy = jest.fn();
      component.registerOnChange(spy);

      component.values = ['1', '2', '3', '4'];
      component.notifyValueChange();

      expect(spy).toHaveBeenCalledWith('1234');
    });

    it('should call onTouched when registered', () => {
      const spy = jest.fn();
      component.registerOnTouched(spy);

      component.onTouched();

      expect(spy).toHaveBeenCalled();
    });

    it('should set disabled state', () => {
      component.setDisabledState(true);
      expect(component.disabled).toBe(true);

      component.setDisabledState(false);
      expect(component.disabled).toBe(false);
    });

    it('should return complete PIN value', () => {
      component.values = ['1', '2', '3', '4'];
      expect(component.getPinValue()).toBe('1234');
    });

    it('should return empty string for incomplete PIN', () => {
      component.values = ['1', '2', '', '4'];
      expect(component.getPinValue()).toBe('');
    });
  });

  describe('Disabled State', () => {
    it('should disable all inputs when disabled is true', () => {
      component.disabled = true;
      fixture.detectChanges();

      const inputs = fixture.nativeElement.querySelectorAll('input');
      inputs.forEach((input: HTMLInputElement) => {
        expect(input.disabled).toBe(true);
      });
    });

    it('should apply disabled classes', () => {
      component.disabled = true;
      fixture.detectChanges();

      const fieldset = fixture.nativeElement.querySelector('fieldset');
      expect(fieldset.className).toContain('opacity-50');
      expect(fieldset.className).toContain('cursor-not-allowed');
    });
  });

  describe('Error State', () => {
    it('should apply error border classes when hasError is true', () => {
      component.hasError = true;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('border-ds-error');
    });

    it('should apply normal border classes when hasError is false', () => {
      component.hasError = false;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('border-ds-border');
    });
  });

  describe('Focus State', () => {
    it('should apply focus styles on input focus', () => {
      const input = fixture.nativeElement.querySelector('input');
      input.focus();
      fixture.detectChanges();

      expect(input.className).toContain('focus:border-ds-focus');
      expect(input.className).toContain('focus:ring-2');
    });
  });

  describe('Arrow Key Navigation', () => {
    it('should focus next input on ArrowRight', done => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const firstInput = inputs[0];
      const secondInput = inputs[1];

      jest.spyOn(secondInput, 'focus');

      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      Object.defineProperty(event, 'target', { value: firstInput });
      component.onKeyDown(event, 0);

      setTimeout(() => {
        expect(secondInput.focus).toHaveBeenCalled();
        done();
      }, 10);
    });

    it('should focus previous input on ArrowLeft', done => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const secondInput = inputs[1];
      const firstInput = inputs[0];

      jest.spyOn(firstInput, 'focus');

      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      Object.defineProperty(event, 'target', { value: secondInput });
      component.onKeyDown(event, 1);

      setTimeout(() => {
        expect(firstInput.focus).toHaveBeenCalled();
        done();
      }, 10);
    });

    it('should not move focus on ArrowRight when on last input', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const lastInput = inputs[3];

      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      Object.defineProperty(event, 'target', { value: lastInput });

      expect(() => component.onKeyDown(event, 3)).not.toThrow();
    });

    it('should not move focus on ArrowLeft when on first input', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      const firstInput = inputs[0];

      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      Object.defineProperty(event, 'target', { value: firstInput });

      expect(() => component.onKeyDown(event, 0)).not.toThrow();
    });
  });

  describe('Complete Event', () => {
    it('should emit complete event when all fields filled', () => {
      jest.spyOn(component.complete, 'emit');

      component.values = ['1', '2', '3', ''];
      component.notifyValueChange();
      expect(component.complete.emit).not.toHaveBeenCalled();

      component.values = ['1', '2', '3', '4'];
      component.notifyValueChange();
      expect(component.complete.emit).toHaveBeenCalledWith('1234');
    });
  });

  describe('CSS Classes', () => {
    it('should apply design system colors', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('bg-ds-bg-primary');
      expect(input.className).toContain('text-ds-text-primary');
    });

    it('should apply transition classes', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('transition-all');
      expect(input.className).toContain('duration-200');
    });

    it('should have proper spacing between inputs', () => {
      const fieldset = fixture.nativeElement.querySelector('fieldset');
      expect(fieldset.className).toContain('gap-2');
    });
  });

  describe('Accessibility', () => {
    it('should have autocomplete=off for security', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      inputs.forEach((input: HTMLInputElement) => {
        expect(input.getAttribute('autocomplete')).toBe('off');
      });
    });

    it('should have maxlength=1', () => {
      const inputs = fixture.nativeElement.querySelectorAll('input');
      inputs.forEach((input: HTMLInputElement) => {
        expect(input.getAttribute('maxlength')).toBe('1');
      });
    });

    it('should mark fieldset as disabled when component is disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const fieldset = fixture.nativeElement.querySelector('fieldset');
      expect(fieldset.disabled).toBe(true);
    });
  });
});
