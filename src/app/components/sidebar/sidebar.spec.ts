import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render sidebar element', () => {
      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar).toBeTruthy();
    });

    it('should render when open', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar).toBeTruthy();
    });
  });

  describe('Open/Close', () => {
    it('should toggle open state', () => {
      component.open = false;
      component.toggle();

      expect(component.open).toBe(true);

      component.toggle();
      expect(component.open).toBe(false);
    });

    it('should emit openChange on toggle', () => {
      const spy = jest.spyOn(component.openChange, 'emit');
      component.toggle();

      expect(spy).toHaveBeenCalled();
    });

    it('should close sidebar', () => {
      component.open = true;
      component.close();

      expect(component.open).toBe(false);
    });

    it('should emit closed event', () => {
      const spy = jest.spyOn(component.closed, 'emit');
      component.close();

      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Position', () => {
    it('should apply left position by default', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('left-0');
    });

    it('should apply right position', () => {
      component.open = true;
      component.position = 'right';
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('right-0');
    });
  });

  describe('Width', () => {
    it('should apply default width', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('w-64');
    });

    it('should apply custom width', () => {
      component.open = true;
      component.width = 'w-80';
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('w-80');
    });
  });

  describe('Variant', () => {
    it('should apply default variant', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('bg-ds-bg-primary');
    });

    it('should apply elevated variant', () => {
      component.open = true;
      component.variant = 'elevated';
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('bg-ds-bg-elevated');
    });
  });

  describe('Collapsible', () => {
    it('should apply collapsed width', () => {
      component.open = true;
      component.collapsed = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('w-16');
    });

    it('should expand when not collapsed', () => {
      component.open = true;
      component.collapsed = false;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('w-64');
    });

    it('should emit collapsedChange', () => {
      const spy = jest.spyOn(component.collapsedChange, 'emit');
      component.toggleCollapse();

      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Overlay Mode', () => {
    it('should render overlay when enabled', () => {
      component.open = true;
      component.overlay = true;
      fixture.detectChanges();

      const overlay = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      expect(overlay).toBeTruthy();
    });

    it('should not render overlay when disabled', () => {
      component.open = true;
      component.overlay = false;
      fixture.detectChanges();

      const overlay = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      expect(overlay).toBeFalsy();
    });

    it('should close on overlay click', () => {
      component.open = true;
      component.overlay = true;
      component.closeOnOverlayClick = true;
      fixture.detectChanges();

      const overlay = fixture.nativeElement.querySelector(
        '.fixed.inset-0.bg-black'
      );
      overlay.click();

      expect(component.open).toBe(false);
    });
  });

  describe('Accessibility', () => {
    it('should have role navigation', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar).toBeTruthy();
    });

    it('should apply aria-label', () => {
      component.open = true;
      component.ariaLabel = 'Main navigation';
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.getAttribute('aria-label')).toBe('Main navigation');
    });

    it('should apply aria-expanded', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.getAttribute('aria-expanded')).toBe('true');
    });
  });

  describe('Fixed Positioning', () => {
    it('should apply fixed positioning', () => {
      component.open = true;
      component.fixed = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('fixed');
    });

    it('should apply relative positioning', () => {
      component.open = true;
      component.fixed = false;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('relative');
    });
  });

  describe('Border', () => {
    it('should show border by default', () => {
      component.open = true;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).toContain('border-r');
    });

    it('should hide border when disabled', () => {
      component.open = true;
      component.showBorder = false;
      fixture.detectChanges();

      const sidebar = fixture.nativeElement.querySelector(
        '[role="navigation"]'
      );
      expect(sidebar.className).not.toContain('border-r');
    });
  });
});
