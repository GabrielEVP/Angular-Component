import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoDataComponent } from './no-data';

describe('NoDataComponent', () => {
  let component: NoDataComponent;
  let fixture: ComponentFixture<NoDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoDataComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NoDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default title', () => {
    expect(component.title).toBe('No hay datos');
  });

  it('should have default description', () => {
    expect(component.description).toBe(
      'No se encontraron resultados para mostrar'
    );
  });

  it('should have default icon as default', () => {
    expect(component.icon).toBe('default');
  });

  it('should have empty action text by default', () => {
    expect(component.actionText).toBe('');
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should apply correct container classes for small size', () => {
    component.size = 'sm';
    expect(component.containerClasses).toContain('py-8');
    expect(component.containerClasses).toContain('px-4');
  });

  it('should apply correct container classes for medium size', () => {
    component.size = 'md';
    expect(component.containerClasses).toContain('py-12');
    expect(component.containerClasses).toContain('px-6');
  });

  it('should apply correct container classes for large size', () => {
    component.size = 'lg';
    expect(component.containerClasses).toContain('py-16');
    expect(component.containerClasses).toContain('px-8');
  });

  it('should return correct icon size for small size', () => {
    component.size = 'sm';
    expect(component.iconSize).toBe('w-12 h-12');
  });

  it('should return correct icon size for medium size', () => {
    component.size = 'md';
    expect(component.iconSize).toBe('w-16 h-16');
  });

  it('should return correct icon size for large size', () => {
    component.size = 'lg';
    expect(component.iconSize).toBe('w-20 h-20');
  });

  it('should return correct text sizes for small size', () => {
    component.size = 'sm';
    const textSizes = component.textSizeClasses;
    expect(textSizes.title).toBe('text-base');
    expect(textSizes.description).toBe('text-sm');
  });

  it('should return correct text sizes for medium size', () => {
    component.size = 'md';
    const textSizes = component.textSizeClasses;
    expect(textSizes.title).toBe('text-lg');
    expect(textSizes.description).toBe('text-base');
  });

  it('should return correct text sizes for large size', () => {
    component.size = 'lg';
    const textSizes = component.textSizeClasses;
    expect(textSizes.title).toBe('text-xl');
    expect(textSizes.description).toBe('text-lg');
  });

  it('should render title', () => {
    component.title = 'No Results Found';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('No Results Found');
  });

  it('should render description', () => {
    component.description = 'Try adjusting your filters';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Try adjusting your filters');
  });

  it('should emit actionClick event when action is clicked', () => {
    let clicked = false;
    component.actionClick.subscribe(() => {
      clicked = true;
    });

    component.onActionClick();
    expect(clicked).toBe(true);
  });

  it('should render action button when actionText is provided', () => {
    component.actionText = 'Create New';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.textContent).toContain('Create New');
  });

  it('should not render action button when actionText is empty', () => {
    component.actionText = '';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button).toBeFalsy();
  });

  it('should handle different icon types', () => {
    component.icon = 'search';
    expect(component.icon).toBe('search');

    component.icon = 'folder';
    expect(component.icon).toBe('folder');

    component.icon = 'file';
    expect(component.icon).toBe('file');

    component.icon = 'default';
    expect(component.icon).toBe('default');
  });

  it('should update title dynamically', () => {
    component.title = 'No Items';
    fixture.detectChanges();
    let compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('No Items');

    component.title = 'Empty State';
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Empty State');
  });

  it('should call onActionClick when button is clicked', () => {
    component.actionText = 'Add Item';
    jest.spyOn(component, 'onActionClick');
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button');
    button?.click();
    expect(component.onActionClick).toHaveBeenCalled();
  });
});
