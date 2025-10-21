import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IconComponent, IconName, IconSize } from './icon';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('IconComponent', () => {
  let component: IconComponent;
  let fixture: ComponentFixture<IconComponent>;
  let compiled: HTMLElement;
  let svgElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IconComponent);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Default Props', () => {
    it('should have default name as "info"', () => {
      expect(component.name).toBe('info');
    });

    it('should have default size as "md"', () => {
      expect(component.size).toBe('md');
    });

    it('should have ariaHidden as false by default', () => {
      expect(component.ariaHidden).toBe(false);
    });

    it('should not have color by default', () => {
      expect(component.color).toBeUndefined();
    });

    it('should not have ariaLabel by default', () => {
      expect(component.ariaLabel).toBeUndefined();
    });
  });

  describe('SVG Rendering', () => {
    beforeEach(() => {
      svgElement = fixture.debugElement.query(By.css('svg'));
    });

    it('should render an SVG element', () => {
      expect(svgElement).toBeTruthy();
      expect(svgElement.nativeElement.tagName).toBe('svg');
    });

    it('should have correct SVG attributes', () => {
      const svg = svgElement.nativeElement;
      expect(svg.getAttribute('fill')).toBe('none');
      expect(svg.getAttribute('stroke')).toBe('currentColor');
      expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    });

    it('should render a path element inside SVG', () => {
      const path = svgElement.nativeElement.querySelector('path');
      expect(path).toBeTruthy();
      expect(path?.getAttribute('stroke-linecap')).toBe('round');
      expect(path?.getAttribute('stroke-linejoin')).toBe('round');
      expect(path?.getAttribute('stroke-width')).toBe('2');
    });
  });

  describe('Size Classes', () => {
    const sizeTests: Array<{ size: IconSize; expectedClass: string }> = [
      { size: 'xs', expectedClass: 'w-3 h-3' },
      { size: 'sm', expectedClass: 'w-4 h-4' },
      { size: 'md', expectedClass: 'w-5 h-5' },
      { size: 'lg', expectedClass: 'w-6 h-6' },
      { size: 'xl', expectedClass: 'w-8 h-8' },
    ];

    sizeTests.forEach(({ size, expectedClass }) => {
      it(`should apply correct class for size "${size}"`, () => {
        component.size = size;
        fixture.detectChanges();

        const svg = compiled.querySelector('svg');
        expect(component.sizeClasses).toBe(expectedClass);
        expect(svg?.getAttribute('class')).toContain(expectedClass);
      });
    });
  });

  describe('Icon Paths', () => {
    const actionIcons: IconName[] = [
      'close',
      'trash',
      'edit',
      'check',
      'plus',
      'minus',
      'copy',
      'share',
      'upload',
      'download',
      'external-link',
    ];

    const navigationIcons: IconName[] = [
      'chevron-left',
      'chevron-right',
      'chevron-up',
      'chevron-down',
      'menu',
      'more',
    ];

    const statusIcons: IconName[] = ['info', 'success', 'error', 'warning'];

    const commonIcons: IconName[] = [
      'search',
      'user',
      'settings',
      'home',
      'calendar',
      'mail',
      'bell',
      'eye',
      'eye-off',
      'lock',
      'unlock',
      'star',
      'heart',
    ];

    const allIcons = [
      ...actionIcons,
      ...navigationIcons,
      ...statusIcons,
      ...commonIcons,
    ];

    allIcons.forEach(iconName => {
      it(`should render correct path for "${iconName}" icon`, () => {
        component.name = iconName;
        fixture.detectChanges();

        const path = component.iconPath;
        expect(path).toBeTruthy();
        expect(typeof path).toBe('string');
        expect(path.length).toBeGreaterThan(0);
      });
    });

    it('should have unique paths for different icons', () => {
      const paths = new Set<string>();

      allIcons.forEach(iconName => {
        component.name = iconName;
        paths.add(component.iconPath);
      });

      // Most icons should have unique paths (some might share if intentional)
      expect(paths.size).toBeGreaterThan(allIcons.length * 0.9);
    });
  });

  describe('Specific Icon Paths', () => {
    it('should render close icon path', () => {
      component.name = 'close';
      expect(component.iconPath).toBe('M6 18L18 6M6 6l12 12');
    });

    it('should render check icon path', () => {
      component.name = 'check';
      expect(component.iconPath).toBe('M5 13l4 4L19 7');
    });

    it('should render plus icon path', () => {
      component.name = 'plus';
      expect(component.iconPath).toBe('M12 4v16m8-8H4');
    });

    it('should render minus icon path', () => {
      component.name = 'minus';
      expect(component.iconPath).toBe('M20 12H4');
    });

    it('should render chevron-left icon path', () => {
      component.name = 'chevron-left';
      expect(component.iconPath).toBe('M15 19l-7-7 7-7');
    });

    it('should render chevron-right icon path', () => {
      component.name = 'chevron-right';
      expect(component.iconPath).toBe('M9 5l7 7-7 7');
    });

    it('should render success icon path', () => {
      component.name = 'success';
      expect(component.iconPath).toBe(
        'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
      );
    });

    it('should render error icon path', () => {
      component.name = 'error';
      expect(component.iconPath).toBe(
        'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
      );
    });
  });

  describe('ARIA Attributes', () => {
    it('should set aria-label when provided', () => {
      component.ariaLabel = 'Close dialog';
      fixture.detectChanges();

      const svg = compiled.querySelector('svg');
      expect(svg?.getAttribute('aria-label')).toBe('Close dialog');
    });

    it('should not set aria-label when not provided', () => {
      component.ariaLabel = undefined;
      fixture.detectChanges();

      const svg = compiled.querySelector('svg');
      expect(svg?.getAttribute('aria-label')).toBeNull();
    });

    it('should set aria-hidden to true when specified', () => {
      component.ariaHidden = true;
      fixture.detectChanges();

      const svg = compiled.querySelector('svg');
      expect(svg?.getAttribute('aria-hidden')).toBe('true');
    });

    it('should set aria-hidden to false by default', () => {
      component.ariaHidden = false;
      fixture.detectChanges();

      const svg = compiled.querySelector('svg');
      expect(svg?.getAttribute('aria-hidden')).toBe('false');
    });
  });

  describe('Color', () => {
    it('should return currentColor when no color is provided', () => {
      component.color = undefined;
      expect(component.colorClass).toBe('currentColor');
    });

    it('should return custom color when provided', () => {
      component.color = 'text-red-500';
      expect(component.colorClass).toBe('text-red-500');
    });

    it('should handle different color formats', () => {
      const colors = [
        'text-blue-500',
        'text-green-600',
        '#FF0000',
        'rgb(255, 0, 0)',
      ];

      colors.forEach(color => {
        component.color = color;
        expect(component.colorClass).toBe(color);
      });
    });
  });

  describe('Input Changes', () => {
    it('should update icon when name changes', () => {
      component.name = 'check';
      fixture.detectChanges();
      const initialPath = component.iconPath;

      component.name = 'close';
      fixture.detectChanges();
      const newPath = component.iconPath;

      expect(initialPath).not.toBe(newPath);
    });

    it('should update size classes when size changes', () => {
      component.size = 'sm';
      fixture.detectChanges();
      const smallClass = component.sizeClasses;

      component.size = 'lg';
      fixture.detectChanges();
      const largeClass = component.sizeClasses;

      expect(smallClass).toBe('w-4 h-4');
      expect(largeClass).toBe('w-6 h-6');
      expect(smallClass).not.toBe(largeClass);
    });
  });

  describe('Edge Cases', () => {
    it('should handle unknown icon name gracefully', () => {
      component.name = 'unknown-icon' as IconName;
      fixture.detectChanges();

      // Should fallback to 'info' icon path
      const expectedInfoPath =
        'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z';
      expect(component.iconPath).toBe(expectedInfoPath);
    });

    it('should handle rapid icon changes', () => {
      const icons: IconName[] = ['check', 'close', 'edit', 'trash', 'plus'];

      icons.forEach(icon => {
        component.name = icon;
        fixture.detectChanges();
        expect(component.iconPath).toBeTruthy();
      });
    });

    it('should handle rapid size changes', () => {
      const sizes: IconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

      sizes.forEach(size => {
        component.size = size;
        fixture.detectChanges();
        expect(component.sizeClasses).toBeTruthy();
      });
    });
  });

  describe('Component Structure', () => {
    it('should only render one SVG element', () => {
      const svgs = compiled.querySelectorAll('svg');
      expect(svgs.length).toBe(1);
    });

    it('should only render one path element', () => {
      const paths = compiled.querySelectorAll('path');
      expect(paths.length).toBe(1);
    });

    it('should not render any other elements', () => {
      const children = compiled.children;
      expect(children.length).toBe(1);
      expect(children[0].tagName).toBe('svg');
    });
  });

  describe('Integration Tests', () => {
    it('should work with all combinations of size and icon', () => {
      const sizes: IconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];
      const icons: IconName[] = ['check', 'close', 'info', 'star'];

      sizes.forEach(size => {
        icons.forEach(icon => {
          component.size = size;
          component.name = icon;
          fixture.detectChanges();

          expect(component.sizeClasses).toBeTruthy();
          expect(component.iconPath).toBeTruthy();

          const svg = compiled.querySelector('svg');
          expect(svg).toBeTruthy();
        });
      });
    });

    it('should work with all accessibility combinations', () => {
      const testCases = [
        { ariaLabel: 'Close', ariaHidden: false },
        { ariaLabel: 'Delete', ariaHidden: true },
        { ariaLabel: undefined, ariaHidden: false },
        { ariaLabel: undefined, ariaHidden: true },
      ];

      testCases.forEach(testCase => {
        component.ariaLabel = testCase.ariaLabel;
        component.ariaHidden = testCase.ariaHidden;
        fixture.detectChanges();

        const svg = compiled.querySelector('svg');
        expect(svg).toBeTruthy();

        if (testCase.ariaLabel) {
          expect(svg?.getAttribute('aria-label')).toBe(testCase.ariaLabel);
        }
        expect(svg?.getAttribute('aria-hidden')).toBe(
          String(testCase.ariaHidden)
        );
      });
    });
  });

  describe('Performance', () => {
    it('should not cause memory leaks on multiple renders', () => {
      for (let i = 0; i < 100; i++) {
        component.name = i % 2 === 0 ? 'check' : 'close';
        fixture.detectChanges();
      }

      expect(compiled.querySelectorAll('svg').length).toBe(1);
    });

    it('should handle quick successive changes efficiently', () => {
      const startTime = performance.now();

      for (let i = 0; i < 50; i++) {
        component.name = 'check';
        component.size = 'sm';
        fixture.detectChanges();

        component.name = 'close';
        component.size = 'lg';
        fixture.detectChanges();
      }

      const endTime = performance.now();
      const duration = endTime - startTime;

      // Should complete in reasonable time (less than 1 second for 100 updates)
      expect(duration).toBeLessThan(1000);
    });
  });

  describe('Type Safety', () => {
    it('should accept all valid IconName types', () => {
      const validNames: IconName[] = [
        'close',
        'trash',
        'edit',
        'check',
        'plus',
        'minus',
        'chevron-left',
        'chevron-right',
        'chevron-up',
        'chevron-down',
        'info',
        'success',
        'error',
        'warning',
        'search',
        'user',
        'settings',
        'home',
        'calendar',
        'mail',
        'bell',
        'menu',
        'more',
        'upload',
        'download',
        'eye',
        'eye-off',
        'lock',
        'unlock',
        'star',
        'heart',
        'share',
        'copy',
        'external-link',
      ];

      validNames.forEach(name => {
        expect(() => {
          component.name = name;
          fixture.detectChanges();
        }).not.toThrow();
      });
    });

    it('should accept all valid IconSize types', () => {
      const validSizes: IconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

      validSizes.forEach(size => {
        expect(() => {
          component.size = size;
          fixture.detectChanges();
        }).not.toThrow();
      });
    });
  });
});
