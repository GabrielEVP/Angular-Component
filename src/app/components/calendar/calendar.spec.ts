import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalendarComponent } from './calendar';

describe('CalendarComponent', () => {
  let component: CalendarComponent;
  let fixture: ComponentFixture<CalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should initialize with current month and year', () => {
      const today = new Date();
      expect(component.currentMonth).toBe(today.getMonth());
      expect(component.currentYear).toBe(today.getFullYear());
    });

    it('should not have a selected date by default', () => {
      expect(component.selectedDate).toBeNull();
    });

    it('should initialize calendar days array', () => {
      expect(component.calendarDays).toBeDefined();
      expect(component.calendarDays.length).toBeGreaterThan(0);
    });
  });

  describe('Month Navigation', () => {
    it('should navigate to previous month', () => {
      const initialMonth = component.currentMonth;
      const initialYear = component.currentYear;

      component.previousMonth();
      fixture.detectChanges();

      if (initialMonth === 0) {
        expect(component.currentMonth).toBe(11);
        expect(component.currentYear).toBe(initialYear - 1);
      } else {
        expect(component.currentMonth).toBe(initialMonth - 1);
        expect(component.currentYear).toBe(initialYear);
      }
    });

    it('should navigate to next month', () => {
      const initialMonth = component.currentMonth;
      const initialYear = component.currentYear;

      component.nextMonth();
      fixture.detectChanges();

      if (initialMonth === 11) {
        expect(component.currentMonth).toBe(0);
        expect(component.currentYear).toBe(initialYear + 1);
      } else {
        expect(component.currentMonth).toBe(initialMonth + 1);
        expect(component.currentYear).toBe(initialYear);
      }
    });

    it('should wrap to December when going back from January', () => {
      component.currentMonth = 0;
      component.currentYear = 2024;

      component.previousMonth();

      expect(component.currentMonth).toBe(11);
      expect(component.currentYear).toBe(2023);
    });

    it('should wrap to January when going forward from December', () => {
      component.currentMonth = 11;
      component.currentYear = 2024;

      component.nextMonth();

      expect(component.currentMonth).toBe(0);
      expect(component.currentYear).toBe(2025);
    });
  });

  describe('Date Selection', () => {
    it('should select a date when clicked', () => {
      const testDate = new Date(2024, 5, 15);

      component.selectDate(testDate);

      expect(component.selectedDate).toEqual(testDate);
    });

    it('should update selected date when a different date is clicked', () => {
      const firstDate = new Date(2024, 5, 15);
      const secondDate = new Date(2024, 5, 20);

      component.selectDate(firstDate);
      expect(component.selectedDate).toEqual(firstDate);

      component.selectDate(secondDate);
      expect(component.selectedDate).toEqual(secondDate);
    });

    it('should allow selecting dates from previous month', () => {
      const prevMonthDate = new Date(2024, 4, 30);

      component.selectDate(prevMonthDate);

      expect(component.selectedDate).toEqual(prevMonthDate);
    });

    it('should allow selecting dates from next month', () => {
      const nextMonthDate = new Date(2024, 6, 1);

      component.selectDate(nextMonthDate);

      expect(component.selectedDate).toEqual(nextMonthDate);
    });
  });

  describe('Calendar Generation', () => {
    it('should generate calendar days for current month', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.generateCalendar();

      expect(component.calendarDays.length).toBeGreaterThan(0);
    });

    it('should include days from previous month to fill the week', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.generateCalendar();

      const firstDay = component.calendarDays[0];
      expect(firstDay).toBeDefined();
    });

    it('should include days from next month to complete the grid', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.generateCalendar();

      const lastDay = component.calendarDays[component.calendarDays.length - 1];
      expect(lastDay).toBeDefined();
    });

    it('should mark days as current month or not', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.generateCalendar();

      const currentMonthDays = component.calendarDays.filter(
        day => day.isCurrentMonth
      );
      expect(currentMonthDays.length).toBe(30);
    });
  });

  describe('Date Helpers', () => {
    it('should correctly identify if date is today', () => {
      const today = new Date();
      expect(component.isToday(today)).toBe(true);
    });

    it('should return false for dates that are not today', () => {
      const notToday = new Date(2020, 0, 1);
      expect(component.isToday(notToday)).toBe(false);
    });

    it('should correctly identify if date is selected', () => {
      const testDate = new Date(2024, 5, 15);
      component.selectedDate = testDate;

      expect(component.isSelected(testDate)).toBe(true);
    });

    it('should return false for dates that are not selected', () => {
      const testDate = new Date(2024, 5, 15);
      const otherDate = new Date(2024, 5, 20);
      component.selectedDate = testDate;

      expect(component.isSelected(otherDate)).toBe(false);
    });

    it('should return false when no date is selected', () => {
      component.selectedDate = null;
      const testDate = new Date(2024, 5, 15);

      expect(component.isSelected(testDate)).toBe(false);
    });
  });

  describe('Month Name', () => {
    it('should return correct month name for January', () => {
      component.currentMonth = 0;
      expect(component.monthName).toBe('January');
    });

    it('should return correct month name for December', () => {
      component.currentMonth = 11;
      expect(component.monthName).toBe('December');
    });

    it('should return correct month name for June', () => {
      component.currentMonth = 5;
      expect(component.monthName).toBe('June');
    });
  });

  describe('Week Days', () => {
    it('should return array of weekday names', () => {
      const weekDays = component.weekDays;
      expect(weekDays.length).toBe(7);
      expect(weekDays[0]).toBe('Sun');
      expect(weekDays[6]).toBe('Sat');
    });
  });

  describe('DOM Rendering', () => {
    it('should render calendar header with month and year', () => {
      const header = fixture.nativeElement.querySelector('header');
      expect(header).toBeTruthy();
      expect(header.textContent).toContain(component.monthName);
      expect(header.textContent).toContain(component.currentYear.toString());
    });

    it('should render previous month button', () => {
      const prevButton = fixture.nativeElement.querySelector(
        'button[aria-label="Previous month"]'
      );
      expect(prevButton).toBeTruthy();
    });

    it('should render next month button', () => {
      const nextButton = fixture.nativeElement.querySelector(
        'button[aria-label="Next month"]'
      );
      expect(nextButton).toBeTruthy();
    });

    it('should render weekday headers', () => {
      const weekdayHeaders = fixture.nativeElement.querySelectorAll('thead th');
      expect(weekdayHeaders.length).toBe(7);
    });

    it('should render calendar days', () => {
      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      expect(dayButtons.length).toBeGreaterThan(0);
    });

    it('should apply today class to current date', () => {
      const today = new Date();
      component.currentMonth = today.getMonth();
      component.currentYear = today.getFullYear();
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const todayButton = Array.from(dayButtons).find(
        (btn: any) =>
          btn.textContent.trim() === today.getDate().toString() &&
          !btn.classList.contains('opacity-40')
      );
      expect(todayButton).toBeTruthy();
    });

    it('should apply selected class when date is selected', () => {
      const testDate = new Date(2024, 5, 15);
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.selectDate(testDate);
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const selectedButton = Array.from(dayButtons).find(
        (btn: any) =>
          btn.textContent.trim() === '15' &&
          !btn.classList.contains('opacity-40')
      );
      expect(selectedButton).toBeTruthy();
    });

    it('should apply dimmed style to dates not in current month', () => {
      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const dimmedButtons = Array.from(dayButtons).filter((btn: any) =>
        btn.classList.contains('opacity-40')
      );
      expect(dimmedButtons.length).toBeGreaterThan(0);
    });
  });

  describe('Accessibility', () => {
    it('should have role="grid" on calendar table', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.getAttribute('role')).toBe('grid');
    });

    it('should have aria-label on calendar table', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.getAttribute('aria-label')).toContain('Calendar');
    });

    it('should have role="gridcell" on date buttons', () => {
      const dayButton = fixture.nativeElement.querySelector(
        'button[role="gridcell"]'
      );
      expect(dayButton).toBeTruthy();
    });

    it('should have aria-label on navigation buttons', () => {
      const prevButton = fixture.nativeElement.querySelector(
        'button[aria-label="Previous month"]'
      );
      const nextButton = fixture.nativeElement.querySelector(
        'button[aria-label="Next month"]'
      );
      expect(prevButton).toBeTruthy();
      expect(nextButton).toBeTruthy();
    });

    it('should have aria-selected on selected date', () => {
      const testDate = new Date(2024, 5, 15);
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.selectDate(testDate);
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const selectedButton = Array.from(dayButtons).find(
        (btn: any) =>
          btn.textContent.trim() === '15' &&
          !btn.classList.contains('opacity-40')
      );
      expect(selectedButton?.getAttribute('aria-selected')).toBe('true');
    });
  });

  describe('User Interactions', () => {
    it('should call previousMonth when previous button is clicked', () => {
      jest.spyOn(component, 'previousMonth');
      const prevButton = fixture.nativeElement.querySelector(
        'button[aria-label="Previous month"]'
      );
      prevButton.click();
      expect(component.previousMonth).toHaveBeenCalled();
    });

    it('should call nextMonth when next button is clicked', () => {
      jest.spyOn(component, 'nextMonth');
      const nextButton = fixture.nativeElement.querySelector(
        'button[aria-label="Next month"]'
      );
      nextButton.click();
      expect(component.nextMonth).toHaveBeenCalled();
    });

    it('should select date when day button is clicked', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const targetButton = Array.from(dayButtons).find(
        (btn: any) =>
          btn.textContent.trim() === '15' &&
          !btn.classList.contains('opacity-40')
      ) as HTMLButtonElement;

      targetButton.click();

      expect(component.selectedDate).toBeTruthy();
      expect(component.selectedDate?.getDate()).toBe(15);
    });
  });
});
