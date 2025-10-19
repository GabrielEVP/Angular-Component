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

  describe('Year Navigation', () => {
    it('should navigate to previous year', () => {
      const initialYear = component.currentYear;
      const initialMonth = component.currentMonth;

      component.previousYear();
      fixture.detectChanges();

      expect(component.currentYear).toBe(initialYear - 1);
      expect(component.currentMonth).toBe(initialMonth);
    });

    it('should navigate to next year', () => {
      const initialYear = component.currentYear;
      const initialMonth = component.currentMonth;

      component.nextYear();
      fixture.detectChanges();

      expect(component.currentYear).toBe(initialYear + 1);
      expect(component.currentMonth).toBe(initialMonth);
    });

    it('should preserve month when navigating years', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;

      component.previousYear();
      expect(component.currentMonth).toBe(5);
      expect(component.currentYear).toBe(2023);

      component.nextYear();
      component.nextYear();
      expect(component.currentMonth).toBe(5);
      expect(component.currentYear).toBe(2025);
    });
  });

  describe('Go To Today', () => {
    it('should navigate to current month and year when goToToday is called', () => {
      const today = new Date();
      component.currentMonth = 5;
      component.currentYear = 2020;

      component.goToToday();

      expect(component.currentMonth).toBe(today.getMonth());
      expect(component.currentYear).toBe(today.getFullYear());
    });

    it('should select today when goToToday is called', () => {
      const today = new Date();
      component.currentMonth = 5;
      component.currentYear = 2020;

      component.goToToday();

      expect(component.selectedDate).toBeTruthy();
      expect(component.selectedDate?.getDate()).toBe(today.getDate());
      expect(component.selectedDate?.getMonth()).toBe(today.getMonth());
      expect(component.selectedDate?.getFullYear()).toBe(today.getFullYear());
    });

    it('should regenerate calendar when goToToday is called', () => {
      const spy = jest.spyOn(component, 'generateCalendar');
      component.goToToday();

      expect(spy).toHaveBeenCalled();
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

  describe('Today Formatted', () => {
    it('should return formatted today date', () => {
      const formatted = component.todayFormatted;
      expect(formatted).toBeTruthy();
      expect(formatted).toMatch(/[A-Z][a-z]{2} \d{1,2}, \d{4}/);
    });

    it('should include current year in formatted date', () => {
      const today = new Date();
      const formatted = component.todayFormatted;
      expect(formatted).toContain(today.getFullYear().toString());
    });
  });

  describe('Week Days', () => {
    it('should return array of weekday objects', () => {
      const weekDays = component.weekDays;
      expect(weekDays.length).toBe(7);
      expect(weekDays[0].short).toBe('Sun');
      expect(weekDays[0].full).toBe('Sunday');
      expect(weekDays[6].short).toBe('Sat');
      expect(weekDays[6].full).toBe('Saturday');
    });

    it('should have both short and full names for all weekdays', () => {
      component.weekDays.forEach(day => {
        expect(day.short).toBeTruthy();
        expect(day.full).toBeTruthy();
        expect(day.short.length).toBeLessThanOrEqual(3);
        expect(day.full.length).toBeGreaterThan(3);
      });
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

    it('should render previous year button', () => {
      const prevYearButton = fixture.nativeElement.querySelector(
        'button[aria-label="Previous year"]'
      );
      expect(prevYearButton).toBeTruthy();
    });

    it('should render next year button', () => {
      const nextYearButton = fixture.nativeElement.querySelector(
        'button[aria-label="Next year"]'
      );
      expect(nextYearButton).toBeTruthy();
    });

    it('should render today button with formatted date', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const todayBtn = Array.from<Element>(buttons).find((btn: Element) =>
        btn.textContent?.includes('Today:')
      );
      expect(todayBtn).toBeTruthy();
    });

    it('should render weekday headers with full titles', () => {
      const weekdayHeaders = fixture.nativeElement.querySelectorAll('thead th');
      expect(weekdayHeaders.length).toBe(7);
      const firstHeader = weekdayHeaders[0].querySelector('abbr');
      expect(firstHeader?.getAttribute('title')).toBeTruthy();
    });

    it('should render calendar days', () => {
      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      expect(dayButtons.length).toBeGreaterThan(0);
    });

    it('should apply today indicator dot to current date', () => {
      const today = new Date();
      component.currentMonth = today.getMonth();
      component.currentYear = today.getFullYear();
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const todayButton = Array.from<Element>(dayButtons).find(
        (btn: Element) => {
          const buttonText = btn.textContent?.trim();
          const hasIndicator = btn.querySelector('.bg-ds-primary');
          return buttonText === today.getDate().toString() && hasIndicator;
        }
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
      const selectedButton = Array.from<Element>(dayButtons).find(
        (btn: Element) => {
          const span = btn.querySelector('span');
          return (
            span?.textContent?.trim() === '15' &&
            btn.classList.contains('bg-ds-primary')
          );
        }
      );
      expect(selectedButton).toBeTruthy();
    });

    it('should apply dimmed style to dates not in current month', () => {
      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const dimmedButtons = Array.from<Element>(dayButtons).filter(
        (btn: Element) => btn.classList.contains('text-ds-text-tertiary')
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
      const selectedButton = Array.from<Element>(dayButtons).find(
        (btn: Element) =>
          (btn as HTMLElement).textContent?.trim() === '15' &&
          btn.classList.contains('bg-ds-primary')
      ) as HTMLElement;
      expect(selectedButton?.getAttribute('aria-selected')).toBe('true');
    });
  });

  describe('User Interactions', () => {
    it('should call previousMonth when previous button is clicked', () => {
      const spy = jest.spyOn(component, 'previousMonth');
      const prevButton = fixture.nativeElement.querySelector(
        'button[aria-label="Previous month"]'
      );
      prevButton.click();
      expect(spy).toHaveBeenCalled();
    });

    it('should call nextMonth when next button is clicked', () => {
      const spy = jest.spyOn(component, 'nextMonth');
      const nextButton = fixture.nativeElement.querySelector(
        'button[aria-label="Next month"]'
      );
      nextButton.click();
      expect(spy).toHaveBeenCalled();
    });

    it('should call previousYear when previous year button is clicked', () => {
      const spy = jest.spyOn(component, 'previousYear');
      const prevYearButton = fixture.nativeElement.querySelector(
        'button[aria-label="Previous year"]'
      );
      prevYearButton.click();
      expect(spy).toHaveBeenCalled();
    });

    it('should call nextYear when next year button is clicked', () => {
      const spy = jest.spyOn(component, 'nextYear');
      const nextYearButton = fixture.nativeElement.querySelector(
        'button[aria-label="Next year"]'
      );
      nextYearButton.click();
      expect(spy).toHaveBeenCalled();
    });

    it('should call goToToday when today button is clicked', () => {
      const spy = jest.spyOn(component, 'goToToday');
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const todayBtn = Array.from<Element>(buttons).find((btn: Element) =>
        btn.textContent?.includes('Today:')
      );
      (todayBtn as HTMLElement).click();
      expect(spy).toHaveBeenCalled();
    });

    it('should select date when day button is clicked', () => {
      component.currentMonth = 5;
      component.currentYear = 2024;
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const targetButton = Array.from<Element>(dayButtons).find(
        (btn: Element) => {
          const span = btn.querySelector('span');
          return (
            span?.textContent?.trim() === '15' &&
            btn.classList.contains('text-ds-text-primary')
          );
        }
      );

      (targetButton as HTMLElement).click();

      expect(component.selectedDate).toBeTruthy();
      expect(component.selectedDate?.getDate()).toBe(15);
    });
  });

  describe('Inputs', () => {
    it('should have disableOtherMonthDays input with default value false', () => {
      expect(component.disableOtherMonthDays).toBe(false);
    });

    it('should accept disableOtherMonthDays input', () => {
      component.disableOtherMonthDays = true;
      fixture.detectChanges();
      expect(component.disableOtherMonthDays).toBe(true);
    });

    it('should disable other month day buttons when disableOtherMonthDays is true', () => {
      component.disableOtherMonthDays = true;
      component.generateCalendar();
      fixture.detectChanges();

      const dayButtons = fixture.nativeElement.querySelectorAll(
        'button[role="gridcell"]'
      );
      const otherMonthButtons = Array.from<Element>(dayButtons).filter(
        (btn: Element) => btn.classList.contains('text-ds-text-tertiary')
      );

      otherMonthButtons.forEach((btn: Element) => {
        expect((btn as HTMLButtonElement).disabled).toBe(true);
      });
    });
  });
});
