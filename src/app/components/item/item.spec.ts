import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemComponent } from './item';

describe('ItemComponent', () => {
  let component: ItemComponent;
  let fixture: ComponentFixture<ItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render item container', () => {
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      expect(container).toBeTruthy();
    });

    it('should render content', () => {
      const compiled = fixture.nativeElement;
      const content = compiled.querySelector('[data-content]');
      expect(content).toBeTruthy();
    });
  });

  describe('Variants', () => {
    it('should apply default variant', () => {
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      expect(container.classList.contains('hover:bg-ds-hover')).toBe(true);
    });

    it('should apply primary variant', () => {
      component.variant = 'primary';
      fixture.detectChanges();
      const classes = component.itemClasses;
      expect(classes).toContain('bg-ds-primary');
    });

    it('should apply ghost variant', () => {
      component.variant = 'ghost';
      fixture.detectChanges();
      const classes = component.itemClasses;
      expect(classes).toContain('hover:bg-ds-hover');
    });
  });

  describe('States', () => {
    it('should apply disabled state', () => {
      component.disabled = true;
      fixture.detectChanges();
      const classes = component.itemClasses;
      expect(classes).toContain('opacity-50');
      expect(classes).toContain('cursor-not-allowed');
    });

    it('should apply active state', () => {
      component.active = true;
      fixture.detectChanges();
      const classes = component.itemClasses;
      expect(classes).toContain('bg-ds-primary');
    });
  });

  describe('Events', () => {
    it('should emit click event when not disabled', () => {
      const spy = jest.spyOn(component.itemClick, 'emit');
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      container.click();
      expect(spy).toHaveBeenCalled();
    });

    it('should not emit click event when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();
      const spy = jest.spyOn(component.itemClick, 'emit');
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      container.click();
      expect(spy).not.toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('should have role option', () => {
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      expect(container.getAttribute('role')).toBe('option');
    });

    it('should have aria-disabled when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      expect(container.getAttribute('aria-disabled')).toBe('true');
    });

    it('should have aria-selected when active', () => {
      component.active = true;
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const container = compiled.querySelector('[data-item]');
      expect(container.getAttribute('aria-selected')).toBe('true');
    });
  });
});
