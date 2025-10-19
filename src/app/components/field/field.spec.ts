import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { FieldComponent } from './field';

@Component({
  selector: 'test-wrapper',
  standalone: true,
  imports: [FieldComponent],
  template: `
    <cashly-field
      [label]="label"
      [helperText]="helperText"
      [errorMessage]="errorMessage"
      [required]="required"
      [disabled]="disabled"
    >
      <input type="text" />
    </cashly-field>
  `,
})
class TestWrapperComponent {
  label = '';
  helperText = '';
  errorMessage = '';
  required = false;
  disabled = false;
}

describe('FieldComponent', () => {
  let component: FieldComponent;
  let fixture: ComponentFixture<FieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty label by default', () => {
    expect(component.label).toBe('');
  });

  it('should have empty helperText by default', () => {
    expect(component.helperText).toBe('');
  });

  it('should have empty errorMessage by default', () => {
    expect(component.errorMessage).toBe('');
  });

  it('should not be required by default', () => {
    expect(component.required).toBe(false);
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should render label when provided', () => {
    component.label = 'Email Address';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label).toBeTruthy();
    expect(label?.textContent?.trim()).toContain('Email Address');
  });

  it('should not render label element when label is empty', () => {
    component.label = '';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label).toBeFalsy();
  });

  it('should render helper text when provided', () => {
    component.helperText = 'Enter your email address';
    fixture.detectChanges();
    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText).toBeTruthy();
    expect(helperText?.textContent?.trim()).toBe('Enter your email address');
  });

  it('should not render helper text element when helperText is empty', () => {
    component.helperText = '';
    fixture.detectChanges();
    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText).toBeFalsy();
  });

  it('should render error message when provided', () => {
    component.errorMessage = 'This field is required';
    fixture.detectChanges();
    const errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage).toBeTruthy();
    expect(errorMessage?.textContent?.trim()).toBe('This field is required');
  });

  it('should not render error message element when errorMessage is empty', () => {
    component.errorMessage = '';
    fixture.detectChanges();
    const errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage).toBeFalsy();
  });

  it('should show required indicator when required is true', () => {
    component.label = 'Username';
    component.required = true;
    fixture.detectChanges();
    const requiredIndicator = fixture.nativeElement.querySelector(
      '[data-testid="required-indicator"]'
    );
    expect(requiredIndicator).toBeTruthy();
    expect(requiredIndicator?.textContent?.trim()).toBe('*');
  });

  it('should not show required indicator when required is false', () => {
    component.label = 'Username';
    component.required = false;
    fixture.detectChanges();
    const requiredIndicator = fixture.nativeElement.querySelector(
      '[data-testid="required-indicator"]'
    );
    expect(requiredIndicator).toBeFalsy();
  });

  it('should not show required indicator when label is empty even if required is true', () => {
    component.label = '';
    component.required = true;
    fixture.detectChanges();
    const requiredIndicator = fixture.nativeElement.querySelector(
      '[data-testid="required-indicator"]'
    );
    expect(requiredIndicator).toBeFalsy();
  });

  it('should apply disabled styling to label when disabled is true', () => {
    component.label = 'Email';
    component.disabled = true;
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.className).toContain('text-ds-text-tertiary');
  });

  it('should not apply disabled styling to label when disabled is false', () => {
    component.label = 'Email';
    component.disabled = false;
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.className).toContain('text-ds-text-primary');
    expect(label?.className).not.toContain('text-ds-text-tertiary');
  });

  it('should apply error styling to label when error message exists', () => {
    component.label = 'Email';
    component.errorMessage = 'Invalid email';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.className).toContain('text-ds-error');
  });

  it('should have correct helper text styling with secondary color', () => {
    component.helperText = 'Helper text';
    fixture.detectChanges();
    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText?.className).toContain('text-ds-text-secondary');
  });

  it('should have correct error message styling with error color', () => {
    component.errorMessage = 'Error message';
    fixture.detectChanges();
    const errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage?.className).toContain('text-ds-error');
  });

  it('should render projected content', () => {
    const testFixture = TestBed.createComponent(TestWrapperComponent);
    testFixture.detectChanges();
    const input = testFixture.nativeElement.querySelector('input');
    expect(input).toBeTruthy();
  });

  it('should maintain label-content association for accessibility', () => {
    component.label = 'Email';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label).toBeTruthy();
  });

  it('should display helper text below projected content', () => {
    const testFixture = TestBed.createComponent(TestWrapperComponent);
    const testComponent = testFixture.componentInstance;
    testComponent.helperText = 'This is helper text';
    testFixture.detectChanges();

    const container = testFixture.nativeElement;
    const helperText = container.querySelector('[data-testid="helper-text"]');
    const input = container.querySelector('input');

    expect(helperText).toBeTruthy();
    expect(input).toBeTruthy();
  });

  it('should hide helper text when error message is shown', () => {
    component.helperText = 'Helper text';
    component.errorMessage = 'Error message';
    fixture.detectChanges();

    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText).toBeFalsy();
  });

  it('should prioritize error message over helper text', () => {
    component.helperText = 'This is helper text';
    component.errorMessage = 'This is an error';
    fixture.detectChanges();

    const errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );

    expect(errorMessage).toBeTruthy();
    expect(helperText).toBeFalsy();
  });

  it('should use semantic HTML with label element', () => {
    component.label = 'Username';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.tagName.toLowerCase()).toBe('label');
  });

  it('should apply correct text size to label', () => {
    component.label = 'Email';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.className).toContain('text-sm');
  });

  it('should apply correct text size to helper text', () => {
    component.helperText = 'Helper';
    fixture.detectChanges();
    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText?.className).toContain('text-sm');
  });

  it('should apply correct text size to error message', () => {
    component.errorMessage = 'Error';
    fixture.detectChanges();
    const errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage?.className).toContain('text-sm');
  });

  it('should have medium font weight for label', () => {
    component.label = 'Email';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.className).toContain('font-medium');
  });

  it('should apply correct spacing between label and content', () => {
    component.label = 'Email';
    fixture.detectChanges();
    const label = fixture.nativeElement.querySelector('label');
    expect(label?.className).toContain('mb-1.5');
  });

  it('should apply correct spacing for helper text', () => {
    component.helperText = 'Helper';
    fixture.detectChanges();
    const helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText?.className).toContain('mt-1.5');
  });

  it('should apply correct spacing for error message', () => {
    component.errorMessage = 'Error';
    fixture.detectChanges();
    const errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage?.className).toContain('mt-1.5');
  });

  it('should have full width for field container', () => {
    const container = fixture.nativeElement.querySelector(
      '[data-testid="field-container"]'
    );
    expect(container?.className).toContain('w-full');
  });

  it('should generate unique id for field', () => {
    expect(component.fieldId).toBeTruthy();
    expect(component.fieldId).toMatch(/^field-/);
  });

  it('should generate different ids for different instances', () => {
    const fixture2 = TestBed.createComponent(FieldComponent);
    const component2 = fixture2.componentInstance;
    fixture2.detectChanges();

    expect(component.fieldId).not.toBe(component2.fieldId);
  });

  it('should return true from hasError when errorMessage is not empty', () => {
    component.errorMessage = 'Error';
    expect(component.hasError).toBe(true);
  });

  it('should return false from hasError when errorMessage is empty', () => {
    component.errorMessage = '';
    expect(component.hasError).toBe(false);
  });

  it('should return correct label classes when not disabled and no error', () => {
    component.disabled = false;
    component.errorMessage = '';
    const classes = component.labelClasses;
    expect(classes).toContain('text-ds-text-primary');
  });

  it('should return correct label classes when disabled', () => {
    component.disabled = true;
    const classes = component.labelClasses;
    expect(classes).toContain('text-ds-text-tertiary');
  });

  it('should return correct label classes when has error', () => {
    component.errorMessage = 'Error';
    const classes = component.labelClasses;
    expect(classes).toContain('text-ds-error');
  });

  it('should update label text when label input changes', () => {
    component.label = 'First Name';
    fixture.detectChanges();
    let label = fixture.nativeElement.querySelector('label');
    expect(label?.textContent).toContain('First Name');

    component.label = 'Last Name';
    fixture.detectChanges();
    label = fixture.nativeElement.querySelector('label');
    expect(label?.textContent).toContain('Last Name');
  });

  it('should update helper text when helperText input changes', () => {
    component.helperText = 'First helper';
    fixture.detectChanges();
    let helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText?.textContent?.trim()).toBe('First helper');

    component.helperText = 'Second helper';
    fixture.detectChanges();
    helperText = fixture.nativeElement.querySelector(
      '[data-testid="helper-text"]'
    );
    expect(helperText?.textContent?.trim()).toBe('Second helper');
  });

  it('should update error message when errorMessage input changes', () => {
    component.errorMessage = 'First error';
    fixture.detectChanges();
    let errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage?.textContent?.trim()).toBe('First error');

    component.errorMessage = 'Second error';
    fixture.detectChanges();
    errorMessage = fixture.nativeElement.querySelector(
      '[data-testid="error-message"]'
    );
    expect(errorMessage?.textContent?.trim()).toBe('Second error');
  });
});
