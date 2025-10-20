import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HoverCardComponent } from './hover-card';

describe('HoverCardComponent', () => {
  let component: HoverCardComponent;
  let fixture: ComponentFixture<HoverCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HoverCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HoverCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render trigger content', () => {
      const compiled = fixture.nativeElement;
      const trigger = compiled.querySelector('[data-trigger]');
      expect(trigger).toBeTruthy();
    });

    it('should not render card initially', () => {
      const compiled = fixture.nativeElement;
      const card = compiled.querySelector('[data-card]');
      expect(card).toBeFalsy();
    });

    it('should render card when open', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const card = compiled.querySelector('[data-card]');
      expect(card).toBeTruthy();
    });
  });

  describe('Open/Close', () => {
    it('should open on mouseenter', () => {
      jest.useFakeTimers();
      const trigger = fixture.nativeElement.querySelector('[data-trigger]');
      trigger.dispatchEvent(new MouseEvent('mouseenter'));
      jest.advanceTimersByTime(component.openDelay);
      fixture.detectChanges();
      expect(component.isOpen).toBe(true);
      jest.useRealTimers();
    });

    it('should close on mouseleave', () => {
      jest.useFakeTimers();
      component.isOpen = true;
      fixture.detectChanges();
      const trigger = fixture.nativeElement.querySelector('[data-trigger]');
      trigger.dispatchEvent(new MouseEvent('mouseleave'));
      jest.advanceTimersByTime(component.closeDelay);
      fixture.detectChanges();
      expect(component.isOpen).toBe(false);
      jest.useRealTimers();
    });

    it('should delay opening', () => {
      jest.useFakeTimers();
      component.openDelay = 500;
      component.open();
      expect(component.isOpen).toBe(false);
      jest.advanceTimersByTime(500);
      expect(component.isOpen).toBe(true);
      jest.useRealTimers();
    });

    it('should delay closing', () => {
      jest.useFakeTimers();
      component.isOpen = true;
      component.closeDelay = 300;
      component.close();
      expect(component.isOpen).toBe(true);
      jest.advanceTimersByTime(300);
      expect(component.isOpen).toBe(false);
      jest.useRealTimers();
    });
  });

  describe('Accessibility', () => {
    it('should have aria-describedby on trigger', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const trigger = fixture.nativeElement.querySelector('[data-trigger]');
      expect(trigger.getAttribute('aria-describedby')).toBe('hover-card');
    });
  });
});
