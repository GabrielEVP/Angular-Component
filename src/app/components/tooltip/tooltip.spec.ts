import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TooltipComponent } from './tooltip';

describe('TooltipComponent', () => {
  let component: TooltipComponent;
  let fixture: ComponentFixture<TooltipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TooltipComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TooltipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty content by default', () => {
    expect(component.content).toBe('');
  });

  it('should have default position as top', () => {
    expect(component.position).toBe('top');
  });

  it('should not be visible by default', () => {
    expect(component.isVisible).toBe(false);
  });

  it('should show tooltip when show() is called', () => {
    component.isVisible = false;

    component.show();

    expect(component.isVisible).toBe(true);
  });

  it('should hide tooltip when hide() is called', () => {
    component.isVisible = true;

    component.hide();

    expect(component.isVisible).toBe(false);
  });

  it('should apply visible classes when tooltip is visible', () => {
    component.isVisible = true;
    fixture.detectChanges();
    expect(component.tooltipClasses).toContain('opacity-100');
  });

  it('should apply hidden classes when tooltip is not visible', () => {
    component.isVisible = false;
    fixture.detectChanges();
    expect(component.tooltipClasses).toContain('opacity-0');
  });

  it('should apply correct position classes for top', () => {
    component.position = 'top';
    fixture.detectChanges();
    expect(component.tooltipPositionClasses).toContain('bottom-full');
    expect(component.tooltipPositionClasses).toContain('left-1/2');
    expect(component.tooltipPositionClasses).toContain('-translate-x-1/2');
    expect(component.tooltipPositionClasses).toContain('mb-2');
  });

  it('should apply correct position classes for bottom', () => {
    component.position = 'bottom';
    fixture.detectChanges();
    expect(component.tooltipPositionClasses).toContain('top-full');
    expect(component.tooltipPositionClasses).toContain('left-1/2');
    expect(component.tooltipPositionClasses).toContain('-translate-x-1/2');
    expect(component.tooltipPositionClasses).toContain('mt-2');
  });

  it('should apply correct position classes for left', () => {
    component.position = 'left';
    fixture.detectChanges();
    expect(component.tooltipPositionClasses).toContain('right-full');
    expect(component.tooltipPositionClasses).toContain('top-1/2');
    expect(component.tooltipPositionClasses).toContain('-translate-y-1/2');
    expect(component.tooltipPositionClasses).toContain('mr-2');
  });

  it('should apply correct position classes for right', () => {
    component.position = 'right';
    fixture.detectChanges();
    expect(component.tooltipPositionClasses).toContain('left-full');
    expect(component.tooltipPositionClasses).toContain('top-1/2');
    expect(component.tooltipPositionClasses).toContain('-translate-y-1/2');
    expect(component.tooltipPositionClasses).toContain('ml-2');
  });

  it('should apply correct arrow classes for top position', () => {
    component.position = 'top';
    fixture.detectChanges();
    expect(component.arrowClasses).toContain('top-full');
    expect(component.arrowClasses).toContain('left-1/2');
    expect(component.arrowClasses).toContain('-translate-x-1/2');
    expect(component.arrowClasses).toContain('-mt-1');
  });

  it('should apply correct arrow classes for bottom position', () => {
    component.position = 'bottom';
    fixture.detectChanges();
    expect(component.arrowClasses).toContain('bottom-full');
    expect(component.arrowClasses).toContain('left-1/2');
    expect(component.arrowClasses).toContain('-translate-x-1/2');
    expect(component.arrowClasses).toContain('-mb-1');
  });

  it('should apply correct arrow classes for left position', () => {
    component.position = 'left';
    fixture.detectChanges();
    expect(component.arrowClasses).toContain('left-full');
    expect(component.arrowClasses).toContain('top-1/2');
    expect(component.arrowClasses).toContain('-translate-y-1/2');
    expect(component.arrowClasses).toContain('-ml-1');
  });

  it('should apply correct arrow classes for right position', () => {
    component.position = 'right';
    fixture.detectChanges();
    expect(component.arrowClasses).toContain('right-full');
    expect(component.arrowClasses).toContain('top-1/2');
    expect(component.arrowClasses).toContain('-translate-y-1/2');
    expect(component.arrowClasses).toContain('-mr-1');
  });
});
