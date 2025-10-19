import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwitchComponent } from './switch';

describe('SwitchComponent', () => {
  let component: SwitchComponent;
  let fixture: ComponentFixture<SwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwitchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SwitchComponent);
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

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should apply correct size classes for small', () => {
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.switchClasses).toContain('w-8');
    expect(component.switchClasses).toContain('h-4');
  });

  it('should apply correct size classes for medium', () => {
    component.size = 'md';
    fixture.detectChanges();
    expect(component.switchClasses).toContain('w-11');
    expect(component.switchClasses).toContain('h-6');
  });

  it('should apply correct size classes for large', () => {
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.switchClasses).toContain('w-14');
    expect(component.switchClasses).toContain('h-7');
  });

  it('should apply checked background when checked', () => {
    component.checked = true;
    fixture.detectChanges();
    expect(component.switchClasses).toContain('bg-ds-text-primary');
  });

  it('should apply unchecked background when not checked', () => {
    component.checked = false;
    fixture.detectChanges();
    expect(component.switchClasses).toContain('bg-ds-border');
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.switchClasses).toContain('cursor-not-allowed');
  });

  it('should toggle checked state when clicked and not disabled', () => {
    component.disabled = false;
    component.checked = false;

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

  it('should emit checkedChange event when toggled', () => {
    let emittedValue: boolean | null = null;

    component.checkedChange.subscribe((value: boolean) => {
      emittedValue = value;
    });

    component.toggle();

    expect(emittedValue).toBe(true);
  });

  it('should apply correct thumb position when checked', () => {
    component.size = 'md';
    component.checked = true;
    fixture.detectChanges();
    expect(component.thumbClasses).toContain('translate-x-5');
  });

  it('should apply correct thumb position when unchecked', () => {
    component.size = 'md';
    component.checked = false;
    fixture.detectChanges();
    expect(component.thumbClasses).toContain('translate-x-0.5');
  });

  it('should implement ControlValueAccessor correctly', () => {
    component.writeValue(true);
    expect(component.checked).toBe(true);

    component.writeValue(false);
    expect(component.checked).toBe(false);
  });

  it('should register onChange callback', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);

    component.toggle();

    expect(fn).toHaveBeenCalledWith(true);
  });

  it('should call onTouched when toggled', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);

    component.toggle();

    expect(fn).toHaveBeenCalled();
  });

  it('should set disabled state correctly', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });
});
