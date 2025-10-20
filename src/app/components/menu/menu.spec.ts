import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuComponent, MenuItem } from './menu';

describe('MenuComponent', () => {
  let component: MenuComponent;
  let fixture: ComponentFixture<MenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty items array by default', () => {
    expect(component.items).toEqual([]);
  });

  it('should have empty activeItemId by default', () => {
    expect(component.activeItemId).toBe('');
  });

  it('should emit itemClick event when item is clicked', () => {
    const item: MenuItem = { id: 'item1', label: 'Item 1' };
    let clickedItem: MenuItem | null = null;

    component.itemClick.subscribe((item: MenuItem) => {
      clickedItem = item;
    });

    component.onItemClick(item);

    expect(clickedItem).toEqual(item);
  });

  it('should not emit itemClick event when disabled item is clicked', () => {
    const item: MenuItem = { id: 'item1', label: 'Item 1', disabled: true };
    let clicked = false;

    component.itemClick.subscribe(() => {
      clicked = true;
    });

    component.onItemClick(item);

    expect(clicked).toBe(false);
  });

  it('should not emit itemClick event when separator is clicked', () => {
    const item: MenuItem = { id: 'sep1', label: '', separator: true };
    let clicked = false;

    component.itemClick.subscribe(() => {
      clicked = true;
    });

    component.onItemClick(item);

    expect(clicked).toBe(false);
  });

  it('should set activeItemId when item is clicked', () => {
    const item: MenuItem = { id: 'item1', label: 'Item 1' };

    component.onItemClick(item);

    expect(component.activeItemId).toBe('item1');
  });

  it('should return true when checking if item is active', () => {
    component.activeItemId = 'item1';

    const item: MenuItem = { id: 'item1', label: 'Item 1' };

    expect(component.isActive(item)).toBe(true);
  });

  it('should return false when checking if item is not active', () => {
    component.activeItemId = 'item1';

    const item: MenuItem = { id: 'item2', label: 'Item 2' };

    expect(component.isActive(item)).toBe(false);
  });

  it('should apply correct classes for active item', () => {
    component.activeItemId = 'item1';
    const item: MenuItem = { id: 'item1', label: 'Item 1' };

    const classes = component.getItemClasses(item);

    expect(classes).toContain('bg-ds-bg-secondary');
    expect(classes).toContain('text-ds-text-primary');
  });

  it('should apply correct classes for inactive item', () => {
    component.activeItemId = 'item1';
    const item: MenuItem = { id: 'item2', label: 'Item 2' };

    const classes = component.getItemClasses(item);

    expect(classes).toContain('text-ds-text-primary');
    expect(classes).toContain('hover:bg-ds-bg-secondary');
  });

  it('should apply correct classes for disabled item', () => {
    const item: MenuItem = { id: 'item1', label: 'Item 1', disabled: true };

    const classes = component.getItemClasses(item);

    expect(classes).toContain('text-ds-text-tertiary');
    expect(classes).toContain('cursor-not-allowed');
  });

  it('should apply correct classes for separator', () => {
    const item: MenuItem = { id: 'sep1', label: '', separator: true };

    const classes = component.getItemClasses(item);

    expect(classes).toContain('border-t');
    expect(classes).toContain('border-ds-border');
  });
});
