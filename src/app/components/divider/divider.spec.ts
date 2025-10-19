import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DividerComponent } from './divider';

describe('DividerComponent', () => {
  let component: DividerComponent;
  let fixture: ComponentFixture<DividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DividerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default orientation as horizontal', () => {
    expect(component.orientation).toBe('horizontal');
  });

  it('should have empty label by default', () => {
    expect(component.label).toBe('');
  });

  it('should have default label position as center', () => {
    expect(component.labelPosition).toBe('center');
  });

  it('should have default thickness as thin', () => {
    expect(component.thickness).toBe('thin');
  });

  it('should apply correct classes for horizontal thin divider', () => {
    component.orientation = 'horizontal';
    component.thickness = 'thin';
    expect(component.dividerClasses).toContain('bg-ds-elevated');
    expect(component.dividerClasses).toContain('h-px');
  });

  it('should apply correct classes for horizontal medium divider', () => {
    component.orientation = 'horizontal';
    component.thickness = 'medium';
    expect(component.dividerClasses).toContain('h-0.5');
  });

  it('should apply correct classes for horizontal thick divider', () => {
    component.orientation = 'horizontal';
    component.thickness = 'thick';
    expect(component.dividerClasses).toContain('h-1');
  });

  it('should apply correct classes for vertical thin divider', () => {
    component.orientation = 'vertical';
    component.thickness = 'thin';
    expect(component.dividerClasses).toContain('w-px');
  });

  it('should apply correct classes for vertical medium divider', () => {
    component.orientation = 'vertical';
    component.thickness = 'medium';
    expect(component.dividerClasses).toContain('w-0.5');
  });

  it('should apply correct classes for vertical thick divider', () => {
    component.orientation = 'vertical';
    component.thickness = 'thick';
    expect(component.dividerClasses).toContain('w-1');
  });

  it('should return correct container classes for horizontal orientation without label', () => {
    component.orientation = 'horizontal';
    component.label = '';
    expect(component.containerClasses).toBe('w-full');
  });

  it('should return correct container classes for horizontal orientation with label', () => {
    component.orientation = 'horizontal';
    component.label = 'Section';
    expect(component.containerClasses).toBe('flex items-center w-full');
  });

  it('should return correct container classes for vertical orientation', () => {
    component.orientation = 'vertical';
    expect(component.containerClasses).toBe('flex items-stretch h-full');
  });

  it('should return correct label align classes for left position', () => {
    component.labelPosition = 'left';
    expect(component.labelAlignClasses).toBe('justify-start');
  });

  it('should return correct label align classes for center position', () => {
    component.labelPosition = 'center';
    expect(component.labelAlignClasses).toBe('justify-center');
  });

  it('should return correct label align classes for right position', () => {
    component.labelPosition = 'right';
    expect(component.labelAlignClasses).toBe('justify-end');
  });

  it('should render label when provided', () => {
    component.label = 'Section Title';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Section Title');
  });

  it('should update orientation dynamically', () => {
    component.orientation = 'horizontal';
    expect(component.containerClasses).toContain('w-full');

    component.orientation = 'vertical';
    expect(component.containerClasses).toContain('h-full');
  });

  it('should update thickness dynamically', () => {
    component.orientation = 'horizontal';
    component.thickness = 'thin';
    expect(component.dividerClasses).toContain('h-px');

    component.thickness = 'thick';
    expect(component.dividerClasses).toContain('h-1');
  });
});
