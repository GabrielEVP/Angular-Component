# Cashly Components Roadmap

This document outlines the complete list of UI components that should be implemented for the Cashly component library.

## Component Status

### ✅ Completed Components

- [ ] Button
- [ ] Card

### 📋 Core Components (Priority 1)

- [ ] Accordion
- [ ] Alert
- [ ] Alert Dialog
- [ ] Avatar
- [ ] Badge
- [ ] Breadcrumb
- [ ] Checkbox
- [ ] Dialog
- [ ] Divider
- [ ] Input
- [ ] Input Group
- [ ] Loader
- [ ] Radio
- [ ] Select
- [ ] Switch
- [ ] Toast
- [ ] Tooltip

### 🎯 Advanced Components (Priority 2)

- [ ] Calendar
- [ ] Combobox
- [ ] Command
- [ ] Date Picker
- [ ] Dropdown
- [ ] Form
- [ ] Menu
- [ ] Pagination
- [ ] Popover
- [ ] Progress Bar
- [ ] Segmented
- [ ] Sheet
- [ ] Skeleton
- [ ] Slider
- [ ] Table
- [ ] Tabs
- [ ] Toggle
- [ ] Toggle Group

### 🎨 Layout & Navigation (Priority 3)

- [ ] Layout
- [ ] Sidebar
- [ ] Empty

### 🚀 Advanced Features (Priority 4)

- [ ] Carousel
- [ ] Chart (coming soon)
- [ ] Resizable

## Implementation Guidelines

### Component Structure

Each component should follow this structure:

```text
src/app/components/[component-name]/
├── [component-name].ts          # Component logic
├── [component-name].html        # Template
├── [component-name].spec.ts     # Unit tests
└── [component-name].stories.ts  # Storybook stories
```

### Requirements

- ✅ Standalone Angular components
- ✅ TypeScript support
- ✅ Tailwind CSS styling
- ✅ Responsive design
- ✅ Accessibility (WCAG 2.1 AA)
- ✅ Unit tests (Jest)
- ✅ Storybook documentation
- ✅ Dark mode support (future)

### Naming Convention

- Component selector: `cashly-[component-name]`
- Class name: `[ComponentName]Component`
- File names: kebab-case

## Component Categories

### Form Controls

- Button
- Checkbox
- Input
- Input Group
- Radio
- Select
- Switch
- Slider
- Combobox
- Date Picker
- Form

### Data Display

- Avatar
- Badge
- Card
- Table
- Empty
- Progress Bar
- Chart

### Navigation

- Breadcrumb
- Menu
- Pagination
- Tabs
- Sidebar

### Feedback

- Alert
- Toast
- Loader
- Skeleton

### Overlay

- Dialog
- Alert Dialog
- Popover
- Tooltip
- Sheet
- Command

### Layout

- Accordion
- Carousel
- Divider
- Layout
- Resizable

### Utility

- Calendar
- Dropdown
- Segmented
- Toggle
- Toggle Group

## Next Steps

1. **Phase 1**: Complete core form controls (Button, Input, Checkbox, Radio, Select)
2. **Phase 2**: Implement feedback components (Alert, Toast, Loader)
3. **Phase 3**: Build data display components (Table, Card enhancements, Avatar)
4. **Phase 4**: Add navigation components (Menu, Tabs, Breadcrumb)
5. **Phase 5**: Implement overlay components (Dialog, Popover, Tooltip)
6. **Phase 6**: Advanced components and layout utilities

## Notes

- Components marked as "soon" are planned for future releases
- Each component should be fully tested and documented before marking as complete
- Consider accessibility requirements for each component
- Maintain consistent design system across all components
