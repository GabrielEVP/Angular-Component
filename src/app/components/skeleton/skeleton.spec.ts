import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkeletonComponent } from './skeleton';

describe('SkeletonComponent', () => {
  let component: SkeletonComponent;
  let fixture: ComponentFixture<SkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkeletonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default variant as text', () => {
    expect(component.variant).toBe('text');
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should have empty width by default', () => {
    expect(component.width).toBe('');
  });

  it('should have empty height by default', () => {
    expect(component.height).toBe('');
  });

  it('should be animated by default', () => {
    expect(component.animated).toBe(true);
  });

  it('should apply animation classes when animated is true', () => {
    component.animated = true;
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('animate-pulse');
  });

  it('should not apply animation classes when animated is false', () => {
    component.animated = false;
    fixture.detectChanges();
    expect(component.skeletonClasses).not.toContain('animate-pulse');
  });

  it('should apply correct variant classes for text', () => {
    component.variant = 'text';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('rounded');
  });

  it('should apply correct variant classes for circle', () => {
    component.variant = 'circle';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('rounded-full');
  });

  it('should apply correct variant classes for rectangle', () => {
    component.variant = 'rectangle';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('rounded-lg');
  });

  it('should apply correct size classes for text variant small', () => {
    component.variant = 'text';
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('h-3');
  });

  it('should apply correct size classes for text variant medium', () => {
    component.variant = 'text';
    component.size = 'md';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('h-4');
  });

  it('should apply correct size classes for text variant large', () => {
    component.variant = 'text';
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('h-5');
  });

  it('should apply correct size classes for circle variant small', () => {
    component.variant = 'circle';
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('w-8');
    expect(component.skeletonClasses).toContain('h-8');
  });

  it('should apply correct size classes for circle variant medium', () => {
    component.variant = 'circle';
    component.size = 'md';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('w-12');
    expect(component.skeletonClasses).toContain('h-12');
  });

  it('should apply correct size classes for circle variant large', () => {
    component.variant = 'circle';
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('w-16');
    expect(component.skeletonClasses).toContain('h-16');
  });

  it('should apply correct size classes for rectangle variant small', () => {
    component.variant = 'rectangle';
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('w-24');
    expect(component.skeletonClasses).toContain('h-24');
  });

  it('should apply correct size classes for rectangle variant medium', () => {
    component.variant = 'rectangle';
    component.size = 'md';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('w-32');
    expect(component.skeletonClasses).toContain('h-32');
  });

  it('should apply correct size classes for rectangle variant large', () => {
    component.variant = 'rectangle';
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.skeletonClasses).toContain('w-48');
    expect(component.skeletonClasses).toContain('h-48');
  });

  it('should apply custom width when provided', () => {
    component.width = '200px';
    fixture.detectChanges();
    expect(component.customStyles['width']).toBe('200px');
  });

  it('should apply custom height when provided', () => {
    component.height = '100px';
    fixture.detectChanges();
    expect(component.customStyles['height']).toBe('100px');
  });

  it('should apply both custom width and height when provided', () => {
    component.width = '200px';
    component.height = '100px';
    fixture.detectChanges();
    expect(component.customStyles['width']).toBe('200px');
    expect(component.customStyles['height']).toBe('100px');
  });

  it('should return empty object when no custom dimensions provided', () => {
    component.width = '';
    component.height = '';
    fixture.detectChanges();
    expect(component.customStyles).toEqual({});
  });
});
