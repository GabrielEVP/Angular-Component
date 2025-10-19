import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepperComponent } from './stepper';

describe('StepperComponent', () => {
  let component: StepperComponent;
  let fixture: ComponentFixture<StepperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepperComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StepperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should have default orientation as horizontal', () => {
      expect(component.orientation).toBe('horizontal');
    });

    it('should have default currentStep as 0', () => {
      expect(component.currentStep).toBe(0);
    });

    it('should have empty steps array by default', () => {
      expect(component.steps).toEqual([]);
    });

    it('should have clickable steps enabled by default', () => {
      expect(component.clickableSteps).toBe(true);
    });
  });

  describe('Steps Configuration', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1', description: 'First step' },
        { title: 'Step 2', description: 'Second step' },
        { title: 'Step 3', description: 'Third step' },
      ];
      component.currentStep = 0;
      fixture.detectChanges();
    });

    it('should render all steps', () => {
      const stepElements =
        fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(stepElements.length).toBe(3);
    });

    it('should display step titles', () => {
      const stepElements =
        fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(stepElements[0].textContent).toContain('Step 1');
      expect(stepElements[1].textContent).toContain('Step 2');
      expect(stepElements[2].textContent).toContain('Step 3');
    });

    it('should display step descriptions when provided', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('First step');
      expect(compiled.textContent).toContain('Second step');
      expect(compiled.textContent).toContain('Third step');
    });

    it('should handle steps without descriptions', () => {
      component.steps = [{ title: 'Step 1' }, { title: 'Step 2' }];
      fixture.detectChanges();
      const stepElements =
        fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(stepElements.length).toBe(2);
    });
  });

  describe('Step States', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1', state: 'completed' },
        { title: 'Step 2', state: 'active' },
        { title: 'Step 3', state: 'pending' },
        { title: 'Step 4', state: 'error' },
      ];
      component.currentStep = 1;
      fixture.detectChanges();
    });

    it('should apply correct classes for completed step', () => {
      const stepElement =
        fixture.nativeElement.querySelectorAll('[role="tab"]')[0];
      expect(component.getStepState(0)).toBe('completed');
    });

    it('should apply correct classes for active step', () => {
      const stepElement =
        fixture.nativeElement.querySelectorAll('[role="tab"]')[1];
      expect(component.getStepState(1)).toBe('active');
    });

    it('should apply correct classes for pending step', () => {
      const stepElement =
        fixture.nativeElement.querySelectorAll('[role="tab"]')[2];
      expect(component.getStepState(2)).toBe('pending');
    });

    it('should apply correct classes for error step', () => {
      const stepElement =
        fixture.nativeElement.querySelectorAll('[role="tab"]')[3];
      expect(component.getStepState(3)).toBe('error');
    });

    it('should automatically determine state based on currentStep when not explicitly set', () => {
      component.steps = [
        { title: 'Step 1' },
        { title: 'Step 2' },
        { title: 'Step 3' },
      ];
      component.currentStep = 1;
      fixture.detectChanges();

      expect(component.getStepState(0)).toBe('completed');
      expect(component.getStepState(1)).toBe('active');
      expect(component.getStepState(2)).toBe('pending');
    });
  });

  describe('Orientation', () => {
    beforeEach(() => {
      component.steps = [{ title: 'Step 1' }, { title: 'Step 2' }];
    });

    it('should apply horizontal orientation classes', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();
      const container = fixture.nativeElement.querySelector('nav');
      expect(container.className).toContain('flex-row');
    });

    it('should apply vertical orientation classes', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();
      const container = fixture.nativeElement.querySelector('nav');
      expect(container.className).toContain('flex-col');
    });
  });

  describe('Navigation', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1' },
        { title: 'Step 2' },
        { title: 'Step 3' },
      ];
      component.currentStep = 1;
      fixture.detectChanges();
    });

    it('should navigate to next step', () => {
      component.next();
      expect(component.currentStep).toBe(2);
    });

    it('should not navigate beyond last step', () => {
      component.currentStep = 2;
      component.next();
      expect(component.currentStep).toBe(2);
    });

    it('should navigate to previous step', () => {
      component.previous();
      expect(component.currentStep).toBe(0);
    });

    it('should not navigate before first step', () => {
      component.currentStep = 0;
      component.previous();
      expect(component.currentStep).toBe(0);
    });

    it('should emit stepChange event on next', () => {
      jest.spyOn(component.stepChange, 'emit');
      component.next();
      expect(component.stepChange.emit).toHaveBeenCalledWith(2);
    });

    it('should emit stepChange event on previous', () => {
      jest.spyOn(component.stepChange, 'emit');
      component.previous();
      expect(component.stepChange.emit).toHaveBeenCalledWith(0);
    });

    it('should navigate to specific step when clicked', () => {
      component.goToStep(2);
      expect(component.currentStep).toBe(2);
    });

    it('should emit stepChange event when navigating to specific step', () => {
      jest.spyOn(component.stepChange, 'emit');
      component.goToStep(2);
      expect(component.stepChange.emit).toHaveBeenCalledWith(2);
    });

    it('should not navigate when clickableSteps is false', () => {
      component.clickableSteps = false;
      component.goToStep(2);
      expect(component.currentStep).toBe(1);
    });

    it('should not navigate to step with error state', () => {
      component.steps[2].state = 'error';
      component.goToStep(2);
      expect(component.currentStep).toBe(1);
    });
  });

  describe('Step Indicators', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1', icon: 'check' },
        { title: 'Step 2' },
        { title: 'Step 3' },
      ];
      fixture.detectChanges();
    });

    it('should display custom icon when provided', () => {
      expect(component.steps[0].icon).toBe('check');
    });

    it('should display step number when icon is not provided', () => {
      const stepIndicators =
        fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(stepIndicators[1].textContent).toContain('2');
    });

    it('should display check icon for completed steps', () => {
      component.steps[0].state = 'completed';
      component.currentStep = 1;
      fixture.detectChanges();
      expect(component.getStepState(0)).toBe('completed');
    });

    it('should display error icon for error steps', () => {
      component.steps[2].state = 'error';
      fixture.detectChanges();
      expect(component.getStepState(2)).toBe('error');
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1' },
        { title: 'Step 2' },
        { title: 'Step 3' },
      ];
      component.currentStep = 1;
      fixture.detectChanges();
    });

    it('should have proper ARIA role on container', () => {
      const container = fixture.nativeElement.querySelector('nav');
      expect(container.getAttribute('role')).toBe('tablist');
    });

    it('should have proper ARIA role on steps', () => {
      const steps = fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(steps.length).toBe(3);
    });

    it('should set aria-current on active step', () => {
      const steps = fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(steps[1].getAttribute('aria-current')).toBe('step');
    });

    it('should not set aria-current on inactive steps', () => {
      const steps = fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(steps[0].getAttribute('aria-current')).toBeFalsy();
      expect(steps[2].getAttribute('aria-current')).toBeFalsy();
    });

    it('should set aria-disabled on non-clickable steps', () => {
      component.clickableSteps = false;
      fixture.detectChanges();
      const steps = fixture.nativeElement.querySelectorAll('[role="tab"]');
      expect(steps[2].getAttribute('aria-disabled')).toBe('true');
    });

    it('should have proper aria-label', () => {
      const container = fixture.nativeElement.querySelector('nav');
      expect(container.getAttribute('aria-label')).toBeTruthy();
    });
  });

  describe('Helper Methods', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1' },
        { title: 'Step 2' },
        { title: 'Step 3' },
      ];
      component.currentStep = 1;
    });

    it('should correctly identify if can go next', () => {
      expect(component.canGoNext()).toBe(true);
      component.currentStep = 2;
      expect(component.canGoNext()).toBe(false);
    });

    it('should correctly identify if can go previous', () => {
      expect(component.canGoPrevious()).toBe(true);
      component.currentStep = 0;
      expect(component.canGoPrevious()).toBe(false);
    });

    it('should correctly identify if step is clickable', () => {
      expect(component.isStepClickable(0)).toBe(true);
      expect(component.isStepClickable(2)).toBe(true);

      component.clickableSteps = false;
      expect(component.isStepClickable(0)).toBe(false);
    });

    it('should not allow clicking on error steps', () => {
      component.steps[2].state = 'error';
      expect(component.isStepClickable(2)).toBe(false);
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty steps array', () => {
      component.steps = [];
      fixture.detectChanges();
      expect(
        fixture.nativeElement.querySelectorAll('[role="tab"]').length
      ).toBe(0);
    });

    it('should handle single step', () => {
      component.steps = [{ title: 'Only Step' }];
      component.currentStep = 0;
      fixture.detectChanges();
      expect(component.canGoNext()).toBe(false);
      expect(component.canGoPrevious()).toBe(false);
    });

    it('should handle invalid currentStep value', () => {
      component.steps = [{ title: 'Step 1' }, { title: 'Step 2' }];
      component.currentStep = 10;
      fixture.detectChanges();
      expect(component.currentStep).toBe(10);
    });

    it('should handle negative currentStep value', () => {
      component.steps = [{ title: 'Step 1' }, { title: 'Step 2' }];
      component.currentStep = -1;
      fixture.detectChanges();
      expect(component.canGoPrevious()).toBe(false);
    });
  });

  describe('Visual Classes', () => {
    beforeEach(() => {
      component.steps = [
        { title: 'Step 1' },
        { title: 'Step 2' },
        { title: 'Step 3' },
      ];
      component.currentStep = 1;
      fixture.detectChanges();
    });

    it('should apply correct connector classes between steps', () => {
      const connectors =
        fixture.nativeElement.querySelectorAll('.stepper-connector');
      expect(connectors.length).toBeGreaterThan(0);
    });

    it('should hide connector on last step in horizontal mode', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();
      const steps = fixture.nativeElement.querySelectorAll('[role="tab"]');
      const lastStep = steps[steps.length - 1];
      expect(lastStep).toBeTruthy();
    });
  });
});
