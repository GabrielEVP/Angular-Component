import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressBarComponent } from './progress-bar';

describe('ProgressBarComponent', () => {
  let component: ProgressBarComponent;
  let fixture: ComponentFixture<ProgressBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgressBarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProgressBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default value as 0', () => {
    expect(component.value).toBe(0);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should not show label by default', () => {
    expect(component.showLabel).toBe(false);
  });

  it('should normalize value within 0-100 range', () => {
    component.value = 150;
    expect(component.normalizedValue).toBe(100);

    component.value = -20;
    expect(component.normalizedValue).toBe(0);

    component.value = 50;
    expect(component.normalizedValue).toBe(50);
  });

  it('should apply correct size classes for small', () => {
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.containerClasses).toContain('h-1.5');
  });

  it('should apply correct size classes for medium', () => {
    component.size = 'md';
    fixture.detectChanges();
    expect(component.containerClasses).toContain('h-2.5');
  });

  it('should apply correct size classes for large', () => {
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.containerClasses).toContain('h-4');
  });

  it('should apply correct variant classes for default', () => {
    component.variant = 'default';
    fixture.detectChanges();
    expect(component.barClasses).toContain('bg-ds-text-primary');
  });

  it('should apply correct variant classes for success', () => {
    component.variant = 'success';
    fixture.detectChanges();
    expect(component.barClasses).toContain('bg-ds-success');
  });

  it('should apply correct variant classes for error', () => {
    component.variant = 'error';
    fixture.detectChanges();
    expect(component.barClasses).toContain('bg-ds-error');
  });

  it('should apply correct label classes for default variant', () => {
    component.variant = 'default';
    fixture.detectChanges();
    expect(component.labelClasses).toContain('text-ds-text-primary');
  });

  it('should apply correct label classes for success variant', () => {
    component.variant = 'success';
    fixture.detectChanges();
    expect(component.labelClasses).toContain('text-ds-success');
  });

  it('should apply correct label classes for error variant', () => {
    component.variant = 'error';
    fixture.detectChanges();
    expect(component.labelClasses).toContain('text-ds-error');
  });

  it('should return correct bar style with width', () => {
    component.value = 75;
    fixture.detectChanges();
    expect(component.barStyle.width).toBe('75%');
  });

  it('should handle 0% progress', () => {
    component.value = 0;
    fixture.detectChanges();
    expect(component.barStyle.width).toBe('0%');
  });

  it('should handle 100% progress', () => {
    component.value = 100;
    fixture.detectChanges();
    expect(component.barStyle.width).toBe('100%');
  });
});
