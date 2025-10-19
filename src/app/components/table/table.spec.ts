import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableComponent } from './table';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should render table element', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table).toBeTruthy();
    });

    it('should apply wrapper classes', () => {
      const wrapper = fixture.nativeElement.querySelector('.overflow-x-auto');
      expect(wrapper).toBeTruthy();
    });
  });

  describe('Size Variants', () => {
    it('should apply small size', () => {
      component.size = 'sm';
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('text-xs');
    });

    it('should apply medium size by default', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('text-sm');
    });

    it('should apply large size', () => {
      component.size = 'lg';
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('text-base');
    });
  });

  describe('Variants', () => {
    it('should apply default variant', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('border-ds-border');
    });

    it('should apply striped variant', () => {
      component.variant = 'striped';
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain(
        '[&_tbody_tr:nth-child(even)]:bg-ds-bg-secondary'
      );
    });

    it('should apply bordered variant', () => {
      component.variant = 'bordered';
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('[&_td]:border');
    });
  });

  describe('Hover Effect', () => {
    it('should apply hover effect when enabled', () => {
      component.hoverable = true;
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('[&_tbody_tr:hover]:bg-ds-hover');
    });

    it('should not apply hover effect by default', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).not.toContain('[&_tbody_tr:hover]:bg-ds-hover');
    });
  });

  describe('Sticky Header', () => {
    it('should apply sticky header when enabled', () => {
      component.stickyHeader = true;
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('[&_thead]:sticky');
    });

    it('should not apply sticky header by default', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).not.toContain('[&_thead]:sticky');
    });
  });

  describe('Compact Mode', () => {
    it('should apply compact padding', () => {
      component.compact = true;
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('[&_th]:px-2');
    });

    it('should apply normal padding by default', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('[&_th]:px-4');
    });
  });

  describe('Full Width', () => {
    it('should apply full width', () => {
      component.fullWidth = true;
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).toContain('w-full');
    });

    it('should not apply full width by default', () => {
      component.fullWidth = false;
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.className).not.toContain('w-full');
    });
  });

  describe('Caption', () => {
    it('should render caption when provided', () => {
      component.caption = 'Table Caption';
      fixture.detectChanges();

      const caption = fixture.nativeElement.querySelector('caption');
      expect(caption).toBeTruthy();
      expect(caption.textContent).toContain('Table Caption');
    });

    it('should not render caption when not provided', () => {
      const caption = fixture.nativeElement.querySelector('caption');
      expect(caption).toBeFalsy();
    });
  });

  describe('Accessibility', () => {
    it('should apply aria-label', () => {
      component.ariaLabel = 'Data table';
      fixture.detectChanges();

      const table = fixture.nativeElement.querySelector('table');
      expect(table.getAttribute('aria-label')).toBe('Data table');
    });

    it('should apply role table', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table.getAttribute('role')).toBe('table');
    });
  });

  describe('Content Projection', () => {
    it('should project content', () => {
      const table = fixture.nativeElement.querySelector('table');
      expect(table).toBeTruthy();
    });
  });
});
