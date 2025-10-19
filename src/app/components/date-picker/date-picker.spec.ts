import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DatePickerComponent } from './date-picker';

describe('DatePickerComponent', () => {
  let component: DatePickerComponent;
  let fixture: ComponentFixture<DatePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatePickerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DatePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Value Binding', () => {
    it('should initialize with value', () => {
      const date = new Date(2024, 0, 15);
      component.value = date;
      fixture.detectChanges();
      expect(component.value).toEqual(date);
    });

    it('should format date value', () => {
      const date = new Date(2024, 0, 15);
      component.value = date;
      fixture.detectChanges();
      expect(component.formattedValue).toBe('01/15/2024');
    });

    it('should update value on selection', () => {
      const date = new Date(2024, 5, 20);
      component.selectDate(date);
      expect(component.value).toEqual(date);
    });
  });

  describe('Calendar Visibility', () => {
    it('should open calendar', () => {
      component.toggleCalendar();
      expect(component.isOpen).toBe(true);
    });

    it('should close calendar', () => {
      component.isOpen = true;
      component.closeCalendar();
      expect(component.isOpen).toBe(false);
    });

    it('should toggle calendar visibility', () => {
      component.toggleCalendar();
      expect(component.isOpen).toBe(true);
      component.toggleCalendar();
      expect(component.isOpen).toBe(false);
    });
  });

  describe('Date Validation', () => {
    it('should respect min date', () => {
      const min = new Date(2024, 0, 1);
      component.minDate = min;
      const beforeMin = new Date(2023, 11, 31);
      expect(component.isDateDisabled(beforeMin)).toBe(true);
    });

    it('should respect max date', () => {
      const max = new Date(2024, 11, 31);
      component.maxDate = max;
      const afterMax = new Date(2025, 0, 1);
      expect(component.isDateDisabled(afterMax)).toBe(true);
    });

    it('should allow dates within range', () => {
      const min = new Date(2024, 0, 1);
      const max = new Date(2024, 11, 31);
      component.minDate = min;
      component.maxDate = max;
      const validDate = new Date(2024, 5, 15);
      expect(component.isDateDisabled(validDate)).toBe(false);
    });
  });

  describe('Disabled State', () => {
    it('should not open calendar when disabled', () => {
      component.disabled = true;
      component.toggleCalendar();
      expect(component.isOpen).toBe(false);
    });

    it('should have disabled attribute', () => {
      component.disabled = true;
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.disabled).toBe(true);
    });
  });

  describe('Error State', () => {
    it('should apply error classes', () => {
      component.hasError = true;
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('border-ds-error');
    });
  });

  describe('Size Variants', () => {
    it('should apply small size', () => {
      component.size = 'sm';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('h-8');
    });

    it('should apply medium size', () => {
      component.size = 'md';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('h-10');
    });

    it('should apply large size', () => {
      component.size = 'lg';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.className).toContain('h-12');
    });
  });

  describe('Placeholder', () => {
    it('should show default placeholder', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input.placeholder).toBe('Select date');
    });

    it('should show custom placeholder', () => {
      component.placeholder = 'Pick a date';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.placeholder).toBe('Pick a date');
    });
  });

  describe('Events', () => {
    it('should emit valueChange', () => {
      const spy = jest.spyOn(component.valueChange, 'emit');
      const date = new Date(2024, 5, 15);
      component.selectDate(date);
      expect(spy).toHaveBeenCalledWith(date);
    });

    it('should emit openChange', () => {
      const spy = jest.spyOn(component.openChange, 'emit');
      component.toggleCalendar();
      expect(spy).toHaveBeenCalledWith(true);
    });
  });

  describe('Accessibility', () => {
    it('should have aria-label', () => {
      component.ariaLabel = 'Birth date';
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('aria-label')).toBe('Birth date');
    });

    it('should have aria-expanded when open', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-expanded')).toBe('true');
    });
  });
});
