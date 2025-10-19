import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DrawerComponent } from './drawer';

describe('DrawerComponent', () => {
  let component: DrawerComponent;
  let fixture: ComponentFixture<DrawerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrawerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DrawerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have isOpen as false by default', () => {
      expect(component.isOpen).toBe(false);
    });

    it('should have default position as right', () => {
      expect(component.position).toBe('right');
    });

    it('should have empty title by default', () => {
      expect(component.title).toBe('');
    });

    it('should have showCloseButton as true by default', () => {
      expect(component.showCloseButton).toBe(true);
    });

    it('should have closeOnBackdrop as true by default', () => {
      expect(component.closeOnBackdrop).toBe(true);
    });

    it('should have closeOnEsc as true by default', () => {
      expect(component.closeOnEsc).toBe(true);
    });
  });

  describe('position classes', () => {
    it('should return correct classes for left position', () => {
      component.position = 'left';
      const classes = component.drawerClasses;
      expect(classes).toContain('left-0');
      expect(classes).toContain('top-0');
      expect(classes).toContain('h-full');
      expect(classes).toContain('w-80');
    });

    it('should return correct classes for right position', () => {
      component.position = 'right';
      const classes = component.drawerClasses;
      expect(classes).toContain('right-0');
      expect(classes).toContain('top-0');
      expect(classes).toContain('h-full');
      expect(classes).toContain('w-80');
    });

    it('should return correct classes for top position', () => {
      component.position = 'top';
      const classes = component.drawerClasses;
      expect(classes).toContain('top-0');
      expect(classes).toContain('left-0');
      expect(classes).toContain('w-full');
      expect(classes).toContain('h-80');
    });

    it('should return correct classes for bottom position', () => {
      component.position = 'bottom';
      const classes = component.drawerClasses;
      expect(classes).toContain('bottom-0');
      expect(classes).toContain('left-0');
      expect(classes).toContain('w-full');
      expect(classes).toContain('h-80');
    });
  });

  describe('animation classes', () => {
    it('should return slide-in-left animation for left position', () => {
      component.position = 'left';
      expect(component.animationClasses).toBe('animate-slide-in-left');
    });

    it('should return slide-in-right animation for right position', () => {
      component.position = 'right';
      expect(component.animationClasses).toBe('animate-slide-in-right');
    });

    it('should return slide-in-top animation for top position', () => {
      component.position = 'top';
      expect(component.animationClasses).toBe('animate-slide-in-top');
    });

    it('should return slide-in-bottom animation for bottom position', () => {
      component.position = 'bottom';
      expect(component.animationClasses).toBe('animate-slide-in-bottom');
    });
  });

  describe('close functionality', () => {
    it('should emit close event when close is called', () => {
      jest.spyOn(component.onClose, 'emit');
      component.close();
      expect(component.onClose.emit).toHaveBeenCalled();
    });

    it('should set isOpen to false when close is called', () => {
      component.isOpen = true;
      component.close();
      expect(component.isOpen).toBe(false);
    });

    it('should emit isOpenChange event when close is called', () => {
      jest.spyOn(component.isOpenChange, 'emit');
      component.close();
      expect(component.isOpenChange.emit).toHaveBeenCalledWith(false);
    });
  });

  describe('backdrop click', () => {
    it('should close drawer when backdrop is clicked and closeOnBackdrop is true', () => {
      component.isOpen = true;
      component.closeOnBackdrop = true;
      jest.spyOn(component, 'close');

      const event = new MouseEvent('click');
      Object.defineProperty(event, 'target', {
        value: document.createElement('div'),
      });
      Object.defineProperty(event, 'currentTarget', { value: event.target });

      component.handleBackdropClick(event);
      expect(component.close).toHaveBeenCalled();
    });

    it('should not close drawer when backdrop is clicked and closeOnBackdrop is false', () => {
      component.isOpen = true;
      component.closeOnBackdrop = false;
      jest.spyOn(component, 'close');

      const event = new MouseEvent('click');
      Object.defineProperty(event, 'target', {
        value: document.createElement('div'),
      });
      Object.defineProperty(event, 'currentTarget', { value: event.target });

      component.handleBackdropClick(event);
      expect(component.close).not.toHaveBeenCalled();
    });

    it('should not close when clicking on drawer content', () => {
      component.isOpen = true;
      component.closeOnBackdrop = true;
      jest.spyOn(component, 'close');

      const event = new MouseEvent('click');
      const target = document.createElement('div');
      const currentTarget = document.createElement('div');
      Object.defineProperty(event, 'target', { value: target });
      Object.defineProperty(event, 'currentTarget', { value: currentTarget });

      component.handleBackdropClick(event);
      expect(component.close).not.toHaveBeenCalled();
    });
  });

  describe('ESC key functionality', () => {
    it('should close drawer on ESC key when closeOnEsc is true', () => {
      component.isOpen = true;
      component.closeOnEsc = true;
      jest.spyOn(component, 'close');

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.handleKeyDown(event);

      expect(component.close).toHaveBeenCalled();
    });

    it('should not close drawer on ESC key when closeOnEsc is false', () => {
      component.isOpen = true;
      component.closeOnEsc = false;
      jest.spyOn(component, 'close');

      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.handleKeyDown(event);

      expect(component.close).not.toHaveBeenCalled();
    });

    it('should not close drawer on other keys', () => {
      component.isOpen = true;
      component.closeOnEsc = true;
      jest.spyOn(component, 'close');

      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      component.handleKeyDown(event);

      expect(component.close).not.toHaveBeenCalled();
    });
  });

  describe('DOM rendering', () => {
    it('should not render drawer when isOpen is false', () => {
      component.isOpen = false;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const drawer = compiled.querySelector('[role="dialog"]');
      expect(drawer).toBeFalsy();
    });

    it('should render drawer when isOpen is true', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const drawer = compiled.querySelector('[role="dialog"]');
      expect(drawer).toBeTruthy();
    });

    it('should have correct ARIA attributes', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const drawer = compiled.querySelector('[role="dialog"]');
      expect(drawer?.getAttribute('aria-modal')).toBe('true');
    });

    it('should render title when provided', () => {
      component.isOpen = true;
      component.title = 'Test Drawer';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const title = compiled.querySelector('header h2');
      expect(title?.textContent?.trim()).toBe('Test Drawer');
    });

    it('should render close button when showCloseButton is true', () => {
      component.isOpen = true;
      component.showCloseButton = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const closeButton = compiled.querySelector(
        'button[aria-label="Close drawer"]'
      );
      expect(closeButton).toBeTruthy();
    });

    it('should not render close button when showCloseButton is false', () => {
      component.isOpen = true;
      component.showCloseButton = false;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const closeButton = compiled.querySelector(
        'button[aria-label="Close drawer"]'
      );
      expect(closeButton).toBeFalsy();
    });

    it('should render backdrop overlay', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const backdrop = compiled.querySelector('.backdrop-blur-sm');
      expect(backdrop).toBeTruthy();
    });
  });

  describe('host listener', () => {
    it('should add keydown listener when component is initialized', () => {
      jest.spyOn(component, 'handleKeyDown');
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      document.dispatchEvent(event);
      expect(component.handleKeyDown).toHaveBeenCalledWith(event);
    });
  });

  describe('content projection', () => {
    it('should project content into drawer body', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const content = compiled.querySelector('section');
      expect(content).toBeTruthy();
    });
  });
});
