import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommandComponent } from './command';

describe('CommandComponent', () => {
  let component: CommandComponent;
  let fixture: ComponentFixture<CommandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommandComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CommandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Rendering', () => {
    it('should not render when closed', () => {
      component.open = false;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog).toBeFalsy();
    });

    it('should render when open', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog).toBeTruthy();
    });
  });

  describe('Search Functionality', () => {
    it('should filter items based on search', () => {
      component.items = [
        { label: 'Copy', value: 'copy' },
        { label: 'Paste', value: 'paste' },
        { label: 'Cut', value: 'cut' },
      ];
      component.searchTerm = 'cop';
      fixture.detectChanges();

      const filtered = component.filteredItems;
      expect(filtered.length).toBe(1);
      expect(filtered[0].label).toBe('Copy');
    });

    it('should be case insensitive', () => {
      component.items = [{ label: 'Copy', value: 'copy' }];
      component.searchTerm = 'COPY';
      fixture.detectChanges();

      expect(component.filteredItems.length).toBe(1);
    });

    it('should show all items when search is empty', () => {
      component.items = [
        { label: 'Copy', value: 'copy' },
        { label: 'Paste', value: 'paste' },
      ];
      component.searchTerm = '';
      fixture.detectChanges();

      expect(component.filteredItems.length).toBe(2);
    });
  });

  describe('Item Selection', () => {
    it('should select item', () => {
      const item = { label: 'Copy', value: 'copy' };
      component.selectItem(item);
      expect(component.selectedItem).toEqual(item);
    });

    it('should emit itemSelected', () => {
      const spy = jest.spyOn(component.itemSelected, 'emit');
      const item = { label: 'Copy', value: 'copy' };
      component.selectItem(item);
      expect(spy).toHaveBeenCalledWith(item);
    });

    it('should close after selection by default', () => {
      component.open = true;
      component.closeOnSelect = true;
      const item = { label: 'Copy', value: 'copy' };
      component.selectItem(item);
      expect(component.open).toBe(false);
    });

    it('should not close when closeOnSelect is false', () => {
      component.open = true;
      component.closeOnSelect = false;
      const item = { label: 'Copy', value: 'copy' };
      component.selectItem(item);
      expect(component.open).toBe(true);
    });
  });

  describe('Keyboard Navigation', () => {
    beforeEach(() => {
      component.items = [
        { label: 'Copy', value: 'copy' },
        { label: 'Paste', value: 'paste' },
        { label: 'Cut', value: 'cut' },
      ];
      component.open = true;
      fixture.detectChanges();
    });

    it('should navigate down with ArrowDown', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      component.onKeyDown(event);
      expect(component.activeIndex).toBe(0);
    });

    it('should navigate up with ArrowUp', () => {
      component.activeIndex = 1;
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      component.onKeyDown(event);
      expect(component.activeIndex).toBe(0);
    });

    it('should select with Enter', () => {
      component.activeIndex = 0;
      const spy = jest.spyOn(component, 'selectItem');
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      component.onKeyDown(event);
      expect(spy).toHaveBeenCalledWith(component.filteredItems[0]);
    });

    it('should close with Escape', () => {
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeyDown(event);
      expect(component.open).toBe(false);
    });

    it('should wrap around at bottom', () => {
      component.activeIndex = 2;
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      component.onKeyDown(event);
      expect(component.activeIndex).toBe(0);
    });

    it('should wrap around at top', () => {
      component.activeIndex = 0;
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      component.onKeyDown(event);
      expect(component.activeIndex).toBe(2);
    });
  });

  describe('Grouped Items', () => {
    it('should support grouped items', () => {
      component.groups = [
        {
          label: 'Edit',
          items: [
            { label: 'Copy', value: 'copy' },
            { label: 'Paste', value: 'paste' },
          ],
        },
        {
          label: 'View',
          items: [{ label: 'Zoom In', value: 'zoom-in' }],
        },
      ];
      fixture.detectChanges();

      expect(component.groups.length).toBe(2);
    });
  });

  describe('Accessibility', () => {
    it('should have role dialog', () => {
      component.open = true;
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog).toBeTruthy();
    });

    it('should have aria-label', () => {
      component.open = true;
      component.ariaLabel = 'Command palette';
      fixture.detectChanges();

      const dialog = fixture.nativeElement.querySelector('[role="dialog"]');
      expect(dialog.getAttribute('aria-label')).toBe('Command palette');
    });

    it('should focus input when opened', () => {
      jest.useFakeTimers();
      component.open = true;
      component.ngOnChanges({
        open: {
          currentValue: true,
          previousValue: false,
          firstChange: false,
          isFirstChange: () => false,
        },
      });
      fixture.detectChanges();
      jest.advanceTimersByTime(100);

      const input = fixture.nativeElement.querySelector('input');
      expect(document.activeElement).toBe(input);
      jest.useRealTimers();
    });
  });

  describe('Empty State', () => {
    it('should show empty message when no results', () => {
      component.open = true;
      component.items = [{ label: 'Copy', value: 'copy' }];
      component.searchTerm = 'xyz';
      component.emptyMessage = 'No results found';
      fixture.detectChanges();

      const message = fixture.nativeElement.textContent;
      expect(message).toContain('No results found');
    });
  });

  describe('Open/Close', () => {
    it('should close command', () => {
      component.open = true;
      component.close();
      expect(component.open).toBe(false);
    });

    it('should emit openChange', () => {
      const spy = jest.spyOn(component.openChange, 'emit');
      component.close();
      expect(spy).toHaveBeenCalledWith(false);
    });

    it('should emit closed event', () => {
      const spy = jest.spyOn(component.closed, 'emit');
      component.close();
      expect(spy).toHaveBeenCalled();
    });

    it('should reset search on close', () => {
      component.searchTerm = 'test';
      component.close();
      expect(component.searchTerm).toBe('');
    });
  });
});
