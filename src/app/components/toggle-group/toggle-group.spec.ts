import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToggleGroupComponent } from './toggle-group';

describe('ToggleGroupComponent', () => {
  let component: ToggleGroupComponent;
  let fixture: ComponentFixture<ToggleGroupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleGroupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ToggleGroupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Value Binding', () => {
    it('should initialize with value', () => {
      component.value = 'left';
      fixture.detectChanges();
      expect(component.value).toBe('left');
    });

    it('should update value on toggle', () => {
      component.toggle('left');
      expect(component.value).toBe('left');
    });
  });

  describe('Multiple Selection', () => {
    it('should select multiple items', () => {
      component.multiple = true;
      component.value = ['left', 'center'];
      fixture.detectChanges();
      expect(component.value).toEqual(['left', 'center']);
    });

    it('should add item in multiple mode', () => {
      component.multiple = true;
      component.value = ['left'];
      component.toggle('center');
      expect(component.value).toEqual(['left', 'center']);
    });

    it('should remove item in multiple mode', () => {
      component.multiple = true;
      component.value = ['left', 'center'];
      component.toggle('left');
      expect(component.value).toEqual(['center']);
    });
  });

  describe('Single Selection', () => {
    it('should select only one item', () => {
      component.multiple = false;
      component.toggle('left');
      component.toggle('center');
      expect(component.value).toBe('center');
    });

    it('should deselect item', () => {
      component.multiple = false;
      component.value = 'left';
      component.toggle('left');
      expect(component.value).toBeNull();
    });
  });

  describe('Disabled State', () => {
    it('should not toggle when disabled', () => {
      component.disabled = true;
      component.toggle('left');
      expect(component.value).toBeNull();
    });

    it('should emit valueChange', () => {
      const spy = jest.spyOn(component.valueChange, 'emit');
      component.toggle('left');
      expect(spy).toHaveBeenCalledWith('left');
    });
  });

  describe('Size Variants', () => {
    it('should apply small size', () => {
      component.size = 'sm';
      fixture.detectChanges();
      const group = fixture.nativeElement.querySelector('[role="group"]');
      expect(group.className).toContain('gap-0.5');
    });

    it('should apply medium size', () => {
      component.size = 'md';
      fixture.detectChanges();
      const group = fixture.nativeElement.querySelector('[role="group"]');
      expect(group.className).toContain('gap-1');
    });

    it('should apply large size', () => {
      component.size = 'lg';
      fixture.detectChanges();
      const group = fixture.nativeElement.querySelector('[role="group"]');
      expect(group.className).toContain('gap-1');
    });
  });

  describe('Accessibility', () => {
    it('should have role group', () => {
      const group = fixture.nativeElement.querySelector('[role="group"]');
      expect(group).toBeTruthy();
    });

    it('should apply aria-label', () => {
      component.ariaLabel = 'Text alignment';
      fixture.detectChanges();
      const group = fixture.nativeElement.querySelector('[role="group"]');
      expect(group.getAttribute('aria-label')).toBe('Text alignment');
    });
  });
});
