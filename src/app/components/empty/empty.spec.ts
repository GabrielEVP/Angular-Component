import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmptyComponent } from './empty';

describe('EmptyComponent', () => {
  let component: EmptyComponent;
  let fixture: ComponentFixture<EmptyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmptyComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EmptyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default title as empty string', () => {
    expect(component.title).toBe('');
  });

  it('should have default description as empty string', () => {
    expect(component.description).toBe('');
  });

  it('should have default actionText as empty string', () => {
    expect(component.actionText).toBe('');
  });

  it('should have default size as md', () => {
    expect(component.size).toBe('md');
  });

  it('should have showIcon as true by default', () => {
    expect(component.showIcon).toBe(true);
  });

  it('should render default title when provided', () => {
    component.title = 'No data found';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('h3');
    expect(heading?.textContent).toContain('No data found');
  });

  it('should render description when provided', () => {
    component.description = 'There are no items to display at this time.';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const paragraph = compiled.querySelector('p');
    expect(paragraph?.textContent).toContain(
      'There are no items to display at this time.'
    );
  });

  it('should render action button when actionText is provided', () => {
    component.actionText = 'Add Item';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button).toBeTruthy();
    expect(button?.textContent?.trim()).toBe('Add Item');
  });

  it('should not render action button when actionText is empty', () => {
    component.actionText = '';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button).toBeNull();
  });

  it('should emit actionClick event when action button is clicked', () => {
    component.actionText = 'Add Item';
    fixture.detectChanges();

    jest.spyOn(component.actionClick, 'emit');

    const button = fixture.nativeElement.querySelector('button');
    button?.click();

    expect(component.actionClick.emit).toHaveBeenCalled();
  });

  it('should show icon by default', () => {
    component.showIcon = true;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const icon = compiled.querySelector('svg');
    expect(icon).toBeTruthy();
  });

  it('should hide icon when showIcon is false', () => {
    component.showIcon = false;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const icon = compiled.querySelector('svg');
    expect(icon).toBeNull();
  });

  it('should apply correct container classes for small size', () => {
    component.size = 'sm';
    expect(component.containerClasses).toContain('py-8');
  });

  it('should apply correct container classes for medium size', () => {
    component.size = 'md';
    expect(component.containerClasses).toContain('py-12');
  });

  it('should apply correct container classes for large size', () => {
    component.size = 'lg';
    expect(component.containerClasses).toContain('py-16');
  });

  it('should apply correct icon size for small size', () => {
    component.size = 'sm';
    expect(component.iconSize).toBe('w-12 h-12');
  });

  it('should apply correct icon size for medium size', () => {
    component.size = 'md';
    expect(component.iconSize).toBe('w-16 h-16');
  });

  it('should apply correct icon size for large size', () => {
    component.size = 'lg';
    expect(component.iconSize).toBe('w-20 h-20');
  });

  it('should apply correct title size for small size', () => {
    component.size = 'sm';
    expect(component.titleSize).toBe('text-base');
  });

  it('should apply correct title size for medium size', () => {
    component.size = 'md';
    expect(component.titleSize).toBe('text-lg');
  });

  it('should apply correct title size for large size', () => {
    component.size = 'lg';
    expect(component.titleSize).toBe('text-xl');
  });

  it('should apply correct description size for small size', () => {
    component.size = 'sm';
    expect(component.descriptionSize).toBe('text-xs');
  });

  it('should apply correct description size for medium size', () => {
    component.size = 'md';
    expect(component.descriptionSize).toBe('text-sm');
  });

  it('should apply correct description size for large size', () => {
    component.size = 'lg';
    expect(component.descriptionSize).toBe('text-base');
  });

  it('should use semantic HTML section element', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section');
    expect(section).toBeTruthy();
  });

  it('should use semantic HTML heading element for title', () => {
    component.title = 'Test Title';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const heading = compiled.querySelector('h3');
    expect(heading).toBeTruthy();
  });

  it('should use semantic HTML paragraph element for description', () => {
    component.description = 'Test Description';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const paragraph = compiled.querySelector('p');
    expect(paragraph).toBeTruthy();
  });

  it('should use semantic HTML button element for action', () => {
    component.actionText = 'Test Action';
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button');
    expect(button).toBeTruthy();
    expect(button?.tagName).toBe('BUTTON');
  });

  it('should render custom icon content when provided', () => {
    component.showIcon = true;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const iconContainer = compiled.querySelector('figure');
    expect(iconContainer).toBeTruthy();
  });

  it('should render action button when actionText is provided', async () => {
    component.actionText = 'Add Item';
    fixture.detectChanges();
    await fixture.whenStable();

    const cashlyButton = fixture.nativeElement.querySelector('cashly-button');
    expect(cashlyButton).toBeTruthy();
    expect(component.actionText).toBe('Add Item');
  });
  it('should update title when title property changes', () => {
    component.title = 'Initial Title';
    fixture.detectChanges();
    let heading = fixture.nativeElement.querySelector('h3');
    expect(heading?.textContent).toContain('Initial Title');

    component.title = 'Updated Title';
    fixture.detectChanges();
    heading = fixture.nativeElement.querySelector('h3');
    expect(heading?.textContent).toContain('Updated Title');
  });

  it('should update description when description property changes', () => {
    component.description = 'Initial Description';
    fixture.detectChanges();
    let paragraph = fixture.nativeElement.querySelector('p');
    expect(paragraph?.textContent).toContain('Initial Description');

    component.description = 'Updated Description';
    fixture.detectChanges();
    paragraph = fixture.nativeElement.querySelector('p');
    expect(paragraph?.textContent).toContain('Updated Description');
  });

  it('should apply design system color classes', () => {
    expect(component.containerClasses).toContain('bg-ds-bg-secondary');
  });

  it('should apply text color classes from design system', () => {
    expect(component.titleClasses).toContain('text-ds-text-secondary');
    expect(component.descriptionClasses).toContain('text-ds-text-tertiary');
  });

  it('should have proper flex container structure', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('section');
    expect(section?.classList.contains('flex')).toBe(true);
    expect(section?.classList.contains('flex-col')).toBe(true);
    expect(section?.classList.contains('items-center')).toBe(true);
    expect(section?.classList.contains('justify-center')).toBe(true);
  });
});
