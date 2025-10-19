import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertComponent } from './alert';

describe('AlertComponent', () => {
  let component: AlertComponent;
  let fixture: ComponentFixture<AlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should not be dismissed by default', () => {
    expect(component.dismissed).toBe(false);
  });

  it('should have icon enabled by default', () => {
    expect(component.icon).toBe(true);
  });

  it('should not be dismissible by default', () => {
    expect(component.dismissible).toBe(false);
  });

  it('should render title when provided', () => {
    component.title = 'Test Alert';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h3')?.textContent).toContain('Test Alert');
  });

  it('should render message when provided', () => {
    component.message = 'Test message';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('p')?.textContent).toContain('Test message');
  });

  it('should apply correct classes for default variant', () => {
    component.variant = 'default';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-ds-bg-secondary');
    expect(component.alertClasses).toContain('border-ds-border');
  });

  it('should apply correct classes for error variant', () => {
    component.variant = 'error';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-ds-error/10');
    expect(component.alertClasses).toContain('border-ds-error/30');
  });

  it('should apply correct classes for warning variant', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-ds-warning/10');
    expect(component.alertClasses).toContain('border-ds-warning/30');
  });

  it('should apply correct classes for success variant', () => {
    component.variant = 'success';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-ds-success/10');
    expect(component.alertClasses).toContain('border-ds-success/30');
  });

  it('should show dismiss button when dismissible is true', () => {
    component.dismissible = true;
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
  });

  it('should hide alert when dismissed', () => {
    component.dismiss();
    fixture.detectChanges();
    const alert = fixture.nativeElement.querySelector('div');
    expect(alert).toBeFalsy();
  });

  it('should hide icon when icon is false', () => {
    component.icon = false;
    fixture.detectChanges();
    const icon = fixture.nativeElement.querySelector('svg');
    expect(icon).toBeFalsy();
  });

  it('should show correct icon color for error variant', () => {
    component.variant = 'error';
    expect(component.iconColor).toBe('text-ds-error');
  });

  it('should show correct icon color for warning variant', () => {
    component.variant = 'warning';
    expect(component.iconColor).toBe('text-ds-warning');
  });

  it('should show correct icon color for success variant', () => {
    component.variant = 'success';
    expect(component.iconColor).toBe('text-ds-success');
  });

  it('should show correct icon color for default variant', () => {
    component.variant = 'default';
    expect(component.iconColor).toBe('text-ds-text-secondary');
  });
});
