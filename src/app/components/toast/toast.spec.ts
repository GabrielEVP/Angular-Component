import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';

import { ToastComponent } from './toast';

describe('ToastComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty message by default', () => {
    expect(component.message).toBe('');
  });

  it('should have empty title by default', () => {
    expect(component.title).toBe('');
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should have default position as top-right', () => {
    expect(component.position).toBe('top-right');
  });

  it('should auto dismiss by default', () => {
    expect(component.autoDismiss).toBe(true);
  });

  it('should have default duration as 3000ms', () => {
    expect(component.duration).toBe(3000);
  });

  it('should be visible by default', () => {
    expect(component.visible).toBe(true);
  });

  it('should auto dismiss after duration', fakeAsync(() => {
    component.autoDismiss = true;
    component.duration = 1000;
    component.visible = true;

    component.ngOnInit();

    tick(1000);

    expect(component.visible).toBe(false);
  }));

  it('should not auto dismiss if autoDismiss is false', fakeAsync(() => {
    component.autoDismiss = false;
    component.duration = 1000;
    component.visible = true;

    component.ngOnInit();

    tick(1000);

    expect(component.visible).toBe(true);
  }));

  it('should not auto dismiss if not visible', fakeAsync(() => {
    component.autoDismiss = true;
    component.duration = 1000;
    component.visible = false;

    component.ngOnInit();

    tick(1000);

    expect(component.visible).toBe(false);
  }));

  it('should emit dismiss event when closed', () => {
    let dismissed = false;

    component.dismiss.subscribe(() => {
      dismissed = true;
    });

    component.close();

    expect(dismissed).toBe(true);
  });

  it('should set visible to false when closed', () => {
    component.visible = true;

    component.close();

    expect(component.visible).toBe(false);
  });

  it('should clear timeout on destroy', () => {
    component.autoDismiss = true;
    component.duration = 5000;
    component.visible = true;

    component.ngOnInit();

    jest.spyOn(window, 'clearTimeout');

    component.ngOnDestroy();

    expect(window.clearTimeout).toHaveBeenCalled();
  });

  it('should apply correct variant classes for default', () => {
    component.variant = 'default';
    fixture.detectChanges();
    expect(component.toastClasses).toContain('border-ds-border');
  });

  it('should apply correct variant classes for success', () => {
    component.variant = 'success';
    fixture.detectChanges();
    expect(component.toastClasses).toContain('border-ds-success/30');
  });

  it('should apply correct variant classes for error', () => {
    component.variant = 'error';
    fixture.detectChanges();
    expect(component.toastClasses).toContain('border-ds-error/30');
  });

  it('should apply correct variant classes for warning', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    expect(component.toastClasses).toContain('border-ds-warning/30');
  });

  it('should apply correct position classes for top-right', () => {
    component.position = 'top-right';
    fixture.detectChanges();
    expect(component.positionClasses).toContain('top-4');
    expect(component.positionClasses).toContain('right-4');
  });

  it('should apply correct position classes for top-left', () => {
    component.position = 'top-left';
    fixture.detectChanges();
    expect(component.positionClasses).toContain('top-4');
    expect(component.positionClasses).toContain('left-4');
  });

  it('should apply correct position classes for bottom-right', () => {
    component.position = 'bottom-right';
    fixture.detectChanges();
    expect(component.positionClasses).toContain('bottom-4');
    expect(component.positionClasses).toContain('right-4');
  });

  it('should apply correct position classes for bottom-left', () => {
    component.position = 'bottom-left';
    fixture.detectChanges();
    expect(component.positionClasses).toContain('bottom-4');
    expect(component.positionClasses).toContain('left-4');
  });

  it('should apply correct icon classes for default variant', () => {
    component.variant = 'default';
    fixture.detectChanges();
    expect(component.iconClasses).toContain('text-ds-text-secondary');
  });

  it('should apply correct icon classes for success variant', () => {
    component.variant = 'success';
    fixture.detectChanges();
    expect(component.iconClasses).toContain('text-ds-success');
  });

  it('should apply correct icon classes for error variant', () => {
    component.variant = 'error';
    fixture.detectChanges();
    expect(component.iconClasses).toContain('text-ds-error');
  });

  it('should apply correct icon classes for warning variant', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    expect(component.iconClasses).toContain('text-ds-warning');
  });

  it('should return correct icon path for each variant', () => {
    component.variant = 'default';
    expect(component.icon).toContain(
      'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    );

    component.variant = 'success';
    expect(component.icon).toContain(
      'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
    );

    component.variant = 'error';
    expect(component.icon).toContain(
      'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
    );

    component.variant = 'warning';
    expect(component.icon).toContain(
      'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
    );
  });
});
