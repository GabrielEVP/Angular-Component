import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavigationMenuComponent } from './navigation-menu';

describe('NavigationMenuComponent', () => {
  let component: NavigationMenuComponent;
  let fixture: ComponentFixture<NavigationMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NavigationMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render navigation items', () => {
      component.items = [
        { label: 'Home', value: 'home' },
        { label: 'About', value: 'about' },
      ];
      fixture.detectChanges();

      const items = fixture.nativeElement.querySelectorAll('[role="menuitem"]');
      expect(items.length).toBe(2);
    });
  });

  describe('Item Selection', () => {
    it('should select item', () => {
      const item = { label: 'Home', value: 'home' };
      component.selectItem(item);
      expect(component.selectedValue).toBe('home');
    });

    it('should emit itemSelected', () => {
      const spy = jest.spyOn(component.itemSelected, 'emit');
      const item = { label: 'Home', value: 'home' };
      component.selectItem(item);
      expect(spy).toHaveBeenCalledWith(item);
    });

    it('should not select disabled item', () => {
      const item = { label: 'Home', value: 'home', disabled: true };
      component.selectItem(item);
      expect(component.selectedValue).toBeUndefined();
    });
  });

  describe('Submenu', () => {
    it('should open submenu on hover', () => {
      const item = {
        label: 'Products',
        value: 'products',
        children: [{ label: 'Product 1', value: 'product-1' }],
      };
      component.openSubmenu(item);
      expect(component.activeSubmenu).toBe('products');
    });

    it('should close submenu', () => {
      component.activeSubmenu = 'products';
      component.closeSubmenu();
      expect(component.activeSubmenu).toBeNull();
    });

    it('should toggle submenu', () => {
      const item = {
        label: 'Products',
        value: 'products',
        children: [{ label: 'Product 1', value: 'product-1' }],
      };
      component.toggleSubmenu(item);
      expect(component.activeSubmenu).toBe('products');
      component.toggleSubmenu(item);
      expect(component.activeSubmenu).toBeNull();
    });
  });

  describe('Orientation', () => {
    it('should apply horizontal orientation', () => {
      component.orientation = 'horizontal';
      fixture.detectChanges();

      const nav = fixture.nativeElement.querySelector('nav');
      expect(nav.className).toContain('flex-row');
    });

    it('should apply vertical orientation', () => {
      component.orientation = 'vertical';
      fixture.detectChanges();

      const nav = fixture.nativeElement.querySelector('nav');
      expect(nav.className).toContain('flex-col');
    });
  });

  describe('Accessibility', () => {
    it('should have role navigation', () => {
      const nav = fixture.nativeElement.querySelector('nav');
      expect(nav.getAttribute('role')).toBe('navigation');
    });

    it('should apply aria-label', () => {
      component.ariaLabel = 'Main navigation';
      fixture.detectChanges();

      const nav = fixture.nativeElement.querySelector('nav');
      expect(nav.getAttribute('aria-label')).toBe('Main navigation');
    });

    it('should have aria-expanded on items with children', () => {
      component.items = [
        {
          label: 'Products',
          value: 'products',
          children: [{ label: 'Product 1', value: 'product-1' }],
        },
      ];
      fixture.detectChanges();

      const item = fixture.nativeElement.querySelector('[role="menuitem"]');
      expect(item.hasAttribute('aria-expanded')).toBe(true);
    });
  });

  describe('Active State', () => {
    it('should highlight selected item', () => {
      component.selectedValue = 'home';
      component.items = [{ label: 'Home', value: 'home' }];
      fixture.detectChanges();

      expect(component.isSelected('home')).toBe(true);
    });
  });
});
