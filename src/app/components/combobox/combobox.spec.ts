import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComboboxComponent, ComboboxOption } from './combobox';

describe('ComboboxComponent', () => {
  let component: ComboboxComponent;
  let fixture: ComponentFixture<ComboboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComboboxComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ComboboxComponent);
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
    expect(component.placeholder).toBe('Seleccionar...');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should be searchable by default', () => {
    expect(component.searchable).toBe(true);
  });

  it('should not be open by default', () => {
    expect(component.isOpen).toBe(false);
  });

  it('should have empty search term by default', () => {
    expect(component.searchTerm).toBe('');
  });

  it('should have null selected value by default', () => {
    expect(component.selectedValue).toBe(null);
  });

  it('should toggle dropdown when toggleDropdown is called', () => {
    expect(component.isOpen).toBe(false);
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

  it('should clear search term when closing dropdown', () => {
    component.isOpen = true;
    component.searchTerm = 'test';
    component.toggleDropdown();
    expect(component.searchTerm).toBe('');
  });

  it('should select option when selectOption is called', () => {
    const option: ComboboxOption = { label: 'Option 1', value: 'opt1' };
    component.selectOption(option);
    expect(component.selectedValue).toBe('opt1');
    expect(component.isOpen).toBe(false);
  });

  it('should not select disabled option', () => {
    const option: ComboboxOption = {
      label: 'Option 1',
      value: 'opt1',
      disabled: true,
    };
    component.selectedValue = null;
    component.selectOption(option);
    expect(component.selectedValue).toBe(null);
  });

  it('should emit valueChange event when option is selected', () => {
    let emittedValue: any;
    component.valueChange.subscribe(value => {
      emittedValue = value;
    });

    const option: ComboboxOption = { label: 'Option 1', value: 'opt1' };
    component.selectOption(option);
    expect(emittedValue).toBe('opt1');
  });

  it('should filter options based on search term', () => {
    component.options = [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
      { label: 'Cherry', value: 'cherry' },
    ];

    component.searchTerm = 'app';
    expect(component.filteredOptions.length).toBe(1);
    expect(component.filteredOptions[0].label).toBe('Apple');
  });

  it('should return all options when search term is empty', () => {
    component.options = [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
    ];

    component.searchTerm = '';
    expect(component.filteredOptions.length).toBe(2);
  });

  it('should perform case-insensitive filtering', () => {
    component.options = [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
    ];

    component.searchTerm = 'APPLE';
    expect(component.filteredOptions.length).toBe(1);
    expect(component.filteredOptions[0].label).toBe('Apple');
  });

  it('should return selected label when value is selected', () => {
    component.options = [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
    ];
    component.selectedValue = 'banana';
    expect(component.selectedLabel).toBe('Banana');
  });

  it('should return placeholder when no value is selected', () => {
    component.options = [{ label: 'Apple', value: 'apple' }];
    component.selectedValue = null;
    expect(component.selectedLabel).toBe('Seleccionar...');
  });

  it('should implement ControlValueAccessor writeValue', () => {
    component.writeValue('test-value');
    expect(component.selectedValue).toBe('test-value');
  });

  it('should implement ControlValueAccessor registerOnChange', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);
    const option: ComboboxOption = { label: 'Option 1', value: 'opt1' };
    component.selectOption(option);
    expect(fn).toHaveBeenCalledWith('opt1');
  });

  it('should implement ControlValueAccessor registerOnTouched', () => {
    const fn = jasmine.createSpy('onTouched');
    component.registerOnTouched(fn);
    component.isOpen = true;
    component.toggleDropdown();
    expect(fn).toHaveBeenCalled();
  });

  it('should implement ControlValueAccessor setDisabledState', () => {
    component.setDisabledState(true);
    expect(component.disabled).toBe(true);

    component.setDisabledState(false);
    expect(component.disabled).toBe(false);
  });

  it('should clear search term when option is selected', () => {
    component.searchTerm = 'test';
    const option: ComboboxOption = { label: 'Option 1', value: 'opt1' };
    component.selectOption(option);
    expect(component.searchTerm).toBe('');
  });
});
