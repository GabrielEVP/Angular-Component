import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabsComponent, TabItem } from './tabs';

describe('TabsComponent', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  const testTabs: TabItem[] = [
    { id: 'tab1', label: 'Tab 1', content: 'Content 1' },
    { id: 'tab2', label: 'Tab 2', content: 'Content 2' },
    { id: 'tab3', label: 'Tab 3', content: 'Content 3', disabled: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty tabs array by default', () => {
    expect(component.tabs).toEqual([]);
  });

  it('should have empty activeTabId by default', () => {
    expect(component.activeTabId).toBe('');
  });

  it('should have default variant as default', () => {
    expect(component.variant).toBe('default');
  });

  it('should set first tab as active on init if no activeTabId provided', () => {
    component.tabs = testTabs;
    component.activeTabId = '';
    component.ngOnInit();

    expect(component.activeTabId).toBe('tab1');
  });

  it('should not change activeTabId on init if already set', () => {
    component.tabs = testTabs;
    component.activeTabId = 'tab2';
    component.ngOnInit();

    expect(component.activeTabId).toBe('tab2');
  });

  it('should select tab when clicked and not disabled', () => {
    component.tabs = testTabs;
    component.activeTabId = 'tab1';

    component.selectTab('tab2', false);

    expect(component.activeTabId).toBe('tab2');
  });

  it('should not select tab when disabled', () => {
    component.tabs = testTabs;
    component.activeTabId = 'tab1';

    component.selectTab('tab3', true);

    expect(component.activeTabId).toBe('tab1');
  });

  it('should emit activeTabChange event when tab selected', () => {
    component.tabs = testTabs;
    let emittedId = '';

    component.activeTabChange.subscribe((id: string) => {
      emittedId = id;
    });

    component.selectTab('tab2', false);

    expect(emittedId).toBe('tab2');
  });

  it('should return true when checking if tab is active', () => {
    component.activeTabId = 'tab2';

    expect(component.isActive('tab2')).toBe(true);
    expect(component.isActive('tab1')).toBe(false);
  });

  it('should apply correct classes for active tab in default variant', () => {
    component.variant = 'default';
    component.activeTabId = 'tab1';

    const tab: TabItem = { id: 'tab1', label: 'Tab 1', content: 'Content 1' };
    const classes = component.getTabClasses(tab);

    expect(classes).toContain('border-ds-text-primary');
    expect(classes).toContain('text-ds-text-primary');
  });

  it('should apply correct classes for inactive tab in default variant', () => {
    component.variant = 'default';
    component.activeTabId = 'tab1';

    const tab: TabItem = { id: 'tab2', label: 'Tab 2', content: 'Content 2' };
    const classes = component.getTabClasses(tab);

    expect(classes).toContain('text-ds-text-secondary');
    expect(classes).toContain('hover:text-ds-text-primary');
  });

  it('should apply correct classes for active tab in pills variant', () => {
    component.variant = 'pills';
    component.activeTabId = 'tab1';

    const tab: TabItem = { id: 'tab1', label: 'Tab 1', content: 'Content 1' };
    const classes = component.getTabClasses(tab);

    expect(classes).toContain('bg-ds-text-primary');
    expect(classes).toContain('text-ds-bg-primary');
  });

  it('should apply correct classes for inactive tab in pills variant', () => {
    component.variant = 'pills';
    component.activeTabId = 'tab1';

    const tab: TabItem = { id: 'tab2', label: 'Tab 2', content: 'Content 2' };
    const classes = component.getTabClasses(tab);

    expect(classes).toContain('bg-transparent');
    expect(classes).toContain('hover:bg-ds-bg-secondary');
  });

  it('should apply correct classes for disabled tab', () => {
    const tab: TabItem = {
      id: 'tab3',
      label: 'Tab 3',
      content: 'Content 3',
      disabled: true,
    };
    const classes = component.getTabClasses(tab);

    expect(classes).toContain('cursor-not-allowed');
  });

  it('should return correct active tab', () => {
    component.tabs = testTabs;
    component.activeTabId = 'tab2';

    expect(component.activeTab).toEqual(testTabs[1]);
  });

  it('should return undefined when no active tab found', () => {
    component.tabs = testTabs;
    component.activeTabId = 'nonexistent';

    expect(component.activeTab).toBeUndefined();
  });

  it('should apply correct container classes for default variant', () => {
    component.variant = 'default';
    fixture.detectChanges();
    expect(component.tabsContainerClasses).toContain('border-b');
  });

  it('should apply correct container classes for pills variant', () => {
    component.variant = 'pills';
    fixture.detectChanges();
    expect(component.tabsContainerClasses).not.toContain('border-b');
  });
});
