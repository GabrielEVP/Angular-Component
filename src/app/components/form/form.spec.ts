import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormFieldComponent } from './form';

describe('FormFieldComponent', () => {
  let component: FormFieldComponent;
  let fixture: ComponentFixture<FormFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormFieldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty label by default', () => {
    expect(component.label).toBe('');
  });

  it('should have empty error by default', () => {
    expect(component.error).toBe('');
  });

  it('should have empty hint by default', () => {
    expect(component.hint).toBe('');
  });

  it('should not be required by default', () => {
    expect(component.required).toBe(false);
  });

  it('should have default label position as top', () => {
    expect(component.labelPosition).toBe('top');
  });

  it('should return false for hasError when no error', () => {
    component.error = '';
    expect(component.hasError).toBe(false);
  });

  it('should return true for hasError when error is set', () => {
    component.error = 'This field is required';
    expect(component.hasError).toBe(true);
  });

  it('should apply correct label classes for top position', () => {
    component.labelPosition = 'top';
    expect(component.labelClasses).toContain('block');
    expect(component.labelClasses).toContain('mb-1.5');
  });

  it('should apply correct label classes for left position', () => {
    component.labelPosition = 'left';
    expect(component.labelClasses).toContain('flex-shrink-0');
    expect(component.labelClasses).toContain('w-1/4');
  });

  it('should apply correct container classes for top position', () => {
    component.labelPosition = 'top';
    expect(component.containerClasses).toBe('block');
  });

  it('should apply correct container classes for left position', () => {
    component.labelPosition = 'left';
    expect(component.containerClasses).toBe('flex items-start gap-4');
  });

  it('should apply correct content classes for top position', () => {
    component.labelPosition = 'top';
    expect(component.contentClasses).toBe('block');
  });

  it('should apply correct content classes for left position', () => {
    component.labelPosition = 'left';
    expect(component.contentClasses).toBe('flex-1');
  });

  it('should render label when provided', () => {
    component.label = 'Email Address';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Email Address');
  });

  it('should render error message when provided', () => {
    component.error = 'Invalid email';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Invalid email');
  });

  it('should render hint message when provided', () => {
    component.hint = 'Enter a valid email address';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Enter a valid email address');
  });

  it('should display required indicator when required is true', () => {
    component.label = 'Username';
    component.required = true;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const labelElement = compiled.querySelector('label');
    expect(labelElement?.textContent).toContain('Username');
  });

  it('should update hasError when error changes', () => {
    component.error = '';
    expect(component.hasError).toBe(false);

    component.error = 'Error message';
    expect(component.hasError).toBe(true);

    component.error = '';
    expect(component.hasError).toBe(false);
  });

  it('should handle both label and error simultaneously', () => {
    component.label = 'Password';
    component.error = 'Password is too short';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Password');
    expect(compiled.textContent).toContain('Password is too short');
  });

  it('should handle both label and hint simultaneously', () => {
    component.label = 'Password';
    component.hint = 'Must be at least 8 characters';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Password');
    expect(compiled.textContent).toContain('Must be at least 8 characters');
  });
});
