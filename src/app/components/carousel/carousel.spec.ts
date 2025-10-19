import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarouselComponent } from './carousel';

describe('CarouselComponent', () => {
  let component: CarouselComponent;
  let fixture: ComponentFixture<CarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CarouselComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Navigation', () => {
    beforeEach(() => {
      component.items = ['Item 1', 'Item 2', 'Item 3'];
    });

    it('should go to next slide', () => {
      component.next();
      expect(component.currentIndex).toBe(1);
    });

    it('should go to previous slide', () => {
      component.currentIndex = 1;
      component.previous();
      expect(component.currentIndex).toBe(0);
    });

    it('should go to specific slide', () => {
      component.goTo(2);
      expect(component.currentIndex).toBe(2);
    });

    it('should loop to start from end', () => {
      component.currentIndex = 2;
      component.loop = true;
      component.next();
      expect(component.currentIndex).toBe(0);
    });

    it('should loop to end from start', () => {
      component.currentIndex = 0;
      component.loop = true;
      component.previous();
      expect(component.currentIndex).toBe(2);
    });
  });

  describe('Autoplay', () => {
    beforeEach(() => {
      component.items = ['Item 1', 'Item 2', 'Item 3'];
      component.autoplay = true;
      component.interval = 100;
    });

    it('should start autoplay', () => {
      component.startAutoplay();
      expect(component.autoplayTimer).toBeDefined();
    });

    it('should stop autoplay', () => {
      component.startAutoplay();
      component.stopAutoplay();
      expect(component.autoplayTimer).toBeUndefined();
    });
  });

  describe('Events', () => {
    beforeEach(() => {
      component.items = ['Item 1', 'Item 2', 'Item 3'];
    });

    it('should emit slideChange', () => {
      const spy = jest.spyOn(component.slideChange, 'emit');
      component.next();
      expect(spy).toHaveBeenCalledWith(1);
    });
  });
});
