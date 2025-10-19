import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScrollAreaComponent } from './scroll-area';

describe('ScrollAreaComponent', () => {
  let component: ScrollAreaComponent;
  let fixture: ComponentFixture<ScrollAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrollAreaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ScrollAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render scroll viewport', () => {
      const compiled = fixture.nativeElement;
      const viewport = compiled.querySelector('[data-viewport]');
      expect(viewport).toBeTruthy();
    });

    it('should render content', () => {
      const compiled = fixture.nativeElement;
      const content = compiled.querySelector('[data-content]');
      expect(content).toBeTruthy();
    });
  });

  describe('Scrollbar Visibility', () => {
    it('should show scrollbar on scroll', () => {
      const compiled = fixture.nativeElement;
      const viewport = compiled.querySelector('[data-viewport]');
      viewport.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      expect(component.isScrolling).toBe(true);
    });

    it('should hide scrollbar after delay', () => {
      jest.useFakeTimers();
      component.isScrolling = true;
      component.onScroll();
      jest.advanceTimersByTime(1000);
      expect(component.isScrolling).toBe(false);
      jest.useRealTimers();
    });
  });

  describe('Orientation', () => {
    it('should apply vertical orientation', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const viewport = compiled.querySelector('[data-viewport]');
      expect(viewport.classList.contains('overflow-y-auto')).toBe(true);
    });

    it('should apply horizontal orientation', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const viewport = compiled.querySelector('[data-viewport]');
      expect(viewport.classList.contains('overflow-x-auto')).toBe(true);
    });

    it('should apply both orientations', () => {
      component.orientation = 'both';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const viewport = compiled.querySelector('[data-viewport]');
      expect(viewport.classList.contains('overflow-auto')).toBe(true);
    });
  });

  describe('Events', () => {
    it('should emit scroll event', () => {
      const spy = jest.spyOn(component.scroll, 'emit');
      const compiled = fixture.nativeElement;
      const viewport = compiled.querySelector('[data-viewport]');
      viewport.dispatchEvent(new Event('scroll'));
      expect(spy).toHaveBeenCalled();
    });
  });
});
