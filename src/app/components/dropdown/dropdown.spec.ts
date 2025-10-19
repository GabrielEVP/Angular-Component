import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropdownComponent, DropdownItem } from './dropdown';

describe('DropdownComponent', () => {
  let component: DropdownComponent;
  let fixture: ComponentFixture<DropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropdownComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty items array by default', () => {
    expect(component.items).toEqual([]);
  });

  it('should have default trigger text as Menu', () => {
    expect(component.triggerText).toBe('Menu');
  });

  it('should have default position as right', () => {
    expect(component.position).toBe('right');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should not be open by default', () => {
    expect(component.isOpen).toBe(false);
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

  it('should close dropdown when closeDropdown is called', () => {
    component.isOpen = true;
    component.closeDropdown();
    expect(component.isOpen).toBe(false);
  });

  it('should emit itemClick event when item is clicked', () => {
    let clickedItem: DropdownItem | undefined;
    component.itemClick.subscribe(item => {
      clickedItem = item;
    });

    const item: DropdownItem = { label: 'Option 1', value: 'opt1' };
    component.onItemClick(item);
    expect(clickedItem).toEqual(item);
  });

  it('should close dropdown after item is clicked', () => {
    component.isOpen = true;
    const item: DropdownItem = { label: 'Option 1', value: 'opt1' };
    component.onItemClick(item);
    expect(component.isOpen).toBe(false);
  });

  it('should not emit event when disabled item is clicked', () => {
    let clicked = false;
    component.itemClick.subscribe(() => {
      clicked = true;
    });

    const item: DropdownItem = {
      label: 'Option 1',
      value: 'opt1',
      disabled: true,
    };
    component.onItemClick(item);
    expect(clicked).toBe(false);
  });

  it('should not emit event when separator item is clicked', () => {
    let clicked = false;
    component.itemClick.subscribe(() => {
      clicked = true;
    });

    const item: DropdownItem = { label: '', separator: true };
    component.onItemClick(item);
    expect(clicked).toBe(false);
  });

  it('should return correct position classes for left position', () => {
    component.position = 'left';
    expect(component.dropdownPositionClasses).toBe('left-0');
  });

  it('should return correct position classes for right position', () => {
    component.position = 'right';
    expect(component.dropdownPositionClasses).toBe('right-0');
  });

  it('should render trigger text', () => {
    component.triggerText = 'Actions';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Actions');
  });

  it('should handle items with icons', () => {
    const items: DropdownItem[] = [
      { label: 'Edit', value: 'edit', icon: 'edit-icon' },
      { label: 'Delete', value: 'delete', icon: 'delete-icon' },
    ];
    component.items = items;
    fixture.detectChanges();

    expect(component.items[0].icon).toBe('edit-icon');
    expect(component.items[1].icon).toBe('delete-icon');
  });

  it('should handle danger items', () => {
    const items: DropdownItem[] = [
      { label: 'Delete', value: 'delete', danger: true },
    ];
    component.items = items;
    fixture.detectChanges();

    expect(component.items[0].danger).toBe(true);
  });

  it('should handle separator items', () => {
    const items: DropdownItem[] = [
      { label: 'Edit', value: 'edit' },
      { label: '', separator: true },
      { label: 'Delete', value: 'delete' },
    ];
    component.items = items;
    fixture.detectChanges();

    expect(component.items[1].separator).toBe(true);
  });

  it('should toggle dropdown when trigger is clicked', () => {
    jest.spyOn(component, 'toggleDropdown');
    const trigger = fixture.nativeElement.querySelector('button');
    trigger?.click();
    expect(component.toggleDropdown).toHaveBeenCalled();
  });

  it('should not close dropdown when disabled item in list is clicked', () => {
    component.isOpen = true;
    const item: DropdownItem = {
      label: 'Option 1',
      value: 'opt1',
      disabled: true,
    };
    component.onItemClick(item);
    expect(component.isOpen).toBe(true);
  });
});
