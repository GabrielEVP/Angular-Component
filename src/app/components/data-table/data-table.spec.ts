import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataTableComponent } from './data-table';

describe('DataTableComponent', () => {
  let component: DataTableComponent<any>;
  let fixture: ComponentFixture<DataTableComponent<any>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Data Rendering', () => {
    it('should render table rows', () => {
      component.data = [
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' },
      ];
      component.columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
      ];
      fixture.detectChanges();

      const rows = fixture.nativeElement.querySelectorAll('tbody tr');
      expect(rows.length).toBe(2);
    });
  });

  describe('Sorting', () => {
    beforeEach(() => {
      component.data = [
        { id: 3, name: 'Charlie' },
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
      ];
      component.columns = [
        { key: 'id', label: 'ID', sortable: true },
        { key: 'name', label: 'Name', sortable: true },
      ];
    });

    it('should sort ascending', () => {
      component.sort('id');
      expect(component.sortedData[0].id).toBe(1);
      expect(component.sortedData[2].id).toBe(3);
    });

    it('should sort descending', () => {
      component.sort('id');
      component.sort('id');
      expect(component.sortedData[0].id).toBe(3);
      expect(component.sortedData[2].id).toBe(1);
    });

    it('should emit sortChange', () => {
      const spy = jest.spyOn(component.sortChange, 'emit');
      component.sort('id');
      expect(spy).toHaveBeenCalledWith({ key: 'id', direction: 'asc' });
    });
  });

  describe('Selection', () => {
    beforeEach(() => {
      component.data = [
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' },
      ];
      component.selectable = true;
    });

    it('should select row', () => {
      component.toggleRow(component.data[0]);
      expect(component.selectedRows.has(component.data[0])).toBe(true);
    });

    it('should deselect row', () => {
      component.toggleRow(component.data[0]);
      component.toggleRow(component.data[0]);
      expect(component.selectedRows.has(component.data[0])).toBe(false);
    });

    it('should select all rows', () => {
      component.toggleAll();
      expect(component.selectedRows.size).toBe(2);
    });

    it('should deselect all rows', () => {
      component.toggleAll();
      component.toggleAll();
      expect(component.selectedRows.size).toBe(0);
    });

    it('should emit selectionChange', () => {
      const spy = jest.spyOn(component.selectionChange, 'emit');
      component.toggleRow(component.data[0]);
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Pagination', () => {
    beforeEach(() => {
      component.data = Array.from({ length: 25 }, (_, i) => ({
        id: i + 1,
        name: `Item ${i + 1}`,
      }));
      component.pagination = true;
      component.pageSize = 10;
    });

    it('should paginate data', () => {
      fixture.detectChanges();
      expect(component.paginatedData.length).toBe(10);
    });

    it('should go to next page', () => {
      component.nextPage();
      expect(component.currentPage).toBe(2);
    });

    it('should go to previous page', () => {
      component.currentPage = 2;
      component.previousPage();
      expect(component.currentPage).toBe(1);
    });

    it('should go to specific page', () => {
      component.goToPage(3);
      expect(component.currentPage).toBe(3);
    });

    it('should emit pageChange', () => {
      const spy = jest.spyOn(component.pageChange, 'emit');
      component.nextPage();
      expect(spy).toHaveBeenCalledWith(2);
    });
  });

  describe('Filtering', () => {
    beforeEach(() => {
      component.data = [
        { id: 1, name: 'John Doe' },
        { id: 2, name: 'Jane Smith' },
        { id: 3, name: 'Bob Johnson' },
      ];
    });

    it('should filter data', () => {
      component.filterTerm = 'john';
      fixture.detectChanges();
      expect(component.filteredData.length).toBe(2);
    });

    it('should be case insensitive', () => {
      component.filterTerm = 'JOHN';
      fixture.detectChanges();
      expect(component.filteredData.length).toBe(2);
    });
  });

  describe('Loading State', () => {
    it('should show loading indicator', () => {
      component.loading = true;
      fixture.detectChanges();

      const loading = fixture.nativeElement.querySelector('.animate-pulse');
      expect(loading).toBeTruthy();
    });
  });

  describe('Empty State', () => {
    it('should show empty message', () => {
      component.data = [];
      component.emptyMessage = 'No data available';
      fixture.detectChanges();

      const message = fixture.nativeElement.textContent;
      expect(message).toContain('No data available');
    });
  });
});
