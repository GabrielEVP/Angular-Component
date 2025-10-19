import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResizableComponent } from './resizable';

describe('ResizableComponent', () => {
  let component: ResizableComponent;
  let fixture: ComponentFixture<ResizableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResizableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ResizableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render panels', () => {
      component.panels = [{ size: 50 }, { size: 50 }];
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const panels = compiled.querySelectorAll('[data-panel]');
      expect(panels.length).toBe(2);
    });

    it('should render handles', () => {
      component.panels = [{ size: 50 }, { size: 50 }];
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const handles = compiled.querySelectorAll('[data-handle]');
      expect(handles.length).toBe(1);
    });
  });

  describe('Orientation', () => {
    it('should apply horizontal orientation', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-container]');
      expect(container.classList.contains('flex-row')).toBe(true);
    });

    it('should apply vertical orientation', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-container]');
      expect(container.classList.contains('flex-col')).toBe(true);
    });
  });

  describe('Resizing', () => {
    it('should start dragging', () => {
      component.startResize(0);
      expect(component.isDragging).toBe(true);
      expect(component.activeHandleIndex).toBe(0);
    });

    it('should stop dragging', () => {
      component.isDragging = true;
      component.stopResize();
      expect(component.isDragging).toBe(false);
    });
  });

  describe('Events', () => {
    it('should emit resize event', () => {
      const spy = jest.spyOn(component.resize, 'emit');
      component.panels = [{ size: 50 }, { size: 50 }];
      component.startResize(0);
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('should have role separator on handles', () => {
      component.panels = [{ size: 50 }, { size: 50 }];
      fixture.detectChanges();
      const handle = fixture.nativeElement.querySelector('[data-handle]');
      expect(handle.getAttribute('role')).toBe('separator');
    });

    it('should have aria-valuenow on handles', () => {
      component.panels = [{ size: 50 }, { size: 50 }];
      fixture.detectChanges();
      const handle = fixture.nativeElement.querySelector('[data-handle]');
      expect(handle.getAttribute('aria-valuenow')).toBe('50');
    });
  });
});
