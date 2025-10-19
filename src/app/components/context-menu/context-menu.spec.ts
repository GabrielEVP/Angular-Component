import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContextMenuComponent } from './context-menu';

describe('ContextMenuComponent', () => {
  let component: ContextMenuComponent;
  let fixture: ComponentFixture<ContextMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContextMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContextMenuComponent);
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

      const menu = fixture.nativeElement.querySelector('[role="menu"]');
      expect(menu).toBeFalsy();
    });

    it('should render when open', () => {
      component.open = true;
      fixture.detectChanges();

      const menu = fixture.nativeElement.querySelector('[role="menu"]');
      expect(menu).toBeTruthy();
    });
  });

  describe('Position', () => {
    it('should position menu at coordinates', () => {
      component.open = true;
      component.x = 100;
      component.y = 200;
      fixture.detectChanges();

      const menu = fixture.nativeElement.querySelector('[role="menu"]');
      expect(menu.style.left).toBe('100px');
      expect(menu.style.top).toBe('200px');
    });
  });

  describe('Open/Close', () => {
    it('should open menu', () => {
      component.openMenu(100, 200);
      expect(component.open).toBe(true);
      expect(component.x).toBe(100);
      expect(component.y).toBe(200);
    });

    it('should close menu', () => {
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

  describe('Accessibility', () => {
    it('should have role menu', () => {
      component.open = true;
      fixture.detectChanges();

      const menu = fixture.nativeElement.querySelector('[role="menu"]');
      expect(menu).toBeTruthy();
    });

    it('should apply aria-label', () => {
      component.open = true;
      component.ariaLabel = 'Context menu';
      fixture.detectChanges();

      const menu = fixture.nativeElement.querySelector('[role="menu"]');
      expect(menu.getAttribute('aria-label')).toBe('Context menu');
    });
  });

  describe('Backdrop', () => {
    it('should close on backdrop click', () => {
      component.open = true;
      fixture.detectChanges();

      const backdrop = fixture.nativeElement.querySelector('.fixed.inset-0');
      backdrop.click();

      expect(component.open).toBe(false);
    });
  });
});
