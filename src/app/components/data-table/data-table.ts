import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CheckboxComponent } from '../checkbox/checkbox';
import { ButtonComponent } from '../button/button';
import { PaginationComponent } from '../pagination/pagination';
import { NoDataComponent } from '../no-data/no-data';
import { InputComponent } from '../input/input';

export interface DataTableColumn<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  width?: string;
}

export interface DataTableSort {
  key: string;
  direction: 'asc' | 'desc' | null;
}

@Component({
  selector: 'cashly-data-table',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CheckboxComponent,
    ButtonComponent,
    PaginationComponent,
    NoDataComponent,
    InputComponent,
  ],
  templateUrl: './data-table.html',
})
export class DataTableComponent<T extends Record<string, unknown>> {
  @Input() data: T[] = [];
  @Input() columns: DataTableColumn<T>[] = [];
  @Input() selectable = false;
  @Input() pagination = false;
  @Input() pageSize = 10;
  @Input() loading = false;
  @Input() emptyMessage = 'No data available';
  @Input() striped = false;
  @Input() hoverable = true;

  @Output() sortChange = new EventEmitter<DataTableSort>();
  @Output() selectionChange = new EventEmitter<T[]>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() rowClick = new EventEmitter<T>();

  currentPage = 1;
  sortKey: keyof T | null = null;
  sortDirection: 'asc' | 'desc' | null = null;
  selectedRows = new Set<T>();
  filterTerm = '';
  Math = Math;

  get filteredData(): T[] {
    if (!this.filterTerm) {
      return this.data;
    }

    const term = this.filterTerm.toLowerCase();
    return this.data.filter(row =>
      Object.values(row).some(value =>
        String(value).toLowerCase().includes(term)
      )
    );
  }

  get sortedData(): T[] {
    if (!this.sortKey || !this.sortDirection) {
      return this.filteredData;
    }

    return [...this.filteredData].sort((a, b) => {
      const aVal = a[this.sortKey!];
      const bVal = b[this.sortKey!];

      if (aVal === bVal) return 0;

      const comparison = aVal > bVal ? 1 : -1;
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });
  }

  get paginatedData(): T[] {
    if (!this.pagination) {
      return this.sortedData;
    }

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.sortedData.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.sortedData.length / this.pageSize);
  }

  get allSelected(): boolean {
    return (
      this.selectedRows.size === this.paginatedData.length &&
      this.paginatedData.length > 0
    );
  }

  sort(key: keyof T): void {
    if (this.sortKey === key) {
      if (this.sortDirection === 'asc') {
        this.sortDirection = 'desc';
      } else if (this.sortDirection === 'desc') {
        this.sortDirection = null;
        this.sortKey = null;
      }
    } else {
      this.sortKey = key;
      this.sortDirection = 'asc';
    }

    this.sortChange.emit({
      key: String(key),
      direction: this.sortDirection,
    });
  }

  toggleRow(row: T): void {
    if (this.selectedRows.has(row)) {
      this.selectedRows.delete(row);
    } else {
      this.selectedRows.add(row);
    }
    this.selectionChange.emit(Array.from(this.selectedRows));
  }

  toggleAll(): void {
    if (this.allSelected) {
      this.paginatedData.forEach(row => this.selectedRows.delete(row));
    } else {
      this.paginatedData.forEach(row => this.selectedRows.add(row));
    }
    this.selectionChange.emit(Array.from(this.selectedRows));
  }

  isSelected(row: T): boolean {
    return this.selectedRows.has(row);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.pageChange.emit(this.currentPage);
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.pageChange.emit(this.currentPage);
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.pageChange.emit(this.currentPage);
    }
  }

  onRowClick(row: T): void {
    this.rowClick.emit(row);
  }

  getCellValue(row: T, key: keyof T): unknown {
    return row[key];
  }
}
