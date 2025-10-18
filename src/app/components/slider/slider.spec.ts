import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderComponent } from './slider';

describe('SliderComponent', () => {
  let component: SliderComponent;
  let fixture: ComponentFixture<SliderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SliderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SliderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default min as 0', () => {
    expect(component.min).toBe(0);
  });

  it('should have default max as 100', () => {
    expect(component.max).toBe(100);
  });

  it('should have default step as 1', () => {
    expect(component.step).toBe(1);
  });

  it('should have default value as 0', () => {
    expect(component.value).toBe(0);
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should show value by default', () => {
    expect(component.showValue).toBe(true);
  });

  it('should have empty label by default', () => {
    expect(component.label).toBe('');
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.sliderClasses).toContain('opacity-50');
    expect(component.sliderClasses).toContain('cursor-not-allowed');
  });

  it('should not apply disabled classes when enabled', () => {
    component.disabled = false;
    fixture.detectChanges();
    expect(component.sliderClasses).not.toContain('opacity-50');
    expect(component.sliderClasses).not.toContain('cursor-not-allowed');
  });

  it('should update value on input', () => {
    const mockEvent = {
      target: { value: '50' } as HTMLInputElement,
    } as Event;

    component.onInput(mockEvent);

    expect(component.value).toBe(50);
  });

  it('should emit valueChange event on input', () => {
    let emittedValue = 0;
    component.valueChange.subscribe((value: number) => {
      emittedValue = value;
    });

    const mockEvent = {
      target: { value: '75' } as HTMLInputElement,
    } as Event;

    component.onInput(mockEvent);

    expect(emittedValue).toBe(75);
  });

  it('should not update value when disabled', () => {
    component.disabled = true;
    component.value = 50;

    const mockEvent = {
      target: { value: '75' } as HTMLInputElement,
    } as Event;

    component.onInput(mockEvent);

    expect(component.value).toBe(50);
  });

  it('should implement ControlValueAccessor correctly', () => {
    component.writeValue(60);
    expect(component.value).toBe(60);
  });

  it('should register onChange callback', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);

    const mockEvent = {
      target: { value: '40' } as HTMLInputElement,
    } as Event;

    component.onInput(mockEvent);

    expect(fn).toHaveBeenCalledWith(40);
  });

  it('should call onTouched on input', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);

    const mockEvent = {
      target: { value: '40' } as HTMLInputElement,
    } as Event;

    component.onInput(mockEvent);

    expect(fn).toHaveBeenCalled();
  });

  it('should set disabled state correctly', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });
});
