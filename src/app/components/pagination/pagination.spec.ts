import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginationComponent } from './pagination';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default currentPage as 1', () => {
    expect(component.currentPage).toBe(1);
  });

  it('should have default totalPages as 1', () => {
    expect(component.totalPages).toBe(1);
  });

  it('should have default size as medium', () => {
    expect(component.size).toBe('md');
  });

  it('should show total by default', () => {
    expect(component.showTotal).toBe(true);
  });

  it('should emit pageChange event on page change', () => {
    component.totalPages = 5;
    let emittedPage = 0;

    component.pageChange.subscribe((page: number) => {
      emittedPage = page;
    });

    component.onPageChange(3);

    expect(emittedPage).toBe(3);
  });

  it('should not emit pageChange if page is out of range', () => {
    component.totalPages = 5;
    let emitted = false;

    component.pageChange.subscribe(() => {
      emitted = true;
    });

    component.onPageChange(10);

    expect(emitted).toBe(false);
  });

  it('should not emit pageChange if page is same as current', () => {
    component.currentPage = 3;
    let emitted = false;

    component.pageChange.subscribe(() => {
      emitted = true;
    });

    component.onPageChange(3);

    expect(emitted).toBe(false);
  });

  it('should go to previous page', () => {
    component.currentPage = 3;
    component.totalPages = 5;

    component.onPrevious();

    expect(component.currentPage).toBe(2);
  });

  it('should not go to previous page if on first page', () => {
    component.currentPage = 1;
    component.totalPages = 5;

    component.onPrevious();

    expect(component.currentPage).toBe(1);
  });

  it('should go to next page', () => {
    component.currentPage = 3;
    component.totalPages = 5;

    component.onNext();

    expect(component.currentPage).toBe(4);
  });

  it('should not go to next page if on last page', () => {
    component.currentPage = 5;
    component.totalPages = 5;

    component.onNext();

    expect(component.currentPage).toBe(5);
  });

  it('should generate correct pages for small page count', () => {
    component.totalPages = 3;
    fixture.detectChanges();

    const pages = component.pages;

    expect(pages).toEqual([1, 2, 3]);
  });

  it('should generate correct pages with ellipsis at beginning', () => {
    component.currentPage = 1;
    component.totalPages = 10;
    fixture.detectChanges();

    const pages = component.pages;

    expect(pages).toContain(1);
    expect(pages).toContain(-1); // ellipsis
    expect(pages).toContain(10);
  });

  it('should generate correct pages with ellipsis at end', () => {
    component.currentPage = 9;
    component.totalPages = 10;
    fixture.detectChanges();

    const pages = component.pages;

    expect(pages).toContain(1);
    expect(pages).toContain(-1); // ellipsis
    expect(pages).toContain(10);
  });

  it('should apply active classes to current page', () => {
    component.currentPage = 3;
    fixture.detectChanges();

    const classes = component.getPageButtonClasses(3);

    expect(classes).toContain('bg-ds-text-primary');
    expect(classes).toContain('text-ds-bg-primary');
  });

  it('should apply inactive classes to other pages', () => {
    component.currentPage = 3;
    fixture.detectChanges();

    const classes = component.getPageButtonClasses(2);

    expect(classes).toContain('bg-ds-bg-primary');
    expect(classes).toContain('text-ds-text-primary');
  });
});
