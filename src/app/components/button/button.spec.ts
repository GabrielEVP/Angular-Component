import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonComponent } from './button';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render default text', () => {
    expect(component.text).toBe('Button');
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('span')?.textContent).toContain('Button');
  });

  it('should have default variant as primary', () => {
    expect(component.variant).toBe('primary');
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should not be disabled by default', () => {
    expect(component.disabled).toBe(false);
  });

  it('should not be loading by default', () => {
    expect(component.loading).toBe(false);
  });

  it('should apply correct classes for primary variant', () => {
    component.variant = 'primary';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.className).toContain('bg-black');
    expect(button?.className).toContain('text-white');
  });

  it('should apply correct classes for secondary variant', () => {
    component.variant = 'secondary';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.className).toContain('bg-gray-200');
    expect(button?.className).toContain('text-black');
  });

  it('should apply correct classes for outline variant', () => {
    component.variant = 'outline';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.className).toContain('border-black');
    expect(button?.className).toContain('text-black');
  });

  it('should apply correct classes for ghost variant', () => {
    component.variant = 'ghost';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.className).toContain('text-black');
    expect(button?.className).toContain('hover:bg-gray-100');
  });

  it('should apply correct classes for small size', () => {
    component.size = 'sm';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.className).toContain('px-3');
    expect(button?.className).toContain('py-1.5');
    expect(button?.className).toContain('text-sm');
  });

  it('should apply correct classes for large size', () => {
    component.size = 'lg';
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.className).toContain('px-6');
    expect(button?.className).toContain('py-3');
    expect(button?.className).toContain('text-base');
  });

  it('should be disabled when disabled prop is true', () => {
    component.disabled = true;
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.disabled).toBe(true);
  });

  it('should be disabled when loading is true', () => {
    component.loading = true;
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('button');
    expect(button?.disabled).toBe(true);
  });

  it('should show loading spinner when loading is true', () => {
    component.loading = true;
    fixture.detectChanges();
    const spinner = fixture.nativeElement.querySelector('svg');
    expect(spinner).toBeTruthy();
    expect(spinner?.classList.contains('animate-spin')).toBe(true);
  });

  it('should not show loading spinner when loading is false', () => {
    component.loading = false;
    fixture.detectChanges();
    const spinner = fixture.nativeElement.querySelector('svg');
    expect(spinner).toBeFalsy();
  });

  it('should emit click event when clicked and not disabled', () => {
    let clicked = false;
    component.onClick = () => {
      clicked = true;
    };
    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(clicked).toBe(true);
  });

  it('should not emit click event when disabled', () => {
    component.disabled = true;
    fixture.detectChanges();
    let clicked = false;
    component.onClick = () => {
      clicked = true;
    };
    const button = fixture.nativeElement.querySelector('button');
    button.click();
    expect(clicked).toBe(false);
  });

  it('should update text when text property changes', () => {
    component.text = 'Custom Text';
    fixture.detectChanges();
    const span = fixture.nativeElement.querySelector('span');
    expect(span?.textContent).toBe('Custom Text');
  });
});
