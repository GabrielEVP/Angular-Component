import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputGroupComponent } from './input-group';

describe('InputGroupComponent', () => {
  let component: InputGroupComponent;
  let fixture: ComponentFixture<InputGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty placeholder by default', () => {
    expect(component.placeholder).toBe('');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should have empty prefix by default', () => {
    expect(component.prefix).toBe('');
  });

  it('should have empty suffix by default', () => {
    expect(component.suffix).toBe('');
  });

  it('should not have prefix button by default', () => {
    expect(component.prefixButton).toBe(false);
  });

  it('should not have suffix button by default', () => {
    expect(component.suffixButton).toBe(false);
  });

  it('should have empty value by default', () => {
    expect(component.value).toBe('');
  });

  it('should apply correct size classes for small', () => {
    component.size = 'sm';
    fixture.detectChanges();
    expect(component.containerClasses).toContain('text-sm');
  });

  it('should apply correct size classes for large', () => {
    component.size = 'lg';
    fixture.detectChanges();
    expect(component.containerClasses).toContain('text-base');
  });

  it('should apply disabled classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.containerClasses).toContain('bg-ds-bg-tertiary');
    expect(component.containerClasses).toContain('cursor-not-allowed');
  });

  it('should emit valueChange event on input', () => {
    let emittedValue = '';
    component.valueChange.subscribe((value: string) => {
      emittedValue = value;
    });

    const inputElement = fixture.nativeElement.querySelector('input');
    inputElement.value = 'test value';
    inputElement.dispatchEvent(new Event('input'));

    expect(emittedValue).toBe('test value');
  });

  it('should update value on input', () => {
    const inputElement = fixture.nativeElement.querySelector('input');
    inputElement.value = 'new value';
    inputElement.dispatchEvent(new Event('input'));

    expect(component.value).toBe('new value');
  });

  it('should emit prefixButtonClick when prefix button is clicked and not disabled', () => {
    let clicked = false;
    component.prefixButtonClick.subscribe(() => {
      clicked = true;
    });

    component.onPrefixButtonClick();
    expect(clicked).toBe(true);
  });

  it('should not emit prefixButtonClick when disabled', () => {
    component.disabled = true;
    let clicked = false;
    component.prefixButtonClick.subscribe(() => {
      clicked = true;
    });

    component.onPrefixButtonClick();
    expect(clicked).toBe(false);
  });

  it('should emit suffixButtonClick when suffix button is clicked and not disabled', () => {
    let clicked = false;
    component.suffixButtonClick.subscribe(() => {
      clicked = true;
    });

    component.onSuffixButtonClick();
    expect(clicked).toBe(true);
  });

  it('should not emit suffixButtonClick when disabled', () => {
    component.disabled = true;
    let clicked = false;
    component.suffixButtonClick.subscribe(() => {
      clicked = true;
    });

    component.onSuffixButtonClick();
    expect(clicked).toBe(false);
  });

  it('should apply correct button classes when not disabled', () => {
    component.disabled = false;
    fixture.detectChanges();
    expect(component.buttonClasses).toContain('bg-ds-bg-secondary');
    expect(component.buttonClasses).toContain('text-ds-text-primary');
  });

  it('should apply correct button classes when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    expect(component.buttonClasses).toContain('bg-ds-bg-tertiary');
    expect(component.buttonClasses).toContain('cursor-not-allowed');
  });
});
