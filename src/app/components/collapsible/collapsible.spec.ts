import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CollapsibleComponent } from './collapsible';

describe('CollapsibleComponent', () => {
  let component: CollapsibleComponent;
  let fixture: ComponentFixture<CollapsibleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollapsibleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CollapsibleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('initial state', () => {
    it('should be closed by default', () => {
      expect(component.isOpen).toBe(false);
    });

    it('should not be disabled by default', () => {
      expect(component.disabled).toBe(false);
    });

    it('should have empty title by default', () => {
      expect(component.title).toBe('');
    });

    it('should generate unique id', () => {
      expect(component.contentId).toContain('collapsible-content-');
    });
  });

  describe('open/close functionality', () => {
    it('should toggle open state when toggle is called', () => {
      expect(component.isOpen).toBe(false);
      component.toggle();
      expect(component.isOpen).toBe(true);
      component.toggle();
      expect(component.isOpen).toBe(false);
    });

    it('should not toggle when disabled', () => {
      component.disabled = true;
      component.isOpen = false;
      component.toggle();
      expect(component.isOpen).toBe(false);
    });

    it('should emit openChange event when toggled', () => {
      let emittedValue: boolean | undefined;
      component.openChange.subscribe((value: boolean) => {
        emittedValue = value;
      });

      component.toggle();
      expect(emittedValue).toBe(true);

      component.toggle();
      expect(emittedValue).toBe(false);
    });

    it('should not emit openChange event when disabled', () => {
      let emitted = false;
      component.openChange.subscribe(() => {
        emitted = true;
      });

      component.disabled = true;
      component.toggle();
      expect(emitted).toBe(false);
    });

    it('should open when isOpen is set to true', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      expect(content).toBeTruthy();
    });

    it('should close when isOpen is set to false', () => {
      component.isOpen = true;
      fixture.detectChanges();
      component.isOpen = false;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      expect(content).toBeFalsy();
    });
  });

  describe('template rendering', () => {
    it('should render trigger button', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button).toBeTruthy();
    });

    it('should display title in trigger button', () => {
      component.title = 'Test Title';
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.textContent).toContain('Test Title');
    });

    it('should not render content when closed', () => {
      component.isOpen = false;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      expect(content).toBeFalsy();
    });

    it('should render content when open', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      expect(content).toBeTruthy();
    });

    it('should render chevron icon', () => {
      const svg = fixture.nativeElement.querySelector('svg');
      expect(svg).toBeTruthy();
    });

    it('should rotate chevron when open', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const svg = fixture.nativeElement.querySelector('svg');
      expect(svg.classList.contains('rotate-180')).toBe(true);
    });

    it('should not rotate chevron when closed', () => {
      component.isOpen = false;
      fixture.detectChanges();
      const svg = fixture.nativeElement.querySelector('svg');
      expect(svg.classList.contains('rotate-180')).toBe(false);
    });
  });

  describe('ARIA attributes', () => {
    it('should set aria-expanded to false when closed', () => {
      component.isOpen = false;
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-expanded')).toBe('false');
    });

    it('should set aria-expanded to true when open', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-expanded')).toBe('true');
    });

    it('should set aria-controls on button', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-controls')).toBe(component.contentId);
    });

    it('should set id on content region', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      expect(content.getAttribute('id')).toBe(component.contentId);
    });

    it('should set role="region" on content', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      expect(content.getAttribute('role')).toBe('region');
    });

    it('should set aria-labelledby on content region', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      const triggerId = `${component.contentId}-trigger`;
      expect(content.getAttribute('aria-labelledby')).toBe(triggerId);
    });

    it('should set id on trigger button', () => {
      const button = fixture.nativeElement.querySelector('button');
      const expectedId = `${component.contentId}-trigger`;
      expect(button.getAttribute('id')).toBe(expectedId);
    });
  });

  describe('disabled state', () => {
    it('should disable button when disabled is true', () => {
      component.disabled = true;
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.disabled).toBe(true);
    });

    it('should not disable button when disabled is false', () => {
      component.disabled = false;
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.disabled).toBe(false);
    });

    it('should apply disabled classes when disabled', () => {
      component.disabled = true;
      const classes = component.triggerClasses;
      expect(classes).toContain('opacity-50');
      expect(classes).toContain('cursor-not-allowed');
    });
  });

  describe('CSS classes', () => {
    it('should apply base trigger classes', () => {
      const classes = component.triggerClasses;
      expect(classes).toContain('flex');
      expect(classes).toContain('items-center');
      expect(classes).toContain('justify-between');
      expect(classes).toContain('w-full');
    });

    it('should apply border classes', () => {
      const classes = component.triggerClasses;
      expect(classes).toContain('border-ds-border');
    });

    it('should apply hover classes when not disabled', () => {
      component.disabled = false;
      const classes = component.triggerClasses;
      expect(classes).toContain('hover:bg-ds-bg-secondary');
    });

    it('should apply chevron transition classes', () => {
      const classes = component.chevronClasses;
      expect(classes).toContain('transition-transform');
      expect(classes).toContain('duration-200');
    });

    it('should apply content wrapper classes', () => {
      const classes = component.contentClasses;
      expect(classes).toContain('overflow-hidden');
      expect(classes).toContain('transition-all');
    });
  });

  describe('user interaction', () => {
    it('should toggle when button is clicked', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(component.isOpen).toBe(false);
      button.click();
      expect(component.isOpen).toBe(true);
      button.click();
      expect(component.isOpen).toBe(false);
    });

    it('should not toggle when disabled button is clicked', () => {
      component.disabled = true;
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(component.isOpen).toBe(false);
      button.click();
      expect(component.isOpen).toBe(false);
    });
  });

  describe('content projection', () => {
    it('should project ng-content when open', () => {
      component.isOpen = true;
      fixture.detectChanges();
      const content = fixture.nativeElement.querySelector('[role="region"]');
      const article = content.querySelector('article');
      expect(article).toBeTruthy();
    });
  });

  describe('edge cases', () => {
    it('should handle rapid toggling', () => {
      component.toggle();
      component.toggle();
      component.toggle();
      expect(component.isOpen).toBe(true);
    });

    it('should handle setting isOpen directly', () => {
      component.isOpen = true;
      expect(component.isOpen).toBe(true);
      component.isOpen = false;
      expect(component.isOpen).toBe(false);
    });

    it('should maintain state when disabled is toggled', () => {
      component.isOpen = true;
      component.disabled = true;
      expect(component.isOpen).toBe(true);
      component.disabled = false;
      expect(component.isOpen).toBe(true);
    });

    it('should handle empty title', () => {
      component.title = '';
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button).toBeTruthy();
    });

    it('should handle long title text', () => {
      component.title =
        'This is a very long title that should still work correctly in the collapsible component';
      fixture.detectChanges();
      const button = fixture.nativeElement.querySelector('button');
      expect(button.textContent).toContain(component.title);
    });
  });

  describe('semantic HTML', () => {
    it('should use section element as container', () => {
      const section = fixture.nativeElement.querySelector('section');
      expect(section).toBeTruthy();
    });

    it('should use button element for trigger', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button.tagName).toBe('BUTTON');
    });

    it('should use header element for title wrapper', () => {
      const header = fixture.nativeElement.querySelector('header');
      expect(header).toBeTruthy();
    });
  });
});
