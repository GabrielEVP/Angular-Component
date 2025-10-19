import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PopoverComponent } from './popover';

describe('PopoverComponent', () => {
  let component: PopoverComponent;
  let fixture: ComponentFixture<PopoverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopoverComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PopoverComponent);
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

  it('should not be open by default', () => {
    expect(component.isOpen).toBe(false);
  });

  it('should open popover when open() is called', () => {
    component.isOpen = false;

    component.open();

    expect(component.isOpen).toBe(true);
  });

  it('should close popover when close() is called', () => {
    component.isOpen = true;

    component.close();

    expect(component.isOpen).toBe(false);
  });

  it('should toggle popover state when toggle() is called', () => {
    component.isOpen = false;

    component.toggle();

    expect(component.isOpen).toBe(true);

    component.toggle();

    expect(component.isOpen).toBe(false);
  });

  it('should apply visible classes when popover is open', () => {
    component.isOpen = true;
    fixture.detectChanges();
    expect(component.popoverClasses).toContain('opacity-100');
    expect(component.popoverClasses).toContain('scale-100');
  });

  it('should apply hidden classes when popover is not open', () => {
    component.isOpen = false;
    fixture.detectChanges();
    expect(component.popoverClasses).toContain('opacity-0');
    expect(component.popoverClasses).toContain('scale-95');
    expect(component.popoverClasses).toContain('pointer-events-none');
  });

  it('should apply correct position classes for top', () => {
    component.position = 'top';
    fixture.detectChanges();
    expect(component.popoverPositionClasses).toContain('bottom-full');
    expect(component.popoverPositionClasses).toContain('left-1/2');
    expect(component.popoverPositionClasses).toContain('-translate-x-1/2');
    expect(component.popoverPositionClasses).toContain('mb-2');
  });

  it('should apply correct position classes for bottom', () => {
    component.position = 'bottom';
    fixture.detectChanges();
    expect(component.popoverPositionClasses).toContain('top-full');
    expect(component.popoverPositionClasses).toContain('left-1/2');
    expect(component.popoverPositionClasses).toContain('-translate-x-1/2');
    expect(component.popoverPositionClasses).toContain('mt-2');
  });

  it('should apply correct position classes for left', () => {
    component.position = 'left';
    fixture.detectChanges();
    expect(component.popoverPositionClasses).toContain('right-full');
    expect(component.popoverPositionClasses).toContain('top-1/2');
    expect(component.popoverPositionClasses).toContain('-translate-y-1/2');
    expect(component.popoverPositionClasses).toContain('mr-2');
  });

  it('should apply correct position classes for right', () => {
    component.position = 'right';
    fixture.detectChanges();
    expect(component.popoverPositionClasses).toContain('left-full');
    expect(component.popoverPositionClasses).toContain('top-1/2');
    expect(component.popoverPositionClasses).toContain('-translate-y-1/2');
    expect(component.popoverPositionClasses).toContain('ml-2');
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

  it('should accept custom content', () => {
    component.content = 'Custom popover content';
    fixture.detectChanges();
    expect(component.content).toBe('Custom popover content');
  });

  it('should render trigger content in ng-content slot', () => {
    const compiled = fixture.nativeElement;
    const triggerSlot = compiled.querySelector('.inline-block');
    expect(triggerSlot).toBeTruthy();
  });

  it('should close popover when handleEscape is called', () => {
    component.isOpen = true;

    component.handleEscape();

    expect(component.isOpen).toBe(false);
  });

  it('should close popover when handleOutsideClick is called', () => {
    component.isOpen = true;

    component.handleOutsideClick();

    expect(component.isOpen).toBe(false);
  });

  it('should include z-50 for proper layering', () => {
    expect(component.popoverClasses).toContain('z-50');
  });

  it('should include border classes', () => {
    expect(component.popoverClasses).toContain('border');
    expect(component.popoverClasses).toContain('border-ds-border');
  });

  it('should include background classes', () => {
    expect(component.popoverClasses).toContain('bg-ds-bg-elevated');
  });

  it('should include rounded corners', () => {
    expect(component.popoverClasses).toContain('rounded-lg');
  });

  it('should include shadow effect', () => {
    expect(component.popoverClasses).toContain('shadow-lg');
  });

  it('should include proper transition classes', () => {
    expect(component.popoverClasses).toContain('transition-all');
    expect(component.popoverClasses).toContain('duration-200');
  });

  it('should set pointer-events-none when closed', () => {
    component.isOpen = false;
    fixture.detectChanges();
    expect(component.popoverClasses).toContain('pointer-events-none');
  });

  it('should not set pointer-events-none when open', () => {
    component.isOpen = true;
    fixture.detectChanges();
    expect(component.popoverClasses).not.toContain('pointer-events-none');
  });
});
