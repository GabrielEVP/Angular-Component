import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RangeCalendarComponent } from './range-calendar';

describe('RangeCalendarComponent', () => {
  let component: RangeCalendarComponent;
  let fixture: ComponentFixture<RangeCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RangeCalendarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RangeCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render calendar', () => {
      const compiled = fixture.nativeElement;
      const calendar = compiled.querySelector('[data-calendar]');
      expect(calendar).toBeTruthy();
    });

    it('should render month header', () => {
      const compiled = fixture.nativeElement;
      const header = compiled.querySelector('[data-month-header]');
      expect(header).toBeTruthy();
    });

    it('should render days grid', () => {
      const compiled = fixture.nativeElement;
      const grid = compiled.querySelector('[data-days-grid]');
      expect(grid).toBeTruthy();
    });
  });

  describe('Range Selection', () => {
    it('should select start date', () => {
      const date = new Date(2024, 0, 15);
      component.selectDate(date);
      expect(component.startDate).toEqual(date);
      expect(component.endDate).toBeNull();
    });

    it('should select end date', () => {
      const start = new Date(2024, 0, 10);
      const end = new Date(2024, 0, 20);
      component.selectDate(start);
      component.selectDate(end);
      expect(component.startDate).toEqual(start);
      expect(component.endDate).toEqual(end);
    });

    it('should swap dates if end before start', () => {
      const date1 = new Date(2024, 0, 20);
      const date2 = new Date(2024, 0, 10);
      component.selectDate(date1);
      component.selectDate(date2);
      expect(component.startDate).toEqual(date2);
      expect(component.endDate).toEqual(date1);
    });

    it('should reset selection when clicking third time', () => {
      component.selectDate(new Date(2024, 0, 10));
      component.selectDate(new Date(2024, 0, 20));
      component.selectDate(new Date(2024, 0, 15));
      expect(component.startDate).toEqual(new Date(2024, 0, 15));
      expect(component.endDate).toBeNull();
    });
  });

  describe('Date Checks', () => {
    beforeEach(() => {
      component.startDate = new Date(2024, 0, 10);
      component.endDate = new Date(2024, 0, 20);
    });

    it('should identify start date', () => {
      expect(component.isStartDate(new Date(2024, 0, 10))).toBe(true);
      expect(component.isStartDate(new Date(2024, 0, 11))).toBe(false);
    });

    it('should identify end date', () => {
      expect(component.isEndDate(new Date(2024, 0, 20))).toBe(true);
      expect(component.isEndDate(new Date(2024, 0, 19))).toBe(false);
    });

    it('should identify dates in range', () => {
      expect(component.isInRange(new Date(2024, 0, 15))).toBe(true);
      expect(component.isInRange(new Date(2024, 0, 5))).toBe(false);
      expect(component.isInRange(new Date(2024, 0, 25))).toBe(false);
    });
  });

  describe('Navigation', () => {
    it('should navigate to previous month', () => {
      component.currentDate = new Date(2024, 5, 15);
      component.previousMonth();
      expect(component.currentDate.getMonth()).toBe(4);
    });

    it('should navigate to next month', () => {
      component.currentDate = new Date(2024, 5, 15);
      component.nextMonth();
      expect(component.currentDate.getMonth()).toBe(6);
    });
  });

  describe('Events', () => {
    it('should emit rangeChange when range complete', () => {
      const spy = jest.spyOn(component.rangeChange, 'emit');
      const start = new Date(2024, 0, 10);
      const end = new Date(2024, 0, 20);
      component.selectDate(start);
      component.selectDate(end);
      expect(spy).toHaveBeenCalledWith({ start, end });
    });
  });
});
