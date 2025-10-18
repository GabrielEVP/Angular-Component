import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioComponent } from './radio';

describe('RadioComponent', () => {
  let component: RadioComponent;
  let fixture: ComponentFixture<RadioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty label by default', () => {
    expect(component.label).toBe('');
  });

  it('should have empty name by default', () => {
    expect(component.name).toBe('');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should not be checked by default', () => {
    expect(component.checked).toBe(false);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should apply correct size classes for small', () => {
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.radioClasses).toContain('w-4');
    expect(component.radioClasses).toContain('h-4');
  });

  it('should apply correct size classes for medium', () => {
    component.size = 'md';
    fixture.detectChanges();
    expect(component.radioClasses).toContain('w-5');
    expect(component.radioClasses).toContain('h-5');
  });

  it('should apply correct size classes for large', () => {
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.radioClasses).toContain('w-6');
    expect(component.radioClasses).toContain('h-6');
  });

  it('should apply checked classes when checked', () => {
    component.checked = true;
    fixture.detectChanges();
    expect(component.radioClasses).toContain('border-black');
  });

  it('should apply unchecked classes when not checked', () => {
    component.checked = false;
    fixture.detectChanges();
    expect(component.radioClasses).toContain('border-gray-300');
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.radioClasses).toContain('cursor-not-allowed');
  });

  it('should select radio when clicked and not disabled', () => {
    component.disabled = false;
    component.checked = false;

    component.select();

    expect(component.checked).toBe(true);
  });

  it('should not select radio when disabled', () => {
    component.disabled = true;
    component.checked = false;

    component.select();

    expect(component.checked).toBe(false);
  });

  it('should emit checkedChange event when selected', () => {
    component.value = 'option1';
    let emittedValue: any = null;

    component.checkedChange.subscribe((value: any) => {
      emittedValue = value;
    });

    component.select();

    expect(emittedValue).toBe('option1');
  });

  it('should implement ControlValueAccessor correctly', () => {
    component.value = 'option1';
    component.writeValue('option1');
    expect(component.checked).toBe(true);

    component.writeValue('option2');
    expect(component.checked).toBe(false);
  });

  it('should register onChange callback', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);
    component.value = 'test';

    component.select();

    expect(fn).toHaveBeenCalledWith('test');
  });

  it('should call onTouched when selected', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);

    component.select();

    expect(fn).toHaveBeenCalled();
  });

  it('should set disabled state correctly', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });
});
