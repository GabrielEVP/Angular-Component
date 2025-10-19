import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TabItem {
  id: string;
  label: string;
  content: string;
  disabled?: boolean;
}

@Component({
  selector: 'cashly-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.html',
})
export class TabsComponent {
  @Input() tabs: TabItem[] = [];
  @Input() activeTabId: string = '';
  @Input() variant: 'default' | 'pills' = 'default';

  @Output() activeTabChange = new EventEmitter<string>();

  ngOnInit() {
    if (!this.activeTabId && this.tabs.length > 0) {
      this.activeTabId = this.tabs[0].id;
    }
  }

  selectTab(tabId: string, disabled?: boolean): void {
    if (disabled) return;

    this.activeTabId = tabId;
    this.activeTabChange.emit(tabId);
  }

  isActive(tabId: string): boolean {
    return this.activeTabId === tabId;
  }

  getTabClasses(tab: TabItem): string {
    const baseClasses =
      'px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none';

    const variantClasses = {
      default: this.isActive(tab.id)
        ? 'border-b-2 border-ds-text-primary text-ds-text-primary'
        : 'border-b-2 border-transparent text-ds-text-secondary hover:text-ds-text-primary hover:border-ds-border',
      pills: this.isActive(tab.id)
        ? 'bg-ds-text-primary text-ds-bg-primary rounded-lg'
        : 'bg-transparent text-ds-text-secondary hover:bg-ds-bg-secondary hover:text-ds-text-primary rounded-lg',
    };

    const disabledClasses = tab.disabled
      ? 'opacity-50 cursor-not-allowed'
      : 'cursor-pointer';

    return `${baseClasses} ${variantClasses[this.variant]} ${disabledClasses}`.trim();
  }

  get tabsContainerClasses(): string {
    const baseClasses = 'flex gap-1';

    const variantClasses = {
      default: 'border-b border-ds-border',
      pills: '',
    };

    return `${baseClasses} ${variantClasses[this.variant]}`.trim();
  }

  get activeTab(): TabItem | undefined {
    return this.tabs.find(tab => tab.id === this.activeTabId);
  }
}
