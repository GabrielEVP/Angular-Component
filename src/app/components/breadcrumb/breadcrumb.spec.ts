import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbComponent, BreadcrumbItem } from './breadcrumb';

describe('BreadcrumbComponent', () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty items array by default', () => {
    expect(component.items).toEqual([]);
  });

  it('should have default separator as chevron', () => {
    expect(component.separator).toBe('chevron');
  });

  it('should return slash separator icon', () => {
    component.separator = 'slash';
    expect(component.separatorIcon).toBe('/');
  });

  it('should return dot separator icon', () => {
    component.separator = 'dot';
    expect(component.separatorIcon).toBe('•');
  });

  it('should return empty string for chevron separator', () => {
    component.separator = 'chevron';
    expect(component.separatorIcon).toBe('');
  });

  it('should render breadcrumb items', () => {
    const items: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Details', active: true },
    ];
    component.items = items;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const breadcrumbText = compiled.textContent;
    expect(breadcrumbText).toContain('Home');
    expect(breadcrumbText).toContain('Products');
    expect(breadcrumbText).toContain('Details');
  });

  it('should handle items with href', () => {
    const items: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
    ];
    component.items = items;
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('a');
    expect(links.length).toBeGreaterThan(0);
  });

  it('should handle active items', () => {
    const items: BreadcrumbItem[] = [
      { label: 'Home', href: '/' },
      { label: 'Current', active: true },
    ];
    component.items = items;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Current');
  });

  it('should update separator icon when separator changes', () => {
    component.separator = 'slash';
    expect(component.separatorIcon).toBe('/');

    component.separator = 'dot';
    expect(component.separatorIcon).toBe('•');

    component.separator = 'chevron';
    expect(component.separatorIcon).toBe('');
  });

  it('should handle single breadcrumb item', () => {
    const items: BreadcrumbItem[] = [{ label: 'Home', href: '/' }];
    component.items = items;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Home');
  });

  it('should handle items without href', () => {
    const items: BreadcrumbItem[] = [{ label: 'Home' }, { label: 'Products' }];
    component.items = items;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Home');
    expect(compiled.textContent).toContain('Products');
  });
});
