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
    expect(component.alertClasses).toContain('bg-gray-50');
    expect(component.alertClasses).toContain('border-gray-300');
  });

  it('should apply correct classes for error variant', () => {
    component.variant = 'error';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-red-50');
    expect(component.alertClasses).toContain('border-red-300');
  });

  it('should apply correct classes for warning variant', () => {
    component.variant = 'warning';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-yellow-50');
    expect(component.alertClasses).toContain('border-yellow-300');
  });

  it('should apply correct classes for success variant', () => {
    component.variant = 'success';
    fixture.detectChanges();
    expect(component.alertClasses).toContain('bg-green-50');
    expect(component.alertClasses).toContain('border-green-300');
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
    expect(component.iconColor).toBe('text-red-600');
  });

  it('should show correct icon color for warning variant', () => {
    component.variant = 'warning';
    expect(component.iconColor).toBe('text-yellow-600');
  });

  it('should show correct icon color for success variant', () => {
    component.variant = 'success';
    expect(component.iconColor).toBe('text-green-600');
  });

  it('should show correct icon color for default variant', () => {
    component.variant = 'default';
    expect(component.iconColor).toBe('text-gray-600');
  });
});
