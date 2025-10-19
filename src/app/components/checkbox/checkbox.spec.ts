import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckboxComponent } from './checkbox';

describe('CheckboxComponent', () => {
  let component: CheckboxComponent;
  let fixture: ComponentFixture<CheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty label by default', () => {
    expect(component.label).toBe('');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should not be checked by default', () => {
    expect(component.checked).toBe(false);
  });

  it('should not be indeterminate by default', () => {
    expect(component.indeterminate).toBe(false);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should apply correct classes for small size', () => {
    component.size = 'sm';
    expect(component.checkboxClasses).toContain('w-4');
    expect(component.checkboxClasses).toContain('h-4');
  });

  it('should apply correct classes for medium size', () => {
    component.size = 'md';
    expect(component.checkboxClasses).toContain('w-5');
    expect(component.checkboxClasses).toContain('h-5');
  });

  it('should apply correct classes for large size', () => {
    component.size = 'lg';
    expect(component.checkboxClasses).toContain('w-6');
    expect(component.checkboxClasses).toContain('h-6');
  });

  it('should apply checked state classes when checked', () => {
    component.checked = true;
    expect(component.checkboxClasses).toContain('bg-ds-text-primary');
    expect(component.checkboxClasses).toContain('border-ds-text-primary');
    expect(component.checkboxClasses).toContain('text-ds-bg-primary');
  });

  it('should apply unchecked state classes when not checked', () => {
    component.checked = false;
    expect(component.checkboxClasses).toContain('bg-ds-bg-primary');
    expect(component.checkboxClasses).toContain('border-ds-border');
  });

  it('should apply checked state classes when indeterminate', () => {
    component.indeterminate = true;
    expect(component.checkboxClasses).toContain('bg-ds-text-primary');
    expect(component.checkboxClasses).toContain('border-ds-text-primary');
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    expect(component.checkboxClasses).toContain('opacity-50');
    expect(component.checkboxClasses).toContain('cursor-not-allowed');
  });

  it('should apply cursor-pointer class when not disabled', () => {
    component.disabled = false;
    expect(component.checkboxClasses).toContain('cursor-pointer');
  });

  it('should toggle checked state when toggle is called', () => {
    expect(component.checked).toBe(false);
    component.toggle();
    expect(component.checked).toBe(true);
    component.toggle();
    expect(component.checked).toBe(false);
  });

  it('should not toggle when disabled', () => {
    component.disabled = true;
    component.checked = false;
    component.toggle();
    expect(component.checked).toBe(false);
  });

  it('should clear indeterminate state when toggled', () => {
    component.indeterminate = true;
    component.toggle();
    expect(component.indeterminate).toBe(false);
  });

  it('should emit checkedChange event when toggled', () => {
    let emittedValue: boolean | undefined;
    component.checkedChange.subscribe(value => {
      emittedValue = value;
    });

    component.toggle();
    expect(emittedValue).toBe(true);
  });

  it('should implement ControlValueAccessor writeValue', () => {
    component.writeValue(true);
    expect(component.checked).toBe(true);
  });

  it('should implement ControlValueAccessor registerOnChange', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);
    component.toggle();
    expect(fn).toHaveBeenCalledWith(true);
  });

  it('should implement ControlValueAccessor registerOnTouched', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);
    component.toggle();
    expect(fn).toHaveBeenCalled();
  });

  it('should implement ControlValueAccessor setDisabledState', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });

  it('should render label when provided', () => {
    component.label = 'Accept terms';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Accept terms');
  });

  it('should call toggle when checkbox is clicked', () => {
    jest.spyOn(component, 'toggle');
    const checkbox = fixture.nativeElement.querySelector('[role="checkbox"]');
    checkbox.click();
    expect(component.toggle).toHaveBeenCalled();
  });
});
