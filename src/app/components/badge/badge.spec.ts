import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BadgeComponent } from './badge';

describe('BadgeComponent', () => {
  let component: BadgeComponent;
  let fixture: ComponentFixture<BadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty text by default', () => {
    expect(component.text).toBe('');
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should not be rounded by default', () => {
    expect(component.rounded).toBe(false);
  });

  it('should not show dot by default', () => {
    expect(component.dot).toBe(false);
  });

  it('should apply correct classes for default variant', () => {
    component.variant = 'default';
    expect(component.badgeClasses).toContain('bg-ds-text-primary');
    expect(component.badgeClasses).toContain('text-ds-bg-primary');
  });

  it('should apply correct classes for secondary variant', () => {
    component.variant = 'secondary';
    expect(component.badgeClasses).toContain('bg-ds-bg-tertiary');
    expect(component.badgeClasses).toContain('text-ds-text-primary');
  });

  it('should apply correct classes for outline variant', () => {
    component.variant = 'outline';
    expect(component.badgeClasses).toContain('border');
    expect(component.badgeClasses).toContain('border-ds-border');
    expect(component.badgeClasses).toContain('text-ds-text-primary');
  });

  it('should apply correct classes for destructive variant', () => {
    component.variant = 'destructive';
    expect(component.badgeClasses).toContain('bg-ds-error');
    expect(component.badgeClasses).toContain('text-ds-primary-text');
  });

  it('should apply correct classes for success variant', () => {
    component.variant = 'success';
    expect(component.badgeClasses).toContain('bg-ds-success');
    expect(component.badgeClasses).toContain('text-ds-primary-text');
  });

  it('should apply correct classes for small size', () => {
    component.size = 'sm';
    expect(component.badgeClasses).toContain('px-2');
    expect(component.badgeClasses).toContain('py-0.5');
    expect(component.badgeClasses).toContain('text-xs');
  });

  it('should apply correct classes for medium size', () => {
    component.size = 'md';
    expect(component.badgeClasses).toContain('px-2.5');
    expect(component.badgeClasses).toContain('py-1');
    expect(component.badgeClasses).toContain('text-xs');
  });

  it('should apply correct classes for large size', () => {
    component.size = 'lg';
    expect(component.badgeClasses).toContain('px-3');
    expect(component.badgeClasses).toContain('py-1.5');
    expect(component.badgeClasses).toContain('text-sm');
  });

  it('should apply rounded-full class when rounded is true', () => {
    component.rounded = true;
    expect(component.badgeClasses).toContain('rounded-full');
  });

  it('should apply rounded-md class when rounded is false', () => {
    component.rounded = false;
    expect(component.badgeClasses).toContain('rounded-md');
  });

  it('should return correct dot size for small size', () => {
    component.size = 'sm';
    expect(component.dotSize).toBe('w-1.5 h-1.5');
  });

  it('should return correct dot size for medium size', () => {
    component.size = 'md';
    expect(component.dotSize).toBe('w-2 h-2');
  });

  it('should return correct dot size for large size', () => {
    component.size = 'lg';
    expect(component.dotSize).toBe('w-2.5 h-2.5');
  });

  it('should render badge text', () => {
    component.text = 'New';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('New');
  });

  it('should update text when text property changes', () => {
    component.text = 'Badge Text';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Badge Text');
  });

  it('should show dot when dot is true', () => {
    component.dot = true;
    fixture.detectChanges();
    const dot = fixture.nativeElement.querySelector('.rounded-full');
    expect(dot).toBeTruthy();
  });
});
