import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectComponent, SelectOption } from './select';

describe('SelectComponent', () => {
  let component: SelectComponent;
  let fixture: ComponentFixture<SelectComponent>;

  const testOptions: SelectOption[] = [
    { value: '1', label: 'Option 1' },
    { value: '2', label: 'Option 2' },
    { value: '3', label: 'Option 3', disabled: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty options array by default', () => {
    expect(component.options).toEqual([]);
  });

  it('should have default placeholder', () => {
    expect(component.placeholder).toBe('Select an option');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should not be open by default', () => {
    expect(component.isOpen).toBe(false);
  });

  it('should have null selectedValue by default', () => {
    expect(component.selectedValue).toBeNull();
  });

  it('should toggle dropdown when clicked and not disabled', () => {
    component.disabled = false;
    component.isOpen = false;

    component.toggleDropdown();
    expect(component.isOpen).toBe(true);

    component.toggleDropdown();
    expect(component.isOpen).toBe(false);
  });

  it('should not toggle dropdown when disabled', () => {
    component.disabled = true;
    component.isOpen = false;

    component.toggleDropdown();

    expect(component.isOpen).toBe(false);
  });

  it('should select option when clicked and not disabled', () => {
    component.options = testOptions;
    component.disabled = false;

    component.selectOption(testOptions[0]);

    expect(component.selectedValue).toBe('1');
    expect(component.isOpen).toBe(false);
  });

  it('should not select disabled option', () => {
    component.options = testOptions;
    component.selectedValue = null;

    component.selectOption(testOptions[2]);

    expect(component.selectedValue).toBeNull();
  });

  it('should emit valueChange event when option selected', () => {
    component.options = testOptions;
    let emittedValue: any = null;

    component.valueChange.subscribe((value: any) => {
      emittedValue = value;
    });

    component.selectOption(testOptions[0]);

    expect(emittedValue).toBe('1');
  });

  it('should return correct selected option', () => {
    component.options = testOptions;
    component.selectedValue = '2';

    expect(component.selectedOption).toEqual(testOptions[1]);
  });

  it('should return placeholder as display value when no selection', () => {
    component.options = testOptions;
    component.selectedValue = null;
    component.placeholder = 'Choose one';

    expect(component.displayValue).toBe('Choose one');
  });

  it('should return label as display value when option selected', () => {
    component.options = testOptions;
    component.selectedValue = '1';

    expect(component.displayValue).toBe('Option 1');
  });

  it('should correctly identify selected option', () => {
    component.selectedValue = '2';

    expect(component.isSelected(testOptions[1])).toBe(true);
    expect(component.isSelected(testOptions[0])).toBe(false);
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.selectClasses).toContain('bg-ds-bg-secondary');
    expect(component.selectClasses).toContain('cursor-not-allowed');
  });

  it('should apply correct classes for selected option', () => {
    component.selectedValue = '1';

    const classes = component.getOptionClasses(testOptions[0]);

    expect(classes).toContain('bg-ds-text-primary');
    expect(classes).toContain('text-ds-bg-primary');
  });

  it('should apply correct classes for unselected option', () => {
    component.selectedValue = '2';

    const classes = component.getOptionClasses(testOptions[0]);

    expect(classes).toContain('text-ds-text-primary');
    expect(classes).toContain('hover:bg-gray-100');
  });

  it('should apply correct classes for disabled option', () => {
    const classes = component.getOptionClasses(testOptions[2]);

    expect(classes).toContain('text-ds-text-tertiary');
    expect(classes).toContain('cursor-not-allowed');
  });

  it('should implement ControlValueAccessor correctly', () => {
    component.writeValue('2');
    expect(component.selectedValue).toBe('2');
  });

  it('should register onChange callback', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);
    component.options = testOptions;

    component.selectOption(testOptions[0]);

    expect(fn).toHaveBeenCalledWith('1');
  });

  it('should call onTouched when dropdown closes', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);
    component.isOpen = true;

    component.toggleDropdown();

    expect(fn).toHaveBeenCalled();
  });

  it('should set disabled state correctly', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });
});
