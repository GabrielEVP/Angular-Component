# 🎨 Component Development Guide

## Component Architecture

Cashly Components follows Angular's standalone component architecture with best practices for reusable UI components.

## Component Structure

```
src/app/components/
├── button/
│   ├── button.ts           # Component logic
│   ├── button.html         # Template
│   ├── button.spec.ts      # Unit tests
│   └── button.stories.ts   # Storybook stories
└── card/
    ├── card.ts
    ├── card.html
    ├── card.spec.ts
    └── card.stories.ts
```

## Creating a New Component

### 1. Generate Component

```bash
ng generate component components/my-component --standalone
```

This creates:
- `my-component.ts` - Component class
- `my-component.html` - Template
- `my-component.spec.ts` - Test file

### 2. Component Template

**`my-component.ts`**
```typescript
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-component.html',
})
export class MyComponent {
  @Input() title: string = '';
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Output() clicked = new EventEmitter<void>();

  handleClick(): void {
    this.clicked.emit();
  }
}
```

**`my-component.html`**
```html
<div
  class="p-4 rounded-lg"
  [class.bg-blue-500]="variant === 'primary'"
  [class.bg-gray-500]="variant === 'secondary'"
  (click)="handleClick()"
>
  <h3 class="text-white font-bold">{{ title }}</h3>
  <ng-content></ng-content>
</div>
```

### 3. Add Storybook Story

**`my-component.stories.ts`**
```typescript
import type { Meta, StoryObj } from '@storybook/angular';
import { MyComponent } from './my-component';

const meta: Meta<MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
    },
    clicked: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<MyComponent>;

export const Primary: Story = {
  args: {
    title: 'Primary Component',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    title: 'Secondary Component',
    variant: 'secondary',
  },
};

export const WithContent: Story = {
  args: {
    title: 'With Content',
  },
  render: (args) => ({
    props: args,
    template: `
      <app-my-component [title]="title" [variant]="variant">
        <p>Custom content here</p>
      </app-my-component>
    `,
  }),
};
```

### 4. Write Tests

**`my-component.spec.ts`**
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyComponent } from './my-component';

describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display title', () => {
    component.title = 'Test Title';
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h3')?.textContent).toContain('Test Title');
  });

  it('should emit clicked event on click', () => {
    spyOn(component.clicked, 'emit');

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector('div')?.click();

    expect(component.clicked.emit).toHaveBeenCalled();
  });

  it('should apply primary variant class', () => {
    component.variant = 'primary';
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.bg-blue-500')).toBeTruthy();
  });
});
```

## Styling with Tailwind CSS

### Using Tailwind Classes

```html
<div class="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  <h3 class="text-lg font-semibold text-gray-900">{{ title }}</h3>
  <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    Click me
  </button>
</div>
```

### Dynamic Classes

```html
<div
  [class]="'p-4 rounded-lg ' + (isActive ? 'bg-blue-500' : 'bg-gray-200')"
>
  Content
</div>
```

### Class Bindings

```html
<div
  class="p-4 rounded-lg"
  [class.bg-blue-500]="variant === 'primary'"
  [class.bg-green-500]="variant === 'success'"
  [class.bg-red-500]="variant === 'error'"
>
  Content
</div>
```

## Component Best Practices

### 1. Use Standalone Components

```typescript
@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.html',
})
export class ButtonComponent {}
```

### 2. Type Your Inputs and Outputs

```typescript
@Input() size: 'sm' | 'md' | 'lg' = 'md';
@Input() disabled: boolean = false;
@Output() clicked = new EventEmitter<MouseEvent>();
```

### 3. Use OnPush Change Detection

```typescript
@Component({
  selector: 'app-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './card.html',
})
export class CardComponent {}
```

### 4. Implement Proper Lifecycle Hooks

```typescript
export class MyComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Initialization logic
    this.loadData()
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => this.data = data);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

### 5. Use Content Projection

```typescript
// Component
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <div class="card-header">
        <ng-content select="[header]"></ng-content>
      </div>
      <div class="card-body">
        <ng-content></ng-content>
      </div>
      <div class="card-footer">
        <ng-content select="[footer]"></ng-content>
      </div>
    </div>
  `,
})
export class CardComponent {}

// Usage
<app-card>
  <h3 header>Card Title</h3>
  <p>Card content here</p>
  <button footer>Action</button>
</app-card>
```

## Component Patterns

### Container/Presentational Pattern

**Presentational Component**
```typescript
@Component({
  selector: 'app-user-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="user-list">
      @for (user of users; track user.id) {
        <app-user-card
          [user]="user"
          (selected)="onUserSelected($event)"
        />
      }
    </div>
  `,
})
export class UserListComponent {
  @Input() users: User[] = [];
  @Output() userSelected = new EventEmitter<User>();

  onUserSelected(user: User): void {
    this.userSelected.emit(user);
  }
}
```

**Container Component**
```typescript
@Component({
  selector: 'app-users-container',
  standalone: true,
  imports: [UserListComponent],
  template: `
    <app-user-list
      [users]="users$ | async"
      (userSelected)="selectUser($event)"
    />
  `,
})
export class UsersContainerComponent {
  users$ = this.userService.getUsers();

  constructor(private userService: UserService) {}

  selectUser(user: User): void {
    this.userService.selectUser(user);
  }
}
```

### Controlled Component Pattern

```typescript
@Component({
  selector: 'app-controlled-input',
  standalone: true,
  template: `
    <input
      type="text"
      [value]="value"
      (input)="onInput($event)"
      class="px-4 py-2 border rounded"
    />
  `,
})
export class ControlledInputComponent {
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
  }
}

// Usage with two-way binding
<app-controlled-input [(value)]="myValue" />
```

## Accessibility

### ARIA Attributes

```html
<button
  type="button"
  [attr.aria-pressed]="isPressed"
  [attr.aria-label]="ariaLabel"
  [disabled]="disabled"
>
  {{ label }}
</button>
```

### Keyboard Navigation

```typescript
@HostListener('keydown', ['$event'])
handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    this.clicked.emit();
  }
}
```

## Testing Components

See [Testing Guide](TESTING.md) for detailed testing strategies.

## Next Steps

- Read [Storybook Guide](STORYBOOK.md) for component documentation
- Check [Testing Guide](TESTING.md) for testing strategies
- Review existing components in `src/app/components/`
