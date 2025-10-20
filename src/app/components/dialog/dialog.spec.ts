import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DialogComponent } from './dialog';

describe('DialogComponent', () => {
  let component: DialogComponent;
  let fixture: ComponentFixture<DialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DialogComponent);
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

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog).toBeFalsy();
    });

    it('should render when open', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog).toBeTruthy();
    });

    it('should render backdrop', () => {
      component.open = true;
      fixture.detectChanges();

      const backdrop = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      expect(backdrop).toBeTruthy();
    });

    it('should render close button when enabled', () => {
      component.open = true;
      component.showClose = true;
      fixture.detectChanges();

      const closeButton = fixture.nativeElement.querySelector(
        'button[aria-label="Close dialog"]'
      );
      expect(closeButton).toBeTruthy();
    });

    it('should not render close button when disabled', () => {
      component.open = true;
      component.showClose = false;
      fixture.detectChanges();

      const closeButton = fixture.nativeElement.querySelector(
        'button[aria-label="Close dialog"]'
      );
      expect(closeButton).toBeFalsy();
    });
  });

  describe('Open/Close', () => {
    it('should emit openChange on close', () => {
      const spy = jest.spyOn(component.openChange, 'emit');
      component.open = true;
      component.close();

      expect(spy).toHaveBeenCalledWith(false);
    });

    it('should close on backdrop click', () => {
      component.open = true;
      component.closeOnBackdropClick = true;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div.fixed');
      const clickEvent = new MouseEvent('click', { bubbles: true });
      Object.defineProperty(clickEvent, 'target', {
        value: container,
        enumerable: true,
      });
      Object.defineProperty(clickEvent, 'currentTarget', {
        value: container,
        enumerable: true,
      });
      container.dispatchEvent(clickEvent);
      fixture.detectChanges();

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
      fixture.detectChanges();

      expect(component.open).toBe(true);
    });

    it('should close on close button click', () => {
      component.open = true;
      component.showClose = true;
      fixture.detectChanges();

      const closeButton = fixture.nativeElement.querySelector(
        'button[aria-label="Close dialog"]'
      );
      closeButton.click();
      fixture.detectChanges();

      expect(component.open).toBe(false);
    });

    it('should close on Escape key', () => {
      component.open = true;
      component.closeOnEscape = true;
      fixture.detectChanges();

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeyDown(event);

      expect(component.open).toBe(false);
    });

    it('should not close on Escape when disabled', () => {
      component.open = true;
      component.closeOnEscape = false;
      fixture.detectChanges();

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeyDown(event);

      expect(component.open).toBe(true);
    });
  });

  describe('Size Variants', () => {
    it('should apply small size', () => {
      component.open = true;
      component.size = 'sm';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.className).toContain('max-w-sm');
    });

    it('should apply medium size by default', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.className).toContain('max-w-md');
    });

    it('should apply large size', () => {
      component.open = true;
      component.size = 'lg';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.className).toContain('max-w-lg');
    });

    it('should apply extra large size', () => {
      component.open = true;
      component.size = 'xl';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.className).toContain('max-w-xl');
    });

    it('should apply full size', () => {
      component.open = true;
      component.size = 'full';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.className).toContain('max-w-7xl');
    });
  });

  describe('Position', () => {
    it('should apply center position by default', () => {
      component.open = true;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector(
        '.fixed.inset-0.z-50'
      );
      expect(container.className).toContain('items-center');
    });

    it('should apply top position', () => {
      component.open = true;
      component.position = 'top';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector(
        '.fixed.inset-0.z-50'
      );
      expect(container.className).toContain('items-start');
    });

    it('should apply bottom position', () => {
      component.open = true;
      component.position = 'bottom';
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector(
        '.fixed.inset-0.z-50'
      );
      expect(container.className).toContain('items-end');
    });
  });

  describe('Accessibility', () => {
    it('should have role dialog', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog).toBeTruthy();
    });

    it('should have aria-modal', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.getAttribute('aria-modal')).toBe('true');
    });

    it('should apply aria-labelledby', () => {
      component.open = true;
      component.ariaLabelledBy = 'dialog-title';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.getAttribute('aria-labelledby')).toBe('dialog-title');
    });

    it('should apply aria-describedby', () => {
      component.open = true;
      component.ariaDescribedBy = 'dialog-description';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.getAttribute('aria-describedby')).toBe(
        'dialog-description'
      );
    });
  });

  describe('Content Projection', () => {
    it('should project content', () => {
      component.open = true;
      fixture.detectChanges();

      const content = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(content).toBeTruthy();
    });
  });

  describe('Backdrop', () => {
    it('should apply default backdrop opacity', () => {
      component.open = true;
      fixture.detectChanges();

      const backdrop = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      expect(backdrop.className).toContain('bg-opacity-50');
    });

    it('should apply custom backdrop opacity', () => {
      component.open = true;
      component.backdropOpacity = 75;
      fixture.detectChanges();

      const backdrop = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      expect(backdrop.className).toContain('bg-opacity-75');
    });
  });

  describe('Animation', () => {
    it('should apply transition classes', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.className).toContain('transition-all');
    });
  });

  describe('Events', () => {
    it('should emit closed event', () => {
      const spy = jest.spyOn(component.closed, 'emit');
      component.close();

      expect(spy).toHaveBeenCalled();
    });

    it('should emit backdropClick event', () => {
      const spy = jest.spyOn(component.backdropClick, 'emit');
      component.open = true;
      fixture.detectChanges();

      const container = fixture.nativeElement.querySelector('div.fixed');
      const clickEvent = new MouseEvent('click', { bubbles: true });
      Object.defineProperty(clickEvent, 'target', {
        value: container,
        enumerable: true,
      });
      Object.defineProperty(clickEvent, 'currentTarget', {
        value: container,
        enumerable: true,
      });
      container.dispatchEvent(clickEvent);

      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Prevent Body Scroll', () => {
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
