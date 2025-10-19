import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoaderComponent } from './loader';

describe('LoaderComponent', () => {
  let component: LoaderComponent;
  let fixture: ComponentFixture<LoaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoaderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default variant as spinner', () => {
    expect(component.variant).toBe('spinner');
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should have default color as black', () => {
    expect(component.color).toBe('black');
  });

  it('should apply correct color classes for black', () => {
    component.color = 'black';
    fixture.detectChanges();
    expect(component.loaderClasses).toContain('text-ds-text-primary');
  });

  it('should apply correct color classes for gray', () => {
    component.color = 'gray';
    fixture.detectChanges();
    expect(component.loaderClasses).toContain('text-ds-text-secondary');
  });

  it('should return correct spinner size for sm', () => {
    component.size = 'sm';
    expect(component.spinnerSize).toBe('w-4 h-4');
  });

  it('should return correct spinner size for md', () => {
    component.size = 'md';
    expect(component.spinnerSize).toBe('w-8 h-8');
  });

  it('should return correct spinner size for lg', () => {
    component.size = 'lg';
    expect(component.spinnerSize).toBe('w-12 h-12');
  });

  it('should return correct dot size for sm', () => {
    component.size = 'sm';
    expect(component.dotSize).toBe('w-1.5 h-1.5');
  });

  it('should return correct dot size for md', () => {
    component.size = 'md';
    expect(component.dotSize).toBe('w-2.5 h-2.5');
  });

  it('should return correct dot size for lg', () => {
    component.size = 'lg';
    expect(component.dotSize).toBe('w-4 h-4');
  });

  it('should return correct bar size for sm', () => {
    component.size = 'sm';
    expect(component.barSize).toBe('w-1 h-6');
  });

  it('should return correct bar size for md', () => {
    component.size = 'md';
    expect(component.barSize).toBe('w-1.5 h-10');
  });

  it('should return correct bar size for lg', () => {
    component.size = 'lg';
    expect(component.barSize).toBe('w-2 h-14');
  });

  it('should return correct container gap for sm', () => {
    component.size = 'sm';
    expect(component.containerGap).toBe('gap-1');
  });

  it('should return correct container gap for md', () => {
    component.size = 'md';
    expect(component.containerGap).toBe('gap-1.5');
  });

  it('should return correct container gap for lg', () => {
    component.size = 'lg';
    expect(component.containerGap).toBe('gap-2');
  });
});
