import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SheetComponent } from './sheet';

describe('SheetComponent', () => {
  let component: SheetComponent;
  let fixture: ComponentFixture<SheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SheetComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should not render when closed', () => {
      component.open = false;
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet).toBeFalsy();
    });

    it('should render when open', () => {
      component.open = true;
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet).toBeTruthy();
    });
  });

  describe('Position', () => {
    it('should position sheet on right by default', () => {
      component.open = true;
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.className).toContain('right-0');
    });

    it('should position sheet on left', () => {
      component.open = true;
      component.side = 'left';
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.className).toContain('left-0');
    });

    it('should position sheet on top', () => {
      component.open = true;
      component.side = 'top';
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.className).toContain('top-0');
    });

    it('should position sheet on bottom', () => {
      component.open = true;
      component.side = 'bottom';
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.className).toContain('bottom-0');
    });
  });

  describe('Size', () => {
    it('should apply custom width for right/left sheets', () => {
      component.open = true;
      component.side = 'right';
      component.size = '500px';
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.style.width).toBe('500px');
    });

    it('should apply custom height for top/bottom sheets', () => {
      component.open = true;
      component.side = 'top';
      component.size = '300px';
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.style.height).toBe('300px');
    });
  });

  describe('Open/Close', () => {
    it('should close sheet', () => {
      component.open = true;
      component.close();
      expect(component.open).toBe(false);
    });

    it('should emit openChange', () => {
      const spy = jest.spyOn(component.openChange, 'emit');
      component.close();
      expect(spy).toHaveBeenCalledWith(false);
    });

    it('should emit closed event', () => {
      const spy = jest.spyOn(component.closed, 'emit');
      component.close();
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Backdrop', () => {
    it('should close on backdrop click by default', () => {
      component.open = true;
      component.closeOnBackdropClick = true;
      fixture.detectChanges();

      const backdrop = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      backdrop.click();

      expect(component.open).toBe(false);
    });

    it('should not close on backdrop click when disabled', () => {
      component.open = true;
      component.closeOnBackdropClick = false;
      fixture.detectChanges();

      const backdrop = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      backdrop.click();

      expect(component.open).toBe(true);
    });
  });

  describe('Accessibility', () => {
    it('should have role dialog', () => {
      component.open = true;
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet).toBeTruthy();
    });

    it('should have aria-modal', () => {
      component.open = true;
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.getAttribute('aria-modal')).toBe('true');
    });

    it('should apply aria-label', () => {
      component.open = true;
      component.ariaLabel = 'Settings sheet';
      fixture.detectChanges();

      const sheet = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(sheet.getAttribute('aria-label')).toBe('Settings sheet');
    });
  });

  describe('Close Button', () => {
    it('should show close button by default', () => {
      component.open = true;
      fixture.detectChanges();

      const closeBtn = fixture.nativeElement.querySelector(
        'button[aria-label="Close"]'
      );
      expect(closeBtn).toBeTruthy();
    });

    it('should hide close button', () => {
      component.open = true;
      component.showClose = false;
      fixture.detectChanges();

      const closeBtn = fixture.nativeElement.querySelector(
        'button[aria-label="Close"]'
      );
      expect(closeBtn).toBeFalsy();
    });
  });

  describe('Body Scroll', () => {
    it('should prevent body scroll when open', () => {
      component.open = true;
      component.preventBodyScroll = true;
      component.ngOnChanges({
        open: {
          currentValue: true,
          previousValue: false,
          firstChange: false,
          isFirstChange: () => false,
        },
      });

      expect(document.body.style.overflow).toBe('hidden');
    });

    it('should restore body scroll when closed', () => {
      component.open = false;
      component.preventBodyScroll = true;
      component.ngOnChanges({
        open: {
          currentValue: false,
          previousValue: true,
          firstChange: false,
          isFirstChange: () => false,
        },
      });

      expect(document.body.style.overflow).toBe('');
    });
  });
});
