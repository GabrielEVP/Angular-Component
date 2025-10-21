import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { KbdComponent } from '../kbd/kbd';

export interface CommandItem {
  label: string;
  value: string;
  icon?: string;
  disabled?: boolean;
}

export interface CommandGroup {
  label: string;
  items: CommandItem[];
}

@Component({
  selector: 'cashly-command',
  standalone: true,
  imports: [CommonModule, FormsModule, KbdComponent],
  templateUrl: './command.html',
})
export class CommandComponent implements OnChanges {
  @Input() open = false;
  @Input() items: CommandItem[] = [];
  @Input() groups: CommandGroup[] = [];
  @Input() placeholder = 'Type a command or search...';
  @Input() emptyMessage = 'No results found';
  @Input() closeOnSelect = true;
  @Input() ariaLabel = 'Command menu';

  @Output() openChange = new EventEmitter<boolean>();
  @Output() closed = new EventEmitter<void>();
  @Output() itemSelected = new EventEmitter<CommandItem>();

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  searchTerm = '';
  activeIndex = -1;
  selectedItem: CommandItem | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open'] && this.open) {
      setTimeout(() => {
        this.searchInput?.nativeElement.focus();
      }, 100);
    }
  }

  get filteredItems(): CommandItem[] {
    if (!this.searchTerm) {
      return this.items;
    }

    const term = this.searchTerm.toLowerCase();
    return this.items.filter(item => item.label.toLowerCase().includes(term));
  }

  getFilteredGroups(): CommandGroup[] {
    if (!this.searchTerm) {
      return this.groups;
    }

    const term = this.searchTerm.toLowerCase();
    return this.groups
      .map(group => ({
        ...group,
        items: group.items.filter(item =>
          item.label.toLowerCase().includes(term)
        ),
      }))
      .filter(group => group.items.length > 0);
  }

  selectItem(item: CommandItem): void {
    if (item.disabled) {
      return;
    }

    this.selectedItem = item;
    this.itemSelected.emit(item);

    if (this.closeOnSelect) {
      this.close();
    }
  }

  close(): void {
    this.open = false;
    this.searchTerm = '';
    this.activeIndex = -1;
    this.openChange.emit(false);
    this.closed.emit();
  }

  onKeyDown(event: KeyboardEvent): void {
    const items =
      this.groups.length > 0
        ? this.getFilteredGroups().flatMap(g => g.items)
        : this.filteredItems;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.activeIndex = (this.activeIndex + 1) % items.length;
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.activeIndex =
          this.activeIndex <= 0 ? items.length - 1 : this.activeIndex - 1;
        break;
      case 'Enter':
        event.preventDefault();
        if (this.activeIndex >= 0 && items[this.activeIndex]) {
          this.selectItem(items[this.activeIndex]);
        }
        break;
      case 'Escape':
        event.preventDefault();
        this.close();
        break;
    }
  }

  onBackdropClick(): void {
    this.close();
  }

  get hasResults(): boolean {
    if (this.groups.length > 0) {
      return this.getFilteredGroups().some(g => g.items.length > 0);
    }
    return this.filteredItems.length > 0;
  }
}
