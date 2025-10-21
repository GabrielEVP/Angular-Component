import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  IconButtonComponent,
  IconButtonSize,
  IconButtonVariant,
} from './icon-button';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('IconButtonComponent', () => {
  let component: IconButtonComponent;
  let fixture: ComponentFixture<IconButtonComponent>;
  let compiled: HTMLElement;
  let buttonElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IconButtonComponent);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Default Props', () => {
    it('should have default icon as "close"', () => {
      expect(component.icon).toBe('close');
    });

    it('should have default size as "md"', () => {
      expect(component.size).toBe('md');
    });

    it('should have default variant as "ghost"', () => {
      expect(component.variant).toBe('ghost');
    });

    it('should have default type as "button"', () => {
      expect(component.type).toBe('button');
    });

    it('should not be disabled by default', () => {
      expect(component.disabled).toBe(false);
    });

    it('should not have ariaLabel by default', () => {
      expect(component.ariaLabel).toBeUndefined();
    });
  });

  describe('Button Rendering', () => {
    beforeEach(() => {
      buttonElement = fixture.debugElement.query(By.css('button'));
    });

    it('should render a button element', () => {
      expect(buttonElement).toBeTruthy();
      expect(buttonElement.nativeElement.tagName).toBe('BUTTON');
    });

    it('should set button type attribute', () => {
      expect(buttonElement.nativeElement.getAttribute('type')).toBe('button');
    });

    it('should render SVG icon inside button', () => {
      const svg = buttonElement.nativeElement.querySelector('svg');
      expect(svg).toBeTruthy();
      expect(svg?.getAttribute('fill')).toBe('none');
      expect(svg?.getAttribute('stroke')).toBe('currentColor');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
    });

    it('should render path element inside SVG', () => {
      const path = buttonElement.nativeElement.querySelector('path');
      expect(path).toBeTruthy();
      expect(path?.getAttribute('stroke-linecap')).toBe('round');
      expect(path?.getAttribute('stroke-linejoin')).toBe('round');
      expect(path?.getAttribute('stroke-width')).toBe('2');
    });
  });

  describe('Size Classes', () => {
    const sizeTests: Array<{
      size: IconButtonSize;
      expectedClasses: string[];
    }> = [
      { size: 'sm', expectedClasses: ['w-6', 'h-6', 'p-1'] },
      { size: 'md', expectedClasses: ['w-8', 'h-8', 'p-1.5'] },
      { size: 'lg', expectedClasses: ['w-10', 'h-10', 'p-2'] },
    ];

    sizeTests.forEach(({ size, expectedClasses }) => {
      it(`should apply correct classes for size "${size}"`, () => {
        component.size = size;
        fixture.detectChanges();

        const classes = component.buttonClasses;
        expectedClasses.forEach(className => {
          expect(classes).toContain(className);
        });
      });
    });
  });

  describe('Variant Classes', () => {
    const variantTests: Array<{
      variant: IconButtonVariant;
      expectedClasses: string[];
    }> = [
      {
        variant: 'ghost',
        expectedClasses: [
          'text-ds-text-secondary',
          'hover:text-ds-text-primary',
          'hover:bg-ds-hover',
        ],
      },
      {
        variant: 'subtle',
        expectedClasses: [
          'text-ds-text-primary',
          'bg-ds-bg-secondary',
          'hover:bg-ds-hover',
        ],
      },
      {
        variant: 'outline',
        expectedClasses: [
          'text-ds-text-primary',
          'border',
          'border-ds-border',
          'hover:bg-ds-hover',
        ],
      },
    ];

    variantTests.forEach(({ variant, expectedClasses }) => {
      it(`should apply correct classes for variant "${variant}"`, () => {
        component.variant = variant;
        fixture.detectChanges();

        const classes = component.buttonClasses;
        expectedClasses.forEach(className => {
          expect(classes).toContain(className);
        });
      });
    });
  });

  describe('Icon Size Classes', () => {
    const iconSizeTests: Array<{
      size: IconButtonSize;
      expectedClass: string;
    }> = [
      { size: 'sm', expectedClass: 'w-3 h-3' },
      { size: 'md', expectedClass: 'w-4 h-4' },
      { size: 'lg', expectedClass: 'w-5 h-5' },
    ];

    iconSizeTests.forEach(({ size, expectedClass }) => {
      it(`should apply correct icon size for button size "${size}"`, () => {
        component.size = size;
        fixture.detectChanges();

        expect(component.iconSize).toBe(expectedClass);
      });
    });
  });

  describe('Icon Paths', () => {
    const icons = [
      { name: 'close' as const, path: 'M6 18L18 6M6 6l12 12' },
      {
        name: 'trash' as const,
        path: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
      },
      {
        name: 'edit' as const,
        path: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
      },
      { name: 'check' as const, path: 'M5 13l4 4L19 7' },
      { name: 'plus' as const, path: 'M12 4v16m8-8H4' },
      { name: 'minus' as const, path: 'M20 12H4' },
      { name: 'chevron-left' as const, path: 'M15 19l-7-7 7-7' },
      { name: 'chevron-right' as const, path: 'M9 5l7 7-7 7' },
      { name: 'chevron-up' as const, path: 'M5 15l7-7 7 7' },
      { name: 'chevron-down' as const, path: 'M19 9l-7 7-7-7' },
    ];

    icons.forEach(({ name, path }) => {
      it(`should render correct path for "${name}" icon`, () => {
        component.icon = name;
        fixture.detectChanges();

        expect(component.iconPath).toBe(path);
      });
    });

    it('should update path when icon changes', () => {
      component.icon = 'check';
      fixture.detectChanges();
      const checkPath = component.iconPath;

      component.icon = 'close';
      fixture.detectChanges();
      const closePath = component.iconPath;

      expect(checkPath).not.toBe(closePath);
    });
  });

  describe('Click Events', () => {
    it('should emit clicked event when button is clicked', () => {
      jest.spyOn(component.clicked, 'emit');

      const button = compiled.querySelector('button');
      button?.click();

      expect(component.clicked.emit).toHaveBeenCalledTimes(1);
    });

    it('should not emit clicked event when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      jest.spyOn(component.clicked, 'emit');

      const button = compiled.querySelector('button');
      button?.click();

      expect(component.clicked.emit).not.toHaveBeenCalled();
    });

    it('should call onClick method when button is clicked', () => {
      jest.spyOn(component, 'onClick');

      const button = compiled.querySelector('button');
      button?.click();

      expect(component.onClick).toHaveBeenCalledTimes(1);
    });

    it('should emit multiple times for multiple clicks', () => {
      jest.spyOn(component.clicked, 'emit');

      const button = compiled.querySelector('button');

      for (let i = 0; i < 5; i++) {
        button?.click();
      }

      expect(component.clicked.emit).toHaveBeenCalledTimes(5);
    });
  });

  describe('Disabled State', () => {
    it('should add disabled attribute when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      expect(button?.hasAttribute('disabled')).toBe(true);
    });

    it('should not add disabled attribute when enabled', () => {
      component.disabled = false;
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      expect(button?.hasAttribute('disabled')).toBe(false);
    });

    it('should apply disabled classes when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const classes = component.buttonClasses;
      expect(classes).toContain('opacity-50');
      expect(classes).toContain('cursor-not-allowed');
      expect(classes).toContain('pointer-events-none');
    });

    it('should not apply disabled classes when enabled', () => {
      component.disabled = false;
      fixture.detectChanges();

      const classes = component.buttonClasses;
      expect(classes).toContain('cursor-pointer');
      expect(classes).not.toContain('opacity-50');
    });

    it('should toggle disabled state correctly', () => {
      component.disabled = false;
      fixture.detectChanges();
      let button = compiled.querySelector('button');
      expect(button?.hasAttribute('disabled')).toBe(false);

      component.disabled = true;
      fixture.detectChanges();
      button = compiled.querySelector('button');
      expect(button?.hasAttribute('disabled')).toBe(true);

      component.disabled = false;
      fixture.detectChanges();
      button = compiled.querySelector('button');
      expect(button?.hasAttribute('disabled')).toBe(false);
    });
  });

  describe('ARIA Attributes', () => {
    it('should set aria-label when provided', () => {
      component.ariaLabel = 'Close dialog';
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      expect(button?.getAttribute('aria-label')).toBe('Close dialog');
    });

    it('should use icon name as fallback aria-label when not provided', () => {
      component.icon = 'close';
      component.ariaLabel = undefined;
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      expect(button?.getAttribute('aria-label')).toBe('close');
    });

    it('should update aria-label when ariaLabel changes', () => {
      component.ariaLabel = 'Delete item';
      fixture.detectChanges();
      let button = compiled.querySelector('button');
      expect(button?.getAttribute('aria-label')).toBe('Delete item');

      component.ariaLabel = 'Remove item';
      fixture.detectChanges();
      button = compiled.querySelector('button');
      expect(button?.getAttribute('aria-label')).toBe('Remove item');
    });
  });

  describe('Button Type', () => {
    it('should set type to "button" by default', () => {
      const button = compiled.querySelector('button');
      expect(button?.getAttribute('type')).toBe('button');
    });

    it('should accept type "submit"', () => {
      component.type = 'submit';
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      expect(button?.getAttribute('type')).toBe('submit');
    });

    it('should accept type "reset"', () => {
      component.type = 'reset';
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      expect(button?.getAttribute('type')).toBe('reset');
    });
  });

  describe('Focus States', () => {
    it('should have focus ring classes', () => {
      const classes = component.buttonClasses;
      expect(classes).toContain('focus:outline-none');
      expect(classes).toContain('focus:ring-2');
      expect(classes).toContain('focus:ring-ds-focus');
    });

    it('should be focusable when enabled', () => {
      component.disabled = false;
      fixture.detectChanges();

      const button = compiled.querySelector('button') as HTMLButtonElement;
      button.focus();

      expect(document.activeElement).toBe(button);
    });

    it('should not be focusable when disabled', () => {
      component.disabled = true;
      fixture.detectChanges();

      const button = compiled.querySelector('button') as HTMLButtonElement;
      button.focus();

      expect(document.activeElement).not.toBe(button);
    });
  });

  describe('Component Structure', () => {
    it('should only render one button element', () => {
      const buttons = compiled.querySelectorAll('button');
      expect(buttons.length).toBe(1);
    });

    it('should have SVG as direct child of button', () => {
      const button = compiled.querySelector('button');
      const svg = button?.querySelector('svg');
      expect(svg).toBeTruthy();
      expect(svg?.parentElement).toBe(button);
    });

    it('should not have any text content in button', () => {
      const button = compiled.querySelector('button');
      const textContent = button?.textContent?.trim();
      expect(textContent).toBe('');
    });
  });

  describe('Integration Tests', () => {
    it('should work with all combinations of size and variant', () => {
      const sizes: IconButtonSize[] = ['sm', 'md', 'lg'];
      const variants: IconButtonVariant[] = ['ghost', 'subtle', 'outline'];

      sizes.forEach(size => {
        variants.forEach(variant => {
          component.size = size;
          component.variant = variant;
          fixture.detectChanges();

          expect(component.buttonClasses).toBeTruthy();
          expect(component.iconSize).toBeTruthy();

          const button = compiled.querySelector('button');
          expect(button).toBeTruthy();
        });
      });
    });

    it('should work with all icons and sizes', () => {
      const sizes: IconButtonSize[] = ['sm', 'md', 'lg'];
      const icons = ['close', 'trash', 'edit', 'check'] as const;

      sizes.forEach(size => {
        icons.forEach(icon => {
          component.size = size;
          component.icon = icon;
          fixture.detectChanges();

          expect(component.iconPath).toBeTruthy();
          expect(component.iconSize).toBeTruthy();
        });
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle rapid clicks', () => {
      jest.spyOn(component.clicked, 'emit');
      const button = compiled.querySelector('button');

      for (let i = 0; i < 100; i++) {
        button?.click();
      }

      expect(component.clicked.emit).toHaveBeenCalledTimes(100);
    });

    it('should handle rapid property changes', () => {
      for (let i = 0; i < 50; i++) {
        component.size = i % 2 === 0 ? 'sm' : 'lg';
        component.variant = i % 2 === 0 ? 'ghost' : 'outline';
        component.icon = i % 2 === 0 ? 'check' : 'close';
        fixture.detectChanges();
      }

      expect(component.buttonClasses).toBeTruthy();
      expect(compiled.querySelector('button')).toBeTruthy();
    });

    it('should handle disabled toggle during click', () => {
      jest.spyOn(component.clicked, 'emit');

      component.disabled = false;
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      button?.click();

      component.disabled = true;
      fixture.detectChanges();

      button?.click();

      expect(component.clicked.emit).toHaveBeenCalledTimes(1);
    });
  });

  describe('CSS Classes', () => {
    it('should always have base classes', () => {
      const classes = component.buttonClasses;

      const baseClasses = [
        'inline-flex',
        'items-center',
        'justify-center',
        'rounded-md',
        'transition-all',
        'focus:outline-none',
      ];

      baseClasses.forEach(className => {
        expect(classes).toContain(className);
      });
    });

    it('should have correct classes combination for ghost variant', () => {
      component.variant = 'ghost';
      component.size = 'md';
      component.disabled = false;
      fixture.detectChanges();

      const classes = component.buttonClasses;

      expect(classes).toContain('text-ds-text-secondary');
      expect(classes).toContain('hover:bg-ds-hover');
      expect(classes).toContain('w-8');
      expect(classes).toContain('h-8');
      expect(classes).toContain('cursor-pointer');
    });

    it('should have correct classes combination for subtle variant', () => {
      component.variant = 'subtle';
      component.size = 'md';
      fixture.detectChanges();

      const classes = component.buttonClasses;

      expect(classes).toContain('bg-ds-bg-secondary');
      expect(classes).toContain('text-ds-text-primary');
    });

    it('should have correct classes combination for outline variant', () => {
      component.variant = 'outline';
      component.size = 'md';
      fixture.detectChanges();

      const classes = component.buttonClasses;

      expect(classes).toContain('border');
      expect(classes).toContain('border-ds-border');
      expect(classes).toContain('hover:border-ds-border-hover');
    });
  });

  describe('Performance', () => {
    it('should not cause memory leaks on multiple renders', () => {
      for (let i = 0; i < 100; i++) {
        component.icon = i % 2 === 0 ? 'check' : 'close';
        component.size = i % 2 === 0 ? 'sm' : 'lg';
        fixture.detectChanges();
      }

      expect(compiled.querySelectorAll('button').length).toBe(1);
      expect(compiled.querySelectorAll('svg').length).toBe(1);
    });

    it('should handle quick successive changes efficiently', () => {
      const startTime = performance.now();

      for (let i = 0; i < 50; i++) {
        component.icon = 'check';
        component.size = 'sm';
        component.variant = 'ghost';
        fixture.detectChanges();

        component.icon = 'close';
        component.size = 'lg';
        component.variant = 'outline';
        fixture.detectChanges();
      }

      const endTime = performance.now();
      const duration = endTime - startTime;

      expect(duration).toBeLessThan(1000);
    });
  });

  describe('Accessibility Compliance', () => {
    it('should have role="button" implicitly', () => {
      const button = compiled.querySelector('button');
      // Native button elements have implicit role="button"
      expect(button?.tagName).toBe('BUTTON');
    });

    it('should be keyboard accessible', () => {
      const button = compiled.querySelector('button') as HTMLButtonElement;

      // Should be in tab order
      expect(button.tabIndex).toBeGreaterThanOrEqual(0);
    });

    it('should have proper aria-label for screen readers', () => {
      component.ariaLabel = 'Close dialog';
      component.icon = 'close';
      fixture.detectChanges();

      const button = compiled.querySelector('button');
      const ariaLabel = button?.getAttribute('aria-label');

      expect(ariaLabel).toBeTruthy();
      expect(ariaLabel?.length).toBeGreaterThan(0);
    });
  });
});
