import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputComponent } from './input';

describe('InputComponent', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default type as text', () => {
    expect(component.type).toBe('text');
  });

  it('should have empty placeholder by default', () => {
    expect(component.placeholder).toBe('');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should not be readonly by default', () => {
    expect(component.readonly).toBe(false);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should not have error state by default', () => {
    expect(component.error).toBe(false);
  });

  it('should have empty prefixIcon by default', () => {
    expect(component.prefixIcon).toBe('');
  });

  it('should have empty suffixIcon by default', () => {
    expect(component.suffixIcon).toBe('');
  });

  it('should apply correct classes for small size', () => {
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.inputClasses).toContain('px-3');
    expect(component.inputClasses).toContain('py-1.5');
    expect(component.inputClasses).toContain('text-sm');
  });

  it('should apply correct classes for medium size', () => {
    component.size = 'md';
    fixture.detectChanges();
    expect(component.inputClasses).toContain('px-3');
    expect(component.inputClasses).toContain('py-2');
    expect(component.inputClasses).toContain('text-sm');
  });

  it('should apply correct classes for large size', () => {
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.inputClasses).toContain('px-4');
    expect(component.inputClasses).toContain('py-2.5');
    expect(component.inputClasses).toContain('text-base');
  });

  it('should apply error classes when error is true', () => {
    component.error = true;
    fixture.detectChanges();
    expect(component.inputClasses).toContain('border-ds-error');
    expect(component.inputClasses).toContain('focus:ring-ds-error');
  });

  it('should apply disabled classes when disabled is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.inputClasses).toContain('bg-ds-bg-secondary');
    expect(component.inputClasses).toContain('cursor-not-allowed');
  });

  it('should apply readonly classes when readonly is true', () => {
    component.readonly = true;
    fixture.detectChanges();
    expect(component.inputClasses).toContain('bg-ds-bg-secondary');
    expect(component.inputClasses).toContain('cursor-default');
  });

  it('should emit valueChange event on input', () => {
    let emittedValue = '';
    component.valueChange.subscribe((value: string) => {
      emittedValue = value;
    });

    const inputElement = fixture.nativeElement.querySelector('input');
    inputElement.value = 'test value';
    inputElement.dispatchEvent(new Event('input'));

    expect(emittedValue).toBe('test value');
  });

  it('should update value on input', () => {
    const inputElement = fixture.nativeElement.querySelector('input');
    inputElement.value = 'new value';
    inputElement.dispatchEvent(new Event('input'));

    expect(component.value).toBe('new value');
  });

  it('should implement ControlValueAccessor correctly', () => {
    const testValue = 'test';
    component.writeValue(testValue);
    expect(component.value).toBe(testValue);
  });

  it('should handle null value in writeValue', () => {
    component.writeValue(null as any);
    expect(component.value).toBe('');
  });

  it('should register onChange callback', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);

    const inputElement = fixture.nativeElement.querySelector('input');
    inputElement.value = 'test';
    inputElement.dispatchEvent(new Event('input'));

    expect(fn).toHaveBeenCalledWith('test');
  });

  it('should call onTouched on blur', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);

    component.onBlur();

    expect(fn).toHaveBeenCalled();
  });

  it('should set disabled state correctly', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });
});
